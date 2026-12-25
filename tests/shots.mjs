import {launch} from './qa-helpers.mjs';import {mkdirSync} from 'node:fs';
const out='/mnt/session/outputs/screenshots';mkdirSync(out,{recursive:true});
const targets=[['AML2070',5,'.notes-fig, svg'],['AML2070',6,'.notes-fig, svg'],['AML2070',9,'.notes-fig, svg'],['AML2080',5,'.notes-math'],['AML2050',3,'.notes-math']];
for(const scheme of ['dark','light']){const h=await launch({colorScheme:scheme});
 for(const [c,n,sel] of targets){await h.open(c);await h.chapter(n);
  const el=h.page.locator('main '+sel).nth(2);if(await el.count())await el.scrollIntoViewIfNeeded();await h.page.waitForTimeout(400);
  await h.page.screenshot({path:out+'/'+c+'-ch'+n+'-'+scheme+'.png'});
  const bg=await h.page.evaluate(()=>{const m=document.querySelector('.notes-math');return m?getComputedStyle(m).backgroundImage+'|'+getComputedStyle(m).backgroundColor:'none'});
  const svgs=await h.page.locator('main svg').count();console.log(scheme,c,n,'mathbg',bg,'svgs',svgs);}
 console.log('errors',h.errors);await h.close();}
