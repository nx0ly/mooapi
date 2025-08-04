const { buildSync } = require("esbuild");

buildSync({
    entryPoints: ["src/index.ts"],
    minify: true,
    platform: "browser",
    treeShaking: true,
    bundle: true,
    format: "iife",
    outdir: "dist",
    target: "es2015"
}).errors.forEach(e => console.error(e));