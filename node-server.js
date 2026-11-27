'use strict';

const { serve } = require('@hono/node-server');
const { serveStatic } = require('@hono/node-server/serve-static');
const app = require('./server.js');

app.use('/*', serveStatic({ root: './public' }));

const PORT = process.env.PORT || 3000;

serve({
  fetch: app.fetch,
  port: PORT
}, (info) => {
  console.log(`\n🚀 Sunucu başarıyla başlatıldı!`);
  console.log(`Bilgisayarından girmek için: http://localhost:${info.port}`);
  console.log(`Telefondan girmek için bilgisayarının IP adresini kullan.\n`);
});
