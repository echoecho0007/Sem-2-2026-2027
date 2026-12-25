import {launch} from './qa-helpers.mjs';
const out='/mnt/session/outputs/screenshots';
for(const scheme of ['dark','light']){const h=await launch({colorScheme:scheme});
 for(const [n,txt] of [[6,'GRF'],[9,'force plate']]){await h.open('AML2070');await h.chapter(n);
  const f=h.page.locator('main figure, main .notes-fig').filter({has:h.page.locator('svg text',{hasText:txt})}).first();
  console.log(n,await f.count());if(await f.count()){await f.scrollIntoViewIfNeeded();await f.screenshot({path:out+'/AML2070-ch'+n+'-fig-'+scheme+'.png'})}}
 console.log(h.errors);await h.close()}
