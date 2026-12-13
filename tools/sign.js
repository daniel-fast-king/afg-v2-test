// node tools/sign.js my-script.js   -> prints the signature to paste in the admin page next to the script
const c=require("crypto"),fs=require("fs");
const js=fs.readFileSync(process.argv[2],"utf8"),key=fs.readFileSync("private.pem","utf8");
console.log(c.sign("sha256",Buffer.from(js,"utf8"),{key,dsaEncoding:"ieee-p1363"}).toString("base64"));
