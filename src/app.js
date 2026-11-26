import {stacks,fixture} from './stacks.js';
import {compare} from './diff.js';
const by=id=>document.getElementById(id);
const key='stack-relay-fictional-v1';
let records=[], storageAvailable=true;
try {const loaded=JSON.parse(localStorage.getItem(key)??'[]');if(!Array.isArray(loaded))throw Error();records=loaded.filter(x=>stacks[x?.version]&&Array.isArray(x.path)&&x.checks&&typeof x.checks==='object');} catch {storageAvailable=false;}
let edition='v1', card=1, previous=null, path=[1], checks={}, source=null, mode='known', banner='';
const el=(tag,value,parent=by('body'))=>{const node=document.createElement(tag);node.textContent=value;parent.append(node);return node;};
const button=(label,fn)=>{const n=el('button',label,by('actions'));n.type='button';n.onclick=fn;};
function go(id,record=true){previous=card;card=id;if(record)path.push(id);banner='';render();by('title').focus();}
function start(){source=null;path=[1];checks={};go(2);}
function save(){
 const entry={version:edition,path:[...path,6],checks:{...checks}};
 records=[...records,entry];source=entry;
 if(storageAvailable){try{localStorage.setItem(key,JSON.stringify(records));}catch{storageAvailable=false;}}
 go(6);banner=storageAvailable?'Handoff saved as a new record.':'Handoff kept in this tab only.';render();
}
function review(r){const before=stacks[r.version];let after=stacks[edition];if(mode==='unknown')after={...after,cards:{...after.cards,3:{...after.cards[3],rev:9,change:'unknown'}}};return compare(r,before,after);}
function resume(r,result){
 const target=result.target??(r.path.at(-1)===6?null:r.path.at(-1));
 if(target===null)return;
 const cut=result.target!==null?r.path.indexOf(target):-1;
 path=cut>0?r.path.slice(0,cut):[1];
 checks=Object.fromEntries(result.kept.filter(id=>id!==target).map(id=>[id,r.checks[id]]));
 go(target);
}
function render(){
 const stack=stacks[edition];by('edition').textContent=edition.toUpperCase();by('title').textContent=stack.cards[card].title;
 by('location').textContent='CARD '+card+' / 6'+(previous?' · FROM '+previous:'');
 by('body').replaceChildren();by('actions').replaceChildren();by('status').textContent=banner;
 if(card===1){
  el('p','Carry a path and its reasons into the next shift. When the kit instructions change, reopen the affected decision.');
  button('Start → Card 2',start);button('Open handoff → Card 6',()=>{source=records.at(-1)??fixture;go(6,false);});
 } else if(card===2){
  el('p','The fictional inventory label reads E-104. Enter its ID to record a match.');
  const l=el('label','Inventory ID');l.htmlFor='inventory';const input=el('input','');input.id='inventory';input.autocomplete='off';
  button('Check ID → Card 3',()=>{if(input.value.trim().toUpperCase()!=='E-104'){by('status').textContent='The ID does not match. Stay here and check the label.';return;}checks[2]='Inventory E-104 matched';go(3);});
 } else if(card===3){
  el('p',edition==='v1'?'Version 1: Sort by the label on the sleeve.':'Version 2: Sort by the label on the insert, even if the sleeve differs.');
  button('Blue dot → Card 4',()=>{checks[3]=edition==='v1'?'Blue dot on sleeve':'Blue dot on insert';go(4);});
  button('Stripes → Card 5',()=>{checks[3]=edition==='v1'?'Stripes on sleeve':'Stripes on insert';go(5);});
 } else if(card===4||card===5){
  el('p',card===4?'Check the blue insert for the exhibit.':'Check the striped insert for the exhibit.');
  button('Confirm and save → Card 6',()=>{checks[card]=card===4?'Blue insert present':'Striped insert present';save();});
  button('Revisit sorting → Card 3',()=>{const i=path.lastIndexOf(3);path=path.slice(0,i<0?1:i);delete checks[3];delete checks[4];delete checks[5];go(3);});
 } else {
  const r=source??records.at(-1)??fixture, result=review(r);
  const title=el('p','Recorded in '+r.version+' · '+r.path.join(' → '));title.className='record';
  el('p',result.reason);
  const list=el('ul','');
  for(const [id,why] of Object.entries(r.checks))el('li',(result.kept.includes(Number(id))?'Carried forward':'Previous record only')+' · Card '+id+': '+why,list);
  if(result.target!==null||r.path.at(-1)!==6)button('Resume → Card '+(result.target??r.path.at(-1)),()=>resume(r,result));
  if(edition==='v1')button('Compare with v2',()=>{edition='v2';mode='known';render();});
  else button(mode==='known'?'Try unclassified revision':'Restore classified revision',()=>{mode=mode==='known'?'unknown':'known';render();});
  if(r!==fixture)button('Open sample v1 record',()=>{source=fixture;render();});
  if(records.length>1&&r!==records[0])button('Open first saved record',()=>{source=records[0];render();});
  button('Cover → Card 1',()=>go(1,false));
 }
}
render();
