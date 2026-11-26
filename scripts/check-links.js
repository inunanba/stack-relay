import {stacks} from '../src/stacks.js';
for(const stack of Object.values(stacks)) for(const [id,card] of Object.entries(stack.cards))
  for(const to of card.links) if(!Object.hasOwn(stack.cards,to)) throw Error(stack.id+': broken link '+id+' → '+to);
console.log('All card links resolve');
