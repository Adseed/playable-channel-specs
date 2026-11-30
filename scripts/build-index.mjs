import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '..')
const schemaPath = path.join(repoRoot, 'schemas', 'channel-spec.schema.json')
const channelsDir = path.join(repoRoot, 'channels')
const outputIndexPath = path.join(repoRoot, 'channels.json')

const REQUIRED_SECTIONS = [
  '## 1. 渠道定位与投放版位',
  '## 2. 交付包规格与大小口径',
  '## 3. 方向、视口与附属文件',
  '## 4. SDK 接入、生命周期与商店跳转协议',
  '## 5. 创意内容与交互投放准则',
  '## 6. 数据上报与事件埋点',
  '## 7. 预检规则、测试工具与工程踩坑',
  '## 8. 待确认边界与官方参考资料'
]

function parseScalar(raw) {
  const s = raw.trim()
  if (s === 'null' || s === '~') return null
  if (s === 'true') return true
  if (s === 'false') return false
  if (/^-?\d+$/.test(s)) return Number.parseInt(s, 10)
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith('[') && s.endsWith(']')) || (s.startsWith('{') && s.endsWith('}'))) {
    return JSON.parse(s)
  }
  if (s.startsWith("'") && s.endsWith("'")) {
    return s.slice(1, -1).replaceAll("''", "'")
  }
  return s
}

function tokenizeYaml(yamlText) {
  const lines = yamlText.split(/\r?\n/)
  const tokens = []
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const indent = line.match(/^ */)[0].length
    tokens.push({ lineNo: i + 1, indent, text: trimmed })
  }
  return tokens
}

function splitKeyValue(text, lineNo) {
  const colonIdx = text.indexOf(':')
  if (colonIdx === -1) {
    throw new Error(`YAML syntax error at line ${lineNo}: expected ':' in "${text}"`)
  }
  const key = text.slice(0, colonIdx).trim()
  const rest = text.slice(colonIdx + 1).trim()
  return { key, rest }
}

function parseYamlBlock(tokens, startIndex, minIndent) {
  if (startIndex >= tokens.length) return { value: null, nextIndex: startIndex }
  const first = tokens[startIndex]
  if (first.indent < minIndent) return { value: null, nextIndex: startIndex }

  if (first.text.startsWith('- ') || first.text === '-') {
    const arr = []
    let idx = startIndex
    const blockIndent = first.indent
    while (idx < tokens.length && tokens[idx].indent === blockIndent && (tokens[idx].text.startsWith('- ') || tokens[idx].text === '-')) {
      const itemToken = tokens[idx]
      const afterDash = itemToken.text === '-' ? '' : itemToken.text.slice(2).trim()
      if (afterDash === '') {
        const nested = parseYamlBlock(tokens, idx + 1, blockIndent + 1)
        arr.push(nested.value)
        idx = nested.nextIndex
      } else if (
        !afterDash.startsWith('"') &&
        !afterDash.startsWith("'") &&
        !afterDash.startsWith('{') &&
        !afterDash.startsWith('[') &&
        afterDash.includes(':') &&
        !afterDash.startsWith('http://') &&
        !afterDash.startsWith('https://')
      ) {
        const { key, rest } = splitKeyValue(afterDash, itemToken.lineNo)
        const obj = {}
        const itemObjIndent = blockIndent + 2
        if (rest === '') {
          const nestedVal = parseYamlBlock(tokens, idx + 1, itemObjIndent + 1)
          obj[key] = nestedVal.value
          idx = nestedVal.nextIndex
        } else {
          obj[key] = parseScalar(rest)
          idx += 1
        }
        while (idx < tokens.length && tokens[idx].indent === itemObjIndent && !tokens[idx].text.startsWith('-')) {
          const propToken = tokens[idx]
          const prop = splitKeyValue(propToken.text, propToken.lineNo)
          if (prop.rest === '') {
            const nestedProp = parseYamlBlock(tokens, idx + 1, itemObjIndent + 1)
            obj[prop.key] = nestedProp.value
            idx = nestedProp.nextIndex
          } else {
            obj[prop.key] = parseScalar(prop.rest)
            idx += 1
          }
        }
        arr.push(obj)
      } else {
        arr.push(parseScalar(afterDash))
        idx += 1
      }
    }
    return { value: arr, nextIndex: idx }
  }

  const obj = {}
  let idx = startIndex
  const blockIndent = first.indent
  while (idx < tokens.length && tokens[idx].indent === blockIndent && !tokens[idx].text.startsWith('-')) {
    const token = tokens[idx]
    const { key, rest } = splitKeyValue(token.lineNo ? token.text : '', token.lineNo)
    if (rest === '') {
      const nested = parseYamlBlock(tokens, idx + 1, blockIndent + 1)
      obj[key] = nested.value
      idx = nested.nextIndex
    } else {
      obj[key] = parseScalar(rest)
      idx += 1
    }
  }
  return { value: obj, nextIndex: idx }
}

function parseFrontmatterAndBody(markdown, filePath) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error(`${filePath}: missing YAML frontmatter delimited by ---`)
  }
  const tokens = tokenizeYaml(match[1])
  const parsed = parseYamlBlock(tokens, 0, 0)
  if (parsed.nextIndex !== tokens.length) {
    throw new Error(`${filePath}: trailing unparsed YAML at line ${tokens[parsed.nextIndex].lineNo}`)
  }
  return { frontmatter: parsed.value, body: match[2] }
}

function matchesType(value, expectedType) {
  if (Array.isArray(expectedType)) {
    return expectedType.some((t) => matchesType(value, t))
  }
  switch (expectedType) {
    case 'null':
      return value === null
    case 'boolean':
      return typeof value === 'boolean'
    case 'integer':
      return typeof value === 'number' && Number.isInteger(value)
    case 'number':
      return typeof value === 'number' && Number.isFinite(value)
    case 'string':
      return typeof value === 'string'
    case 'array':
      return Array.isArray(value)
    case 'object':
      return typeof value === 'object' && value !== null && !Array.isArray(value)
    default:
      return false
  }
}

function validateAgainstSchema(value, schema, jsonPath) {
  const errors = []
  if (schema.type && !matchesType(value, schema.type)) {
    errors.push(`${jsonPath}: expected type ${JSON.stringify(schema.type)}, got ${value === null ? 'null' : typeof value}`)
    return errors
  }
  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(`${jsonPath}: value ${JSON.stringify(value)} not in enum ${JSON.stringify(schema.enum)}`)
  }
  if (typeof value === 'string' && schema.minLength !== undefined && value.length < schema.minLength) {
    errors.push(`${jsonPath}: string shorter than minLength ${schema.minLength}`)
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${jsonPath}: array has fewer than ${schema.minItems} items`)
    }
    if (schema.items) {
      value.forEach((item, index) => {
        errors.push(...validateAgainstSchema(item, schema.items, `${jsonPath}[${index}]`))
      })
    }
  }
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    if (schema.required) {
      for (const reqKey of schema.required) {
        if (!(reqKey in value)) {
          errors.push(`${jsonPath}: missing required property "${reqKey}"`)
        }
      }
    }
    if (schema.additionalProperties === false && schema.properties) {
      for (const key of Object.keys(value)) {
        if (!(key in schema.properties)) {
          errors.push(`${jsonPath}: unexpected property "${key}"`)
        }
      }
    }
    if (schema.properties) {
      for (const [key, propSchema] of Object.entries(schema.properties)) {
        if (key in value) {
          errors.push(...validateAgainstSchema(value[key], propSchema, `${jsonPath}.${key}`))
        }
      }
    }
  }
  return errors
}

function main() {
  const onlyArg = process.argv.find((arg) => arg.startsWith('--only='))
  const onlyChannels = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').filter(Boolean)) : null
  const checkOnly = process.argv.includes('--check')
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'))
  const expectedChannelIds = schema.properties.channelId.enum

  if (!fs.existsSync(channelsDir)) {
    throw new Error(`Missing directory: ${channelsDir}`)
  }

  const files = fs
    .readdirSync(channelsDir)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => !onlyChannels || onlyChannels.has(path.basename(f, '.md')))
    .sort()

  const specs = []
  const allErrors = []

  for (const file of files) {
    const filePath = path.join(channelsDir, file)
    const expectedIdFromName = path.basename(file, '.md')
    const raw = fs.readFileSync(filePath, 'utf8')
    try {
      const { frontmatter, body } = parseFrontmatterAndBody(raw, file)
      if (frontmatter.channelId !== expectedIdFromName) {
        allErrors.push(`${file}: channelId "${frontmatter.channelId}" does not match filename "${expectedIdFromName}.md"`)
      }
      const schemaErrors = validateAgainstSchema(frontmatter, schema, file)
      allErrors.push(...schemaErrors)

      for (const heading of REQUIRED_SECTIONS) {
        if (!body.includes(heading)) {
          allErrors.push(`${file}: missing required section heading "${heading}"`)
        }
      }

      if (frontmatter.validatorRules) {
        for (const field of ['requiredCodePatterns', 'forbiddenCodePatterns']) {
          for (const pattern of frontmatter.validatorRules[field] ?? []) {
            try {
              new RegExp(pattern)
            } catch (regexErr) {
              allErrors.push(`${file}: invalid regex in validatorRules.${field} (${JSON.stringify(pattern)}): ${regexErr.message}`)
            }
          }
        }
      }

      specs.push({
        ...frontmatter,
        docPath: `channels/${file}`
      })
    } catch (error) {
      allErrors.push(error instanceof Error ? error.message : String(error))
    }
  }

  if (!onlyChannels) {
    const foundIds = new Set(specs.map((s) => s.channelId))
    for (const id of expectedChannelIds) {
      if (!foundIds.has(id)) {
        allErrors.push(`Missing channel spec document: channels/${id}.md`)
      }
    }
  }

  if (allErrors.length > 0) {
    console.error('Validation failed:\n' + allErrors.map((e) => `  - ${e}`).join('\n'))
    process.exit(1)
  }

  if (onlyChannels) {
    console.log(`OK: Validated ${specs.length} channel spec(s): ${[...onlyChannels].join(', ')}`)
    return
  }

  const orderedSpecs = expectedChannelIds.map((id) => specs.find((s) => s.channelId === id))
  const indexPayload = {
    schemaVersion: '1.1.0',
    generatedFrom: 'channels/*.md',
    channelCount: orderedSpecs.length,
    channels: orderedSpecs
  }
  const serialized = `${JSON.stringify(indexPayload, null, 2)}\n`

  if (checkOnly) {
    if (!fs.existsSync(outputIndexPath)) {
      console.error('channels.json does not exist. Run `npm run build` first.')
      process.exit(1)
    }
    const existing = fs.readFileSync(outputIndexPath, 'utf8')
    if (existing !== serialized) {
      console.error('channels.json is out of date with channels/*.md. Run `npm run build`.')
      process.exit(1)
    }
    console.log(`OK: Validated ${orderedSpecs.length} channel specs and verified channels.json is up-to-date.`)
  } else {
    fs.writeFileSync(outputIndexPath, serialized, 'utf8')
    console.log(`Generated channels.json with ${orderedSpecs.length} validated channel specs.`)
  }
}

main()
