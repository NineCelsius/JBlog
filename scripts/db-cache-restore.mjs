#!/usr/bin/env node
/**
 * @file db-cache-restore.mjs
 * @description 解密 db_cache 中的数据库备份到指定文件；只解密，不直接写入数据库。
 */
import { createDecipheriv, scryptSync } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const inputFile = resolve(process.argv[3] || join(root, 'db_cache', 'tixxin_blog.dump.enc'))
const outputFile = process.argv[2] ? resolve(process.argv[2]) : ''
const keyFile = resolve(process.env.DB_CACHE_KEY_FILE || join(homedir(), '.tixxinblog', 'db-cache.key'))
const MAGIC = Buffer.from('TIXXINDB1', 'ascii')

try {
  if (!outputFile) throw new Error('用法：corepack pnpm db:cache:decrypt -- <输出文件.dump> [加密备份路径]')
  if (!existsSync(inputFile)) throw new Error(`找不到加密备份：${inputFile}`)
  if (!existsSync(keyFile)) throw new Error(`找不到解密密钥：${keyFile}`)
  const payload = readFileSync(inputFile)
  if (!payload.subarray(0, MAGIC.length).equals(MAGIC)) throw new Error('备份文件格式不正确')
  let offset = MAGIC.length
  const salt = payload.subarray(offset, (offset += 16))
  const iv = payload.subarray(offset, (offset += 12))
  const tag = payload.subarray(offset, (offset += 16))
  const decipher = createDecipheriv('aes-256-gcm', scryptSync(readFileSync(keyFile, 'utf8').trim(), salt, 32), iv)
  decipher.setAuthTag(tag)
  const plain = Buffer.concat([decipher.update(payload.subarray(offset)), decipher.final()])
  writeFileSync(outputFile, plain, { mode: 0o600 })
  console.log(`已解密到：${outputFile}（${plain.length} 字节）`)
  console.log('恢复示例：pg_restore -U tixxin -d tixxin_blog --clean --if-exists <输出文件.dump>')
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
