// node tools/keys.js   -> makes private.pem (KEEP SECRET, never upload) and prints the PUBLIC key for www/config.js
const c=require("crypto"),fs=require("fs");
const {privateKey,publicKey}=c.generateKeyPairSync("ec",{namedCurve:"P-256"});
fs.writeFileSync("private.pem",privateKey.export({type:"pkcs8",format:"pem"}));
console.log('AFG_PUBKEY (paste into www/config.js):\n"'+publicKey.export({type:"spki",format:"der"}).toString("base64")+'"');
