import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
// Run from the extracted one-man-source.zip, before the next static build.
const filename=resolve(process.argv[2]||'.','components/cinema/CinemaPortfolio.tsx');
let code=readFileSync(filename,'utf8');
const patches=[
  ["['Progetti','#progetti'],...(!editorial?", "['Progetti','#progetti'],['Proposte','/proposte'],...(!editorial?"],
  ["onClick={e=>{e.preventDefault();close(href);}} onFocus=", "onClick={e=>{if(href.startsWith('#')){e.preventDefault();close(href);}}} onFocus="]
];
for(const [before,after] of patches){if(code.includes(after))continue;if(code.split(before).length!==2)throw new Error('Navigation version changed, apply this patch manually.');code=code.replace(before,after);}
writeFileSync(filename,code);console.log('Proposte navigation updated');
