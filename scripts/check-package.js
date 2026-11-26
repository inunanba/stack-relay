import {readFileSync, existsSync, statSync} from 'node:fs';
import {resolve} from 'node:path';

const root=resolve(new URL('..', import.meta.url).pathname);
const requiredFiles=[
  'README.md','LICENSE','index.html','style.css','assets/stack-relay-logo.svg',
  'docs/DEVPOST_DRAFT.md','docs/DEMO_SCRIPT_v1.md','docs/SHOT_LIST.md',
  '.kiro/hooks','.kiro/specs','.kiro/steering'
];
const missing=requiredFiles.filter(p=>!existsSync(resolve(root,p)));
if(missing.length) throw new Error('Missing submission paths: '+missing.join(', '));

for(const dir of ['.kiro/hooks','.kiro/specs','.kiro/steering']){
  if(!statSync(resolve(root,dir)).isDirectory()) throw new Error(dir+' must be a directory');
}

const ignore=readFileSync(resolve(root,'.gitignore'),'utf8')
  .split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('#'));
const hidesKiro=ignore.some(x=>!x.startsWith('!') && /(^|\/)\*?\*?\/?\.kiro(\/|$)/.test(x));
if(hidesKiro) throw new Error('.gitignore hides required .kiro material');

const readme=readFileSync(resolve(root,'README.md'),'utf8');
const html=readFileSync(resolve(root,'index.html'),'utf8');
if(!readme.includes('assets/stack-relay-logo.svg')) throw new Error('README logo reference missing');
if(!html.includes('assets/stack-relay-logo.svg')) throw new Error('App logo reference missing');
if(!readFileSync(resolve(root,'docs/DEVPOST_DRAFT.md'),'utf8').startsWith('DRAFT')) throw new Error('Devpost review gate missing');

const appFiles=['index.html','style.css','src/app.js','src/diff.js','src/stacks.js'];
const remote=appFiles.filter(p=>/\b(?:https?:)?\/\//i.test(readFileSync(resolve(root,p),'utf8')));
if(remote.length) throw new Error('External runtime URL found in: '+remote.join(', '));

console.log('Submission package PASS: required tree, .kiro visibility, logo references, review gate, and no external runtime URL');
