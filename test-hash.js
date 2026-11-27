// test-hash.js
const crypto = require('crypto');

const HEDEF_B64 = 'awXf45HsssdaWPYtKI1ueBxOcbZTn/MXLAccfeovqz0=';
const hedefBuf = Buffer.from(HEDEF_B64, 'base64');

const kodlar = ['C-358', 'C358', 'c-358', 'c358'];
const saltlar = ['', 'iett', 'IETT', 'arac', 'vehicle', 'bus', '34 HO 3092', '34HO3092'];

for (const kod of kodlar) {
  for (const salt of saltlar) {
    const adaylar = [
      salt + kod, kod + salt, salt + ':' + kod, kod + ':' + salt
    ];
    for (const aday of adaylar) {
      if (crypto.createHash('sha256').update(aday).digest().equals(hedefBuf)) {
        console.log(`✅ SHA-256 EŞLEŞMESİ! Girdi: "${aday}"`);
        process.exit(0);
      }
    }
  }
}
console.log('❌ Basit SHA-256 kombinasyonlarında eşleşme yok.');