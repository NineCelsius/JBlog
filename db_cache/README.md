# db_cache

提交前数据库备份目录。每次准备提交时运行：

```sh
corepack pnpm db:cache
```

脚本通过 `docker exec` 对 `tixxin-blog-postgres` 执行 `pg_dump -Fc`，在临时库中脱敏：清空 `admin_user.password_hash`、`last_login_at` 与 `session_version`，并删除 `admin_session`、`refresh_token` 的数据；随后用 AES-256-GCM 加密为 `tixxin_blog.dump.enc`，同时更新 `manifest.json`。仓库是公开的，因此这里只保存密文，不保存明文 SQL 或 `.dump`。

密钥默认位于本机 `~/.tixxinblog/db-cache.key`，可用 `DB_CACHE_KEY_FILE` 指定；密钥**不入库、不上传**，请单独备份。密钥丢失后已有备份无法解密。

解密与恢复：

```sh
corepack pnpm db:cache:decrypt -- ./tixxin_blog.dump
pg_restore -U tixxin -d tixxin_blog --clean --if-exists ./tixxin_blog.dump
```

恢复后管理员密码为空，不能直接登录；先构建后端，再执行 `corepack pnpm --filter server-main build` 和 `corepack pnpm --filter server-main exec node dist/admin-reset-password.js` 重设密码。`pg_restore` 会覆盖目标库，执行前先确认连接的是本机开发库。
