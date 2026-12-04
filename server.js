import express from 'express';
import fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Support clean extensionless URLs (e.g. /about, /services/custom-themes, /projects/ghsei)
app.get('*', (req, res, next) => {
  if (path.extname(req.path)) return next();
  const safePath = req.path.replace(/^\/+/, '');
  const candidate = path.resolve(__dirname, `${safePath}.html`);
  if (candidate.startsWith(__dirname) && fs.existsSync(candidate)) {
    return res.sendFile(candidate);
  }
  return next();
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
