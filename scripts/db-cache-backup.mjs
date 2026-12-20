#!/usr/bin/env node
/**
 * @file db-cache-backup.mjs
 * @description 导出数据库到临时库脱敏，再加密写入 db_cache 随提交入库。
 */
import { spawnSync } from 'node:child_process'
import { createCipheriv, createHash, randomBytes, scryptSync } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const cacheDir = join(root, 'db_cache')
const outputFile = join(cacheDir, 'tixxin_blog.dump.enc')
const manifestFile = join(cacheDir, 'manifest.json')
const container = process.env.DB_CACHE_CONTAINER || 'tixxin-blog-postgres'
const database = process.env.DB_CACHE_DATABASE || 'tixxin_blog'
const username = process.env.DB_CACHE_USER || 'tixxin'
const keyFile = resolve(process.env.DB_CACHE_KEY_FILE || join(homedir(), '.tixxinblog', 'db-cache.key'))
const sanitizeDatabase = `${database}_cache_sanitize_${process.pid}`
const MAGIC = Buffer.from('TIXXINDB1', 'ascii')

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', ...options })
  if (result.error) throw result.error
  if (result.status !== 0) {
    const detail = (result.stderr || result.stdout || '').trim()
    throw new Error(`${command} ${args.join(' ')} 失败${detail ? `：${detail}` : ''}`)
  }
  return result
}

function docker(args, options) {
  return run('docker', args, options)
}

function psql(target, statements) {
  docker([
    'exec',
    container,
    'psql',
    '-U',
    username,
    '-d',
    target,
    '-v',
    'ON_ERROR_STOP=1',
    ...statements.flatMap((sql) => ['-c', sql]),
  ])
}

function readOrCreateKey() {
  if (existsSync(keyFile)) {
    const value = readFileSync(keyFile, 'utf8').trim()
    if (value.length < 32) throw new Error(`密钥文件内容过短：${keyFile}`)
    return value
  }
  mkdirSync(dirname(keyFile), { recursive: true })
  const value = randomBytes(32).toString('hex')
  writeFileSync(keyFile, `${value}\n`, { mode: 0o600 })
  console.log(`已生成本机数据库备份密钥：${keyFile}`)
  return value
}

function encrypt(plain, keyText) {
  const salt = randomBytes(16)
  const iv = randomBytes(12)
  const key = scryptSync(keyText, salt, 32)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const ciphertext = Buffer.concat([cipher.update(plain), cipher.final()])
  return Buffer.concat([MAGIC, salt, iv, cipher.getAuthTag(), ciphertext])
}

function main() {
  if (docker(['inspect', '-f', '{{.State.Running}}', container]).stdout.trim() !== 'true')
    throw new Error(`数据库容器未运行：${container}`)
  mkdirSync(cacheDir, { recursive: true })
  const sourceRemote = `/tmp/${database}-${process.pid}-source.dump`
  const sanitizedRemote = `/tmp/${database}-${process.pid}-sanitized.dump`
  const plainFile = join(tmpdir(), `${database}-${process.pid}-sanitized.dump`)
  const encryptedTemp = `${outputFile}.tmp`
  let sanitizeCreated = false
  try {
    docker([
      'exec',
      container,
      'pg_dump',
      '-U',
      username,
      '-d',
      database,
      '--no-owner',
      '--no-privileges',
      '-Fc',
      '-f',
      sourceRemote,
    ])
    psql('postgres', [
      `DROP DATABASE IF EXISTS ${sanitizeDatabase} WITH (FORCE);`,
      `CREATE DATABASE ${sanitizeDatabase};`,
    ])
    sanitizeCreated = true
    docker([
      'exec',
      container,
      'pg_restore',
      '-U',
      username,
      '-d',
      sanitizeDatabase,
      '--no-owner',
      '--no-privileges',
      '--exit-on-error',
      sourceRemote,
    ])
    psql(sanitizeDatabase, [
      "UPDATE admin_user SET password_hash = '', session_version = 0, last_login_at = NULL;",
      'TRUNCATE TABLE admin_session, refresh_token;',
    ])
    docker([
      'exec',
      container,
      'pg_dump',
      '-U',
      username,
      '-d',
      sanitizeDatabase,
      '--no-owner',
      '--no-privileges',
      '-Fc',
      '-f',
      sanitizedRemote,
    ])
    docker(['cp', `${container}:${sanitizedRemote}`, plainFile])
    const encrypted = encrypt(readFileSync(plainFile), readOrCreateKey())
    writeFileSync(encryptedTemp, encrypted, { mode: 0o600 })
    renameSync(encryptedTemp, outputFile)
    const manifest = {
      file: 'tixxin_blog.dump.enc',
      database,
      generatedAt: new Date().toISOString(),
      bytes: statSync(outputFile).size,
      sha256: createHash('sha256').update(encrypted).digest('hex'),
      format: 'pg_dump -Fc（脱敏后）',
      sanitization:
        '清空 admin_user.password_hash、last_login_at 与 session_version；admin_session、refresh_token 不保留数据',
      encryption: 'AES-256-GCM + scrypt（密钥保存在本机，不入库）',
    }
    writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`)
    console.log(`数据库备份已写入：${relative(root, outputFile)}（${manifest.bytes} 字节）`)
    console.log('已脱敏：管理员密码哈希已清空，会话与刷新令牌未保留。')
    console.log(`请单独备份密钥：${keyFile}；丢失后备份无法解密。`)
  } finally {
    rmSync(plainFile, { force: true })
    rmSync(encryptedTemp, { force: true })
    spawnSync('docker', ['exec', container, 'rm', '-f', sourceRemote, sanitizedRemote], { stdio: 'ignore' })
    if (sanitizeCreated)
      spawnSync(
        'docker',
        [
          'exec',
          container,
          'psql',
          '-U',
          username,
          '-d',
          'postgres',
          '-v',
          'ON_ERROR_STOP=1',
          '-c',
          `DROP DATABASE IF EXISTS ${sanitizeDatabase} WITH (FORCE);`,
        ],
        { stdio: 'ignore' },
      )
  }
}

try {
  main()
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
