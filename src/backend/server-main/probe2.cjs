const knex = require('/root/workspace/TixXinBlog/node_modules/.pnpm/knex@3.1.0/node_modules/knex');
const q = knex({client:'pg'}).raw('select album_id::int as "albumId" from album_photo where album_id = any(?::int[])', [[1]]);
console.log(q.toString());
