/**
 * Build the observation-place index from GeoNames cities500 (CC BY 4.0).
 * Places with more than 500 people, plus smaller administrative seats.
 * The index is read on the server when someone searches. It is not part of the first page.
 *
 * node scripts/build-place-index.mjs
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = process.cwd();
const citiesZip = "/tmp/cities500.zip";
const adminFile = "/tmp/admin1CodesASCII.txt";

if (!fs.existsSync(citiesZip)) {
  execSync(`curl -fsSL -o ${citiesZip} https://download.geonames.org/export/dump/cities500.zip`, {
    stdio: "inherit",
  });
}
if (!fs.existsSync(adminFile)) {
  execSync(`curl -fsSL -o ${adminFile} https://download.geonames.org/export/dump/admin1CodesASCII.txt`, {
    stdio: "inherit",
  });
}

const admins = new Map();
for (const line of fs.readFileSync(adminFile, "utf8").split("\n")) {
  if (!line || line.startsWith("#")) continue;
  const [code, name] = line.split("\t");
  if (code && name) admins.set(code, name);
}

const text = execSync(`unzip -p ${citiesZip} cities500.txt`, { encoding: "utf8", maxBuffer: 128e6 });
const lines = [];
for (const line of text.split("\n")) {
  if (!line) continue;
  const field = line.split("\t");
  const name = field[1]?.trim();
  const ascii = field[2]?.trim() || name;
  const lat = Number(field[4]);
  const lon = Number(field[5]);
  const country = field[8];
  const adminCode = field[10];
  const pop = Number(field[14]);
  const timeZone = field[17];
  if (!name || !country || !timeZone) continue;
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) continue;
  const admin = admins.get(`${country}.${adminCode}`) ?? "";
  lines.push(
    [name, ascii, country, admin, lat.toFixed(5), lon.toFixed(5), timeZone, Number.isFinite(pop) ? String(pop) : "0"].join(
      "\t",
    ),
  );
}

const outDir = path.join(root, "data/observatory");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, "place-index.txt.gz");
fs.writeFileSync(out, zlib.gzipSync(Buffer.from(lines.join("\n"))));
console.log(`places ${lines.length} bytes ${fs.statSync(out).size}`);
