const cards = {
  1:{title:'Exhibit kit',links:[2,6],rev:1}, 2:{title:'Match the inventory ID',links:[3],rev:1},
  3:{title:'Sort the label',links:[4,5],rev:1}, 4:{title:'Blue dot',links:[3,6],rev:1},
  5:{title:'Striped label',links:[3,6],rev:1}, 6:{title:'Handoff',links:[],rev:1}
};
export const stacks = {
  v1:{id:'v1',cards},
  v2:{id:'v2',cards:{...cards,3:{...cards[3],rev:2,change:'decision'}}}
};
export const fixture={version:'v1',path:[1,2,3,4,6],checks:{2:'Inventory E-104 matched',3:'Blue dot on sleeve',4:'Blue insert present'}};
