#!/usr/bin/env bun
const input = process.argv.slice(2).join(' ') || await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
try {
  const obj = JSON.parse(input);
  console.log(Object.keys(obj).join('\n'));
} catch(e) {
  console.error('Invalid JSON');
  process.exit(1);
}
