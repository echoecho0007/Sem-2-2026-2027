// Replaces the three garbled AI raster images in AML2070 (5:6, 6:25, 9:61) with accurate vector schematics (labels drawn as text).
import fs from 'node:fs';
const figs={
 'ch05.mjs':{6:{h:250,el:[
  ['t',100,18,'Muscles act on the skeleton','f',12],
  ['l',70,40,70,170,'m',0,9],['c',70,34,9,'m'],['l',70,170,150,200,'m',0,8],['c',70,172,7,'m','m'],
  ['pg',[60,55,82,58,90,110,84,160,66,150,58,100],'r','r'],['l',84,160,95,182,'o',0,2],
  ['lab',75,232,'bone + muscle + tendon'],
  ['t',300,18,'Elbow: tendon → joint moment','f',12],
  ['l',250,40,250,150,'m',0,9],['l',250,150,385,150,'m',0,8],['c',250,150,8,'f','m'],
  ['pg',[240,50,262,52,272,120,262,146,246,120],'r','r'],
  ['ar',275,150,275,75,'o','F_m',0,2.4,17,0],
  ['l',250,165,275,165,'g',1],['t',262,180,'d','g',11],
  ['ar',380,150,380,205,'c','W',0,2,10,0],
  ['t',318,225,'M = F_m · d','f',12]]}},
 'ch06.mjs':{25:{h:250,el:[
  ['t',100,18,'Kinematics: motion & angles','f',12],
  ['c',95,45,11,'m'],['l',95,56,100,120,'m',0,4],['l',100,120,125,170,'m',0,4],['l',125,170,110,220,'m',0,4],['l',110,220,135,222,'m',0,4],
  ['l',100,120,70,165,'m',0,4],['l',70,165,72,215,'m',0,4],['l',97,75,125,105,'m',0,3],['l',97,75,72,108,'m',0,3],
  ['pt',100,120,'θ_hip','a',16,-2],['pt',125,170,'θ_knee','a',22,0],['pt',110,220,'θ_ankle','a',-24,4],
  ['ar',140,60,175,60,'g','v',0,1.6],
  ['t',300,18,'Kinetics: forces','f',12],
  ['c',295,45,11,'m'],['l',295,56,300,120,'m',0,4],['l',300,120,325,170,'m',0,4],['l',325,170,310,220,'m',0,4],['l',310,220,335,222,'m',0,4],
  ['l',300,120,270,165,'m',0,4],['l',270,165,272,215,'m',0,4],
  ['pt',300,105,'COM','o',22,0],['ar',300,105,300,160,'r','mg',0,2.4,-18,0],
  ['ar',320,240,312,190,'c','GRF',0,2.4,20,0],['l',250,240,370,240,'m',1]]}},
 'ch09.mjs':{61:{h:250,el:[
  ['r',18,80,44,30,'c','c'],['c',62,95,10,'c'],['l',40,110,40,150,'m'],['l',40,150,28,175,'m'],['l',40,150,52,175,'m'],['lab',40,215,'optical'],
  ['pg',[90,150,150,150,160,130,100,130],'g','g'],['ar',125,140,125,90,'r','F',0,2.2,10,0],['lab',125,215,'force plate'],
  ['pg',[175,90,225,85,232,150,180,158],'r','r'],['c',195,110,5,'o','o'],['c',212,118,5,'o','o'],['pl',[178,180,186,180,190,165,195,195,200,170,205,186,210,180,222,180],'o'],['lab',200,215,'EMG'],
  ['r',258,100,44,34,'v','v'],['ar',280,117,315,117,'r','x',0,1.6,0,8],['ar',280,117,280,82,'g','y',0,1.6,10,0],['ar',280,117,262,140,'c','z',0,1.6,-8,0],['lab',280,215,'IMU'],
  ['r',348,70,24,30,'m','m'],['pg',[350,100,370,100,395,170,325,170],'c','c'],['lab',360,215,'ultrasound']]}}};
let n=0;for(const [f,m] of Object.entries(figs)){const p='courses/AML2070/notes/'+f;const src=fs.readFileSync(p,'utf8');const i=src.indexOf('export default ');const d=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));
for(const [k,fig] of Object.entries(m)){const b=d.blocks[k];if(b.kind!=='visual')throw new Error(f+k);b.fig=fig;b.value=b.value.replace(/^Description of the (diagrams?|images?)\s*:\s*/i,'');b.vectorReplaced='garbled-ai-image';n++}
fs.writeFileSync(p,src.slice(0,i)+'export default '+JSON.stringify(d)+';\n')}
for(const f of ['AML2070-5-6.webp','AML2070-6-25.webp','AML2070-9-61.webp'])fs.rmSync('android-pilot/app/src/main/assets/figs/'+f,{force:true});console.log('replaced',n);
