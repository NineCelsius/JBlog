const {Client} = require('/root/workspace/TixXinBlog/node_modules/.pnpm/pg@8.20.0/node_modules/pg')
;(async()=>{
  const c = new Client({host:'127.0.0.1',port:5433,user:'tixxinblog',password:'imkejjsbw4t35e59',database:'tixxin_blog'})
  await c.connect()
  const tries = [
    ['$1::int[] + 数组值', `select album_id, count(*) from album_photo where album_id = any($1::int[]) and deleted_at is null group by album_id`, [[1]]],
    ['$1 直接数组', `select album_id, count(*) from album_photo where album_id = any($1) and deleted_at is null group by album_id`, [[1]]],
    ['in 列表内联', `select album_id, count(*) from album_photo where album_id in (1) and deleted_at is null group by album_id`, []],
  ]
  for (const [name, sql, params] of tries) {
    try { const r = await c.query(sql, params); console.log(name, '=> OK rows=', r.rows.length) }
    catch (e) { console.log(name, '=> ERR', e.message) }
  }
  await c.end()
})().catch(e=>{console.log('fatal', e.message);process.exit(1)})
