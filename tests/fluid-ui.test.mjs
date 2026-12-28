// Fluid Experience System — rendered-behaviour test (Chromium mobile emulation, View Transitions ON).
// Browser validation only; not a physical-device test.
import assert from 'node:assert/strict';import {mkdirSync} from 'node:fs';import {launch} from './qa-helpers.mjs';
process.env.FORCE_VT='1';const out='qa-screenshots/fluid';mkdirSync(out,{recursive:true});
const h=await launch();const {page:p}=h;let n=0;const ok=(m,c)=>{assert(c,m);n++;console.log('PASS',m)};
const vtCount=()=>p.evaluate(()=>window.__vt||0);
await p.evaluate(()=>{const o=document.startViewTransition.bind(document);document.startViewTransition=f=>{window.__vt=(window.__vt||0)+1;return o(f)}});
// Branding + DME
ok('Prism logo in header and drawer',await p.locator('header img.prism-logo[src="prism.svg"]').count()===1&&await p.locator('#hub-drawer .drawer-brand img').count()===1);
const dme=await p.$eval('header h2',e=>{const c=getComputedStyle(e);return [c.webkitTextStrokeWidth,c.filter,c.backgroundImage]});
ok('Diamond Micro-Edge on brand title '+dme[0],parseFloat(dme[0])>0&&parseFloat(dme[0])<=0.3&&/drop-shadow/.test(dme[1])&&/gradient/.test(dme[2]));
ok('body text unaffected by DME',await p.$eval('main h1',e=>getComputedStyle(e).webkitTextStrokeWidth)==='0px');
ok('AMOLED black canvas',await p.$eval('body',e=>getComputedStyle(e).backgroundColor)==='rgb(0, 0, 0)');
ok('edge-to-edge viewport-fit=cover',await p.$eval('meta[name=viewport]',m=>m.content.includes('viewport-fit=cover')));
// Shared-element course open
await p.evaluate(()=>window.scrollTo(0,420));await p.waitForTimeout(150);const homeY=await p.evaluate(()=>scrollY);const v0=await vtCount();await p.click('.home-course-card[data-code=AML2080] .home-course-open');await p.locator('.course-home').waitFor();await p.waitForTimeout(700);
ok('course open runs a View Transition',await vtCount()>v0);
await p.evaluate(()=>window.academicBack());await p.waitForTimeout(800);ok('back to Home restores course-list scroll ('+homeY+'px)',homeY>300&&Math.abs(await p.evaluate(()=>scrollY)-homeY)<4);
await p.click('.home-course-card[data-code=AML2080] .home-course-open');await p.locator('.course-home').waitFor();await p.waitForTimeout(700);
ok('Course Home is isolated from Notes universes',await p.locator('.course-home .notes-bg, main.notes-themed').count()===0);
const att=await p.$eval('.ch-attendance',e=>e.getBoundingClientRect().height/innerHeight);ok('attendance ≈15% of viewport ('+(att*100).toFixed(1)+'%)',att>0.1&&att<0.2);
const rows=await p.$$eval('.ed-row',r=>r.map(x=>x.getBoundingClientRect().height));ok('Editorial section rows compact, ≥44px touch ('+rows.join(',')+')',rows.length===4&&rows.every(x=>x>=44&&x<=52));
await p.screenshot({path:out+'/course-home.png'});
// Scroll restoration on return
await p.evaluate(()=>window.scrollTo(0,140));await p.waitForTimeout(100);const y0=await p.evaluate(()=>scrollY);
await p.locator('.ed-row[data-route=Formulas]').click();await p.waitForTimeout(700);ok('section opened',await p.$eval('main',m=>m.dataset.page)==='Formulas');
await p.evaluate(()=>window.academicBack());await p.waitForTimeout(800);
ok('back restores Course Home scroll ('+y0+')',Math.abs(await p.evaluate(()=>scrollY)-y0)<4&&await p.$eval('main',m=>m.dataset.page)==='Course');
// Predictive back preview + cancel
await p.evaluate(()=>{__academicBackGesture('start',0,0);__academicBackGesture('progress',.5,0)});
ok('predictive back: page follows gesture',await p.$eval('main',m=>m.classList.contains('back-gesture')&&getComputedStyle(m).transform!=='none'));
await p.evaluate(()=>__academicBackGesture('cancel',0,0));await p.waitForTimeout(350);
ok('predictive back: cancel settles back',await p.$eval('main',m=>!m.classList.contains('back-gesture')));
// Editorial Command sheet
await p.evaluate(()=>document.querySelector('body>header').classList.remove('is-collapsed'));await p.getByRole('button',{name:'Open navigation'}).click();await p.getByRole('button',{name:'Choose Select course'}).click();await p.locator('.hub-option').first().waitFor();await p.waitForTimeout(500);
const opt=await p.$$eval('.hub-option',o=>o.map(x=>[x.querySelector('.hub-option-num')?.textContent,x.getAttribute('aria-selected'),Math.round(x.getBoundingClientRect().height)]));
ok('Editorial options numbered, one selected',opt.every((o,i)=>o[0]===String(i+1).padStart(2,'0'))&&opt.filter(o=>o[1]==='true').length===1);
await p.screenshot({path:out+'/editorial-command.png'});
await p.keyboard.press('Escape');await p.waitForTimeout(400);await p.keyboard.press('Escape');await p.waitForTimeout(400);
// Universal search
await p.evaluate(()=>document.querySelector('body>header').classList.remove('is-collapsed'));await p.click('#hub-search-open');await p.locator('.ps input').waitFor();await p.locator('.ps input').fill('fourier');await p.waitForTimeout(300);
const hits=await p.locator('.ps-hit').count();const codes=await p.$$eval('.ps-hit small',s=>[...new Set(s.map(x=>x.textContent))]);
ok('search spans courses ('+hits+' hits: '+codes.join(',')+')',hits>3&&codes.length>=2);
await p.screenshot({path:out+'/search.png'});
await p.locator('.ps-chips button[data-k=formula]').click();await p.waitForTimeout(200);ok('formula filter renders KaTeX',await p.locator('.ps-hit em .katex').count()>0);
await p.locator('.ps-chips button[data-k=chapter]').click();await p.waitForTimeout(200);await p.locator('.ps-hit').first().click();await p.locator('.notes-themed').first().waitFor({timeout:8000});
ok('search result opens Notes chapter',await p.locator('.ps:not([hidden])').count()===0);
// Collapsing header + bar follow
await p.mouse.wheel(0,1500);await p.waitForTimeout(600);ok('header collapses on downward scroll',await p.$eval('body>header',h=>h.classList.contains('is-collapsed')));
await p.mouse.wheel(0,-200);await p.waitForTimeout(600);ok('header restores on upward scroll',await p.$eval('body>header',h=>!h.classList.contains('is-collapsed')));
// Diagram viewer (AML2070 has vector figures)
await h.open('AML2070');await h.chapter(5);const fig=p.locator('main .notes-figure-svg').first();
if(await fig.count()){await fig.scrollIntoViewIfNeeded();await p.waitForTimeout(300);const ys=await p.evaluate(()=>scrollY);await fig.click();await p.locator('.dv').waitFor();await p.waitForTimeout(450);
 await p.screenshot({path:out+'/diagram-viewer.png'});ok('diagram viewer opens',true);await p.evaluate(()=>window.academicBack());await p.waitForTimeout(400);
 ok('viewer closes on back, reading position kept',await p.locator('.dv').count()===0&&Math.abs(await p.evaluate(()=>scrollY)-ys)<4)}
// Contextual floating actions (Notes only, on upward scroll)
await p.mouse.wheel(0,2400);await p.waitForTimeout(500);ok('contextual actions hidden while reading down',await p.$eval('.cfab',b=>b.classList.contains('is-hidden')));
await p.mouse.wheel(0,-300);await p.waitForTimeout(500);ok('contextual actions appear on upward scroll',await p.$eval('.cfab',b=>!b.classList.contains('is-hidden')));
await p.screenshot({path:out+'/contextual-actions.png'});
await p.locator('.cfab button[aria-label=Bookmark]').click();await p.waitForTimeout(300);ok('contextual Bookmark uses the existing topic bookmark',await p.locator('.cfab button[aria-label=Bookmark]').getAttribute('aria-pressed')==='true'&&await p.getByRole('button',{name:'Remove bookmark'}).count()>=1);
// Magnetic Carousel (PYL1002 ch.6 acoustic explorer)
await h.open('PYL1002');await h.chapter(6);const mc=p.locator('.mc').first();await mc.scrollIntoViewIfNeeded();
const sel=mc.locator('select');const before=await sel.inputValue();await mc.locator('.mc-step').last().click();await p.waitForTimeout(900);
ok('carousel next button commits native select ('+before+' → '+await sel.inputValue()+')',await sel.inputValue()!==before);
await p.evaluate(()=>document.querySelector('.mc .mc-track').scrollBy({left:-200,behavior:'smooth'}));await p.waitForTimeout(1200);
ok('carousel swipe snaps back to first option',await sel.inputValue()===before);
ok('carousel is a listbox with active descendant',await mc.locator('[role=listbox][aria-activedescendant]').count()===1);
await p.evaluate(()=>window.scrollBy(0,-120));await p.waitForTimeout(400);await p.screenshot({path:out+'/magnetic-carousel.png'});
ok('carousel not used outside Notes',await p.evaluate(()=>[...document.querySelectorAll('.mc')].every(m=>m.closest('.notes-themed'))));
// Reduced motion: no View Transition
await p.emulateMedia({reducedMotion:'reduce'});const v1=await vtCount();await h.open('AML2050');await p.waitForTimeout(400);ok('reduced motion skips page transitions',await vtCount()===v1);
ok('no page errors '+JSON.stringify(h.errors),h.errors.length===0);
console.log('fluid-ui: '+n+' checks passed');await h.close();
