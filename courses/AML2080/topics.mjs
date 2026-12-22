// Each group lists 1-based topic indices within its module. Columns follow
// checkpoint order, tutorial/choice/case pair, then formula order.
const links=[
 ['1 12 3 23 2 23 3','23 3 23 23','1 12 2 2 2 2 2 3 3 23'],
 ['23 2 12','12 23 13 23','12 12 3'],
 ['2 3 12','3 3 3 3','12 3 3'],
 ['12 1 12 4 4 34','3 34 34 4','12 12 3 34 3 4'],
 ['1 2 12','12 12 2 2','1 12 2'],
 ['12 2 12 4 3 34','34 3 12 34','1 12 2 12 34 34 4'],
 ['2 2 2 4 34 34','34 34 13 12','1 12 2 34 4 24'],
 ['2 2 1','1 1 1 1','1 1 2 2'],
 ['12 12 12','12 2 13 12','12 2 3 3 3'],
 ['13 23 23','23 13 13 12','12 23 23 23 23'],
 ['2 12 2','12 12 2 12','12 2 2'],
 ['12 12 2','12 12 12 12','12 12 12 1'],
 ['1 2 3','23 3 23 12','12 2 1 3'],
 ['1 1 1 3 34 34 5 5 56','1346 56 56 234','1 12 3 34 34 5 56']
];
export function linkTopics(i,chapter,topics,extras){
 const groups=links[i].map(group=>group.split(' ').map(code=>[...code].map(n=>topics[Number(n)-1].id)));
 const collections=[chapter.practice,extras,chapter.formulas];
 collections.forEach((items,j)=>{
  if(items.length!==groups[j].length)throw new Error('Review topic links in '+chapter.id);
  items.forEach((item,k)=>{
   if(j===2)item.topicIds=groups[j][k];
   else item.tags=[chapter.id,...groups[j][k]];
  });
 });
 chapter.blocks.filter(b=>b.kind==='quiz').forEach((b,k)=>{
  b.value=JSON.stringify({...JSON.parse(b.value),tags:chapter.practice[k].tags});
 });
}
