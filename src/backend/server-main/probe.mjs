import pg from 'pg'
const c = new pg.Client({host:'127.0.0.1',port:5433,user:'tixxinblog',password:'imkejjsbw4t35e59',database:'tixxin_blog'})
await c.connect()
const ids=[1]
const cases={
  coverFallback:`select distinct on (album_id) album_id::int as "albumId", media_id as "mediaId", external_url as "externalUrl"
   from album_photo where album_id = any($1::int[]) and deleted_at is null and status='published'
   order by album_id, sort_order desc, id desc`,
  photoCounts:`select album_id::int as "albumId", count(*)::int as count from album_photo
   where album_id = any($1::int[]) and deleted_at is null and status='published' group by album_id`,
}
for(const [k,sql] of Object.entries(cases)){
  try{ const r=await c.query(sql,[ids]); console.log(k,'OK',JSON.stringify(r.rows)) }
  catch(e){ console.log(k,'FAIL',e.message) }
}
await c.end()
