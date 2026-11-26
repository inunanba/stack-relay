import test from 'node:test';
import assert from 'node:assert/strict';
class Element {
 constructor(){this.children=[];this.textContent='';this.value='';}
 append(node){this.children.push(node);}
 replaceChildren(){this.children=[];}
 focus(){}
}
test('handlers drive v1, revise to card 3, append v2 and fall back to 2',async()=>{
 const map=new Map(), stored=new Map();
 globalThis.document={getElementById:id=>{if(!map.has(id))map.set(id,new Element());return map.get(id);},createElement:()=>new Element()};
 globalThis.localStorage={getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)};
 const click=s=>{const n=map.get('actions').children.find(x=>x.textContent===s);assert.ok(n,s);n.onclick();};
 const title=s=>assert.equal(map.get('title').textContent,s);
 await import('../src/app.js');
 click('Start → Card 2');click('Check ID → Card 3');title('Match the inventory ID');
 map.get('body').children.at(-1).value='E-104';click('Check ID → Card 3');
 click('Blue dot → Card 4');click('Confirm and save → Card 6');
 const [v1]=JSON.parse([...stored.values()][0]);
 click('Compare with v2');
 assert.match(map.get('body').children.at(-1).children[0].textContent,/Carried forward/);
 click('Resume → Card 3');click('Stripes → Card 5');click('Confirm and save → Card 6');
 const entries=JSON.parse([...stored.values()][0]);
 assert.deepEqual(entries[0],v1);assert.deepEqual(entries[1].path,[1,2,3,5,6]);assert.equal(entries[1].version,'v2');
 click('Open first saved record');click('Try unclassified revision');click('Resume → Card 2');title('Match the inventory ID');
});
