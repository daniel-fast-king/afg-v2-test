#!/usr/bin/env node
/* Lists every PDF / Word / PowerPoint file inside www/ and writes www/files-manifest.js.
   The app uses that list to find your files even when the name differs a little (capital letters, spaces, _ or -),
   and to show any file you drop into www/study-materials/<subject>/ without editing anything.
   Runs by itself in the GitHub build. You can also run it by hand:  node scripts/make-manifest.js */
const fs = require("fs"), path = require("path");
const WWW = path.join(__dirname, "..", "www");
const OK = /\.(pdf|docx|pptx)$/i;
const out = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "lib" || e.name === "node_modules") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (OK.test(e.name)) out.push(path.relative(WWW, p).split(path.sep).join("/"));
  }
})(WWW);
out.sort((a, b) => a.localeCompare(b));
fs.writeFileSync(path.join(WWW, "files-manifest.js"),
  '"use strict";\n/* made by scripts/make-manifest.js, do not edit by hand */\nwindow.AFG_FILES=' + JSON.stringify(out, null, 1) + ";\n");
console.log("files-manifest.js: " + out.length + " file(s)");
