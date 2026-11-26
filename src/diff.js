export function compare(record, before, after) {
  const fallback=()=>({target:2,kept:[],review:[],reason:'Cannot verify this revision. Recheck from inventory.',history:record?.path?.slice?.() ?? []});
  if (!before?.cards || !after?.cards || record?.version!==before.id || !Array.isArray(record.path) || record.path[0]!==1) return fallback();
  const path=record.path;
  if (path.some((id,i)=>!before.cards[id] || !after.cards[id] || (i>0 && !before.cards[path[i-1]].links?.includes(id)))) return fallback();
  const kept=[],review=[];
  let target=null;
  for(let i=0;i<path.length;i++){
    const id=path[i], a=before.cards[id], b=after.cards[id];
    if(!Array.isArray(a.links)||!Array.isArray(b.links)||a.rev==null||b.rev==null) return fallback();
    const linksChanged=JSON.stringify(a.links)!==JSON.stringify(b.links);
    const changed=a.rev!==b.rev || linksChanged;
    if(changed && (!['decision','check','visual'].includes(b.change) || (linksChanged && b.change!=='decision'))) return fallback();
    if(changed && b.change!=='visual' && target===null) target=id;
    if(Object.hasOwn(record.checks??{},id)){
      if(target===null) kept.push(id); else review.push(id);
    }
  }
  return {target,kept,review,reason:target===null?'Recorded checks still apply.':'Review the first affected card.',history:[...path]};
}
