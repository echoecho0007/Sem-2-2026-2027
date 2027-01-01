// Schematics, phasors and state graphics for the ELL1000 numerical explorers.
// Every figure is redrawn from the current slider values, so geometry and outputs cannot disagree.
const NS='http://www.w3.org/2000/svg';
const C={c:'var(--fig-c,#22d3ee)',a:'var(--fig-a,#f59e0b)',g:'var(--fig-g,#a3e635)',p:'var(--fig-p,#f472b6)',f:'currentColor'};
const rad=d=>d*Math.PI/180;
const num=x=>Number(x.toPrecision(3)).toString().replace('-','−');

function pen(svg){
 let host=svg;
 const add=(tag,attrs)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);host.append(n);return n};
 const d={add};
 d.line=(x1,y1,x2,y2,c=C.f,w=1.8,extra={})=>add('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w,'stroke-linecap':'round',...extra});
 d.dash=(x1,y1,x2,y2,c=C.f)=>d.line(x1,y1,x2,y2,c,1,{'stroke-dasharray':'4 4',opacity:.75});
 d.path=(p,c=C.f,w=1.8,extra={})=>add('path',{d:p,stroke:c,'stroke-width':w,fill:'none','stroke-linejoin':'round',...extra});
 d.rect=(x,y,width,height,c=C.f,fill='none',opacity=1)=>add('rect',{x,y,width:Math.max(0,width),height:Math.max(0,height),stroke:c,'stroke-width':1.5,fill,'fill-opacity':opacity,rx:2});
 d.circle=(cx,cy,r,c=C.f,fill='none')=>add('circle',{cx,cy,r,stroke:c,'stroke-width':1.5,fill});
 d.dot=(x,y,c=C.f)=>d.circle(x,y,3,c,c);
 // Text with x_1 or x_{ab} subscripts.
 d.text=(x,y,value,c=C.f,anchor='middle',size=11)=>{const t=add('text',{x,y,fill:c,'font-size':size,'text-anchor':anchor});
  String(value).split(/(_\{[^}]*\}|_[A-Za-z0-9]+)/).forEach(part=>{if(!part)return;const s=document.createElementNS(NS,'tspan');
   if(part[0]==='_'){s.setAttribute('baseline-shift','sub');s.setAttribute('font-size','72%');s.textContent=part.replace(/^_\{?|\}$/g,'')}else s.textContent=part;t.append(s)});return t};
 d.arrow=(x1,y1,x2,y2,c=C.f,w=2)=>{d.line(x1,y1,x2,y2,c,w);const L=Math.hypot(x2-x1,y2-y1);if(L<3)return;const s=Math.min(8,L*.6),u=(x2-x1)/L,v=(y2-y1)/L;
  add('path',{d:'M'+x2+' '+y2+'L'+(x2-s*u-s*.5*v)+' '+(y2-s*v+s*.5*u)+'L'+(x2-s*u+s*.5*v)+' '+(y2-s*v-s*.5*u)+'Z',fill:c,stroke:'none'})};
 // Two-terminal elements drawn between the ends of a horizontal or vertical branch.
 const branch=(x1,y1,x2,y2,half,draw)=>{const L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
  const g=add('g',{transform:'translate('+x1+' '+y1+') rotate('+a+')'});const m=L/2,outer=host;host=g;draw(m);
  d.line(0,0,m-half,0);d.line(m+half,0,L,0);host=outer};
 d.resistor=(x1,y1,x2,y2,c=C.f)=>branch(x1,y1,x2,y2,18,m=>d.path('M'+(m-18)+' 0l3 -7l6 14l6 -14l6 14l6 -14l6 14l3 -7',c));
 d.capacitor=(x1,y1,x2,y2,c=C.f)=>branch(x1,y1,x2,y2,4,m=>{d.line(m-4,-11,m-4,11,c,2.4);d.line(m+4,-11,m+4,11,c,2.4)});
 d.source=(cx,cy,symbol)=>{d.circle(cx,cy,14);if(symbol==='i')d.arrow(cx,cy+9,cx,cy-9);else{d.text(cx,cy-3,'+');d.text(cx,cy+11,'−')}};
 d.coil=(x,y,turns,height,dir=1)=>{const n=Math.max(2,Math.min(14,turns)),h=height/n;let p='M'+x+' '+y;for(let i=0;i<n;i++)p+='a'+(h/2)+' '+(h/2)+' 0 0 '+(dir>0?1:0)+' 0 '+h;d.path(p,C.a)};
 d.block=(x,y,w,h,label,c=C.f)=>{d.rect(x,y,w,h,c);d.text(x+w/2,y+h/2+4,label,c)};
 d.angle=(cx,cy,r,a0,a1,c=C.g)=>{if(Math.abs(a1-a0)<1)return;const pt=a=>(cx+r*Math.cos(rad(a)))+' '+(cy-r*Math.sin(rad(a)));d.path('M'+pt(a0)+'A'+r+' '+r+' 0 '+(Math.abs(a1-a0)>180?1:0)+' '+(a1>a0?0:1)+' '+pt(a1),c,1.3)};
 // Right triangle of an impedance or power: base along +x, rise positive upwards.
 d.triangle=(base,rise,names)=>{const k=Math.min(200/Math.max(Math.abs(base),1e-9),78/Math.max(Math.abs(rise),1e-9));const x0=70,y0=112,x1=x0+base*k,y1=y0-rise*k;
  d.arrow(x0,y0,x1,y0,C.c);if(Math.abs(y1-y0)>2)d.arrow(x1,y0,x1,y1,C.a);d.arrow(x0,y0,x1,y1,C.g,2.4);
  d.text((x0+x1)/2,rise<0?y0-8:y0+16,names[0],C.c);d.text(x1+8,(y0+y1)/2+4,names[1],C.a,'start');
  d.text((x0+x1)/2-8,(y0+y1)/2+(rise<0?20:-12),names[2],C.g,'end')};
 return d;
}

const figures={
 '02-112'(d,[a,b]){d.dot(170,110);d.arrow(30,110,164,110,C.c,1+a*.45);d.arrow(100,30,166,105,C.a,1+b*.45);d.arrow(176,110,310,110,C.g,1+(a+b)*.3);
  d.text(60,132,'I_1 = '+num(a)+' A',C.c);d.text(92,22,'I_2 = '+num(b)+' A',C.a);d.text(268,92,'I_{out} = '+num(a+b)+' A',C.g);d.text(170,185,'Arrow width follows current magnitude')},
 '02-262'(d,[a,b]){d.text(80,24,'Series',C.c);d.dot(12,80);d.resistor(12,80,82,80,C.c);d.resistor(82,80,152,80,C.a);d.dot(152,80);d.text(47,62,'R_1',C.c);d.text(117,62,'R_2',C.a);
  d.text(82,160,'R_{eq} = '+num(a+b)+' Ω',C.g);
  d.text(256,24,'Parallel',C.c);d.line(198,55,198,105);d.line(314,55,314,105);d.resistor(198,55,314,55,C.c);d.resistor(198,105,314,105,C.a);d.line(182,80,198,80);d.line(314,80,330,80);d.dot(182,80);d.dot(330,80);
  d.text(256,42,'R_1',C.c);d.text(256,130,'R_2',C.a);d.text(256,160,'R_{eq} = '+num(a*b/(a+b))+' Ω',C.g)},
 '02-880'(d,[r]){const i=12/(6+r);d.text(85,18,'Thévenin',C.c);d.source(25,100,'v');d.line(25,86,25,50);d.resistor(25,50,135,50);d.line(135,50,135,75);d.resistor(135,75,135,125,C.a);d.line(135,125,135,150);d.line(135,150,25,150);d.line(25,150,25,114);
  d.text(80,36,'R_{th} = 6 Ω');d.text(30,175,'V_{th} = 12 V',C.f,'start');d.text(120,104,'R_L',C.a,'end');
  d.text(255,18,'Norton',C.c);d.source(190,100,'i');d.line(190,86,190,50);d.line(190,50,315,50);d.line(190,114,190,150);d.line(190,150,315,150);d.resistor(248,50,248,150);d.resistor(315,50,315,150,C.a);
  d.text(236,104,'6 Ω',C.f,'end');d.text(303,104,'R_L',C.a,'end');d.text(190,175,'I_N = 2 A');d.text(170,205,'Same load current in both: '+num(i)+' A',C.g)},
 '02-982'(d,[ab,bc,ca]){const A=[80,40],B=[20,150],Cc=[140,150];d.resistor(...A,...B,C.c);d.resistor(...B,...Cc,C.c);d.resistor(...Cc,...A,C.c);
  d.text(36,86,num(ab)+' Ω',C.c,'end');d.text(80,170,num(bc)+' Ω',C.c);d.text(124,86,num(ca)+' Ω',C.c,'start');d.text(80,28,'A');d.text(14,166,'B');d.text(148,166,'C');d.text(80,200,'Delta (given)');
  const s=ab+bc+ca,O=[255,112],A2=[255,36],B2=[193,158],C2=[317,158];d.resistor(...O,...A2,C.a);d.resistor(...O,...B2,C.a);d.resistor(...O,...C2,C.a);d.dot(...O);
  d.text(270,76,'R_A = '+num(ab*ca/s),C.a,'start');d.text(206,118,'R_B = '+num(ab*bc/s),C.a,'end');d.text(304,118,'R_C = '+num(bc*ca/s),C.a,'start');d.text(255,24,'A');d.text(185,172,'B');d.text(325,172,'C');d.text(255,200,'Equivalent star (Ω)')},
 '03-84'(d,[A,s,k]){const w=60+A*1.1,gap=10+s*18,x=170-w/2,y=105-gap/2;d.rect(x,y,w,gap,'none',C.g,.08+k*.035);d.rect(x,y-7,w,7,C.c,C.c);d.rect(x,y+gap,w,7,C.a,C.a);
  const n=Math.round(3+k);for(let i=0;i<n;i++){const px=x+w*(i+.5)/n;d.arrow(px,y+2,px,y+gap-2,C.f,1.1)}
  d.text(170,y-14,'Plate area '+num(A)+' cm², charge +Q',C.c);d.text(170,y+gap+22,'Charge −Q',C.a);d.text(170,205,'d = '+num(s)+' mm,  ε_r = '+num(k)+'  (field arrows show direction)')},
 '03-338'(d,[a,b]){d.text(80,24,'Series',C.c);d.dot(12,80);d.capacitor(12,80,82,80,C.c);d.capacitor(82,80,152,80,C.a);d.dot(152,80);d.text(47,60,'C_1',C.c);d.text(117,60,'C_2',C.a);d.text(82,160,'C_{eq} = '+num(a*b/(a+b))+' µF',C.g);
  d.text(256,24,'Parallel',C.c);d.line(198,55,198,105);d.line(314,55,314,105);d.capacitor(198,55,314,55,C.c);d.capacitor(198,105,314,105,C.a);d.line(182,80,198,80);d.line(314,80,330,80);d.dot(182,80);d.dot(330,80);
  d.text(256,38,'C_1',C.c);d.text(256,134,'C_2',C.a);d.text(256,160,'C_{eq} = '+num(a+b)+' µF',C.g)},
 '04-389'(d,[a,b]){const O=[170,110],k=9,x=O[0]+a*k,y=O[1]-b*k;d.arrow(60,O[1],292,O[1]);d.arrow(O[0],212,O[0],8);d.text(312,114,'Re');d.text(188,14,'Im',C.f,'start');
  d.dash(x,y,x,O[1],C.a);d.dash(x,y,O[0],y,C.c);d.arrow(O[0],O[1],x,y,C.g,2.6);if(a!==0||b!==0)d.angle(O[0],O[1],22,0,Math.atan2(b,a)*180/Math.PI);
  d.text(x,b>=0?y-10:y+18,num(a)+(b<0?' − j':' + j')+num(Math.abs(b)),C.g)},
 '04-838'(d,[R,L,Cap,f]){const w=2*Math.PI*f,X=w*L/1000-1/(w*Cap*1e-6);d.triangle(R,X,['R = '+num(R)+' Ω','X = '+num(X)+' Ω','|Z| = '+num(Math.hypot(R,X))+' Ω']);
  d.text(170,214,X>1e-9?'Net inductive: current lags voltage':X< -1e-9?'Net capacitive: current leads voltage':'At resonance: voltage and current in phase')},
 '04-1443'(d,[S,a]){const P=S*Math.cos(rad(a)),Q=S*Math.sin(rad(a));d.triangle(P,Q,['P = '+num(P)+' W','Q = '+num(Q)+' var','S = '+num(S)+' VA']);
  d.text(170,214,a>0?'Lagging (inductive) load, φ = '+num(a)+'°':a<0?'Leading (capacitive) load, φ = '+num(a)+'°':'Unity power factor')},
 '04-1598'(d,[pf]){const scale=245/Math.max(1,1/pf**2);const bar=(y,name,ref,val,c)=>{d.text(10,y-8,name,C.f,'start');d.rect(10,y,ref*scale,12,C.f,C.f,.25);d.rect(10,y+15,val*scale,12,c,c,.8);d.text(16+ref*scale,y+10,'1 (unity PF)',C.f,'start');d.text(Math.min(276,16+val*scale),y+25,num(val),c,'start')};
  bar(40,'Current for the same real power',1,1/pf,C.c);bar(120,'Copper loss (current squared)',1,1/pf**2,C.a);d.text(170,200,'Power factor '+num(pf))},
 '05-113'(d,[B,A,t]){for(let y=50;y<=170;y+=30)d.arrow(25,y,315,y,C.c,.6+B*.9);const h=30+Math.sqrt(A)*5.5,a=rad(t),cx=170,cy=110;
  const tx=Math.sin(a)*h,ty=Math.cos(a)*h;d.line(cx-tx,cy-ty,cx+tx,cy+ty,C.a,6);d.arrow(cx,cy,cx+Math.cos(a)*72,cy-Math.sin(a)*72,C.g,2.6);d.angle(cx,cy,32,0,t);
  d.text(cx+Math.cos(a)*86,cy-Math.sin(a)*86+4,'n',C.g);d.text(320,38,'B',C.c);d.text(170,208,'θ = '+num(t)+'°,  Φ = BA cos θ = '+num(B*A*.1*Math.cos(a))+' mWb')},
 '05-624'(d,[r,a,b]){const f=100/(r+a*b/(a+b)),f1=f*b/(a+b),f2=f*a/(a+b),w=x=>1+x/14;
  d.source(40,110,'v');d.line(40,96,40,45,C.c,w(f));d.resistor(40,45,170,45,C.a);d.line(170,45,190,45,C.c,w(f));d.line(40,124,40,175,C.c,w(f));d.line(40,175,190,175,C.c,w(f));
  d.line(190,45,190,62,C.c,w(f1));d.resistor(190,62,190,158,C.a);d.line(190,158,190,175,C.c,w(f1));d.line(190,45,285,45,C.c,w(f2));d.line(285,45,285,62,C.c,w(f2));d.resistor(285,62,285,158,C.a);d.line(285,158,285,175,C.c,w(f2));d.line(285,175,190,175,C.c,w(f2));
  d.arrow(58,30,100,30,C.c);d.text(105,18,'R_c = '+num(r),C.a);d.text(62,114,'MMF',C.f,'start');d.text(105,197,'Total flux '+num(f)+' µWb',C.c);
  d.text(176,104,'R_1',C.a,'end');d.text(176,122,num(f1)+' µWb',C.g,'end');d.text(299,104,'R_2',C.a,'start');d.text(299,122,num(f2),C.g,'start');d.text(299,138,'µWb',C.g,'start')},
 '06-493'(d,[V,R]){const Is=V/Math.sqrt(3)/R,Id=Math.sqrt(3)*V/R;const O=[82,108];for(const [ex,ey,n] of [[82,30,'R'],[20,158,'Y'],[144,158,'B']]){d.resistor(O[0],O[1],ex,ey,C.c);d.dot(ex,ey);d.text(ex+(ex<82?-10:10),ey+4,n)}d.dot(...O);
  d.text(82,183,'Star: I_L = '+num(Is)+' A',C.c);d.text(82,210,'P = '+num(3*Is*Is*R)+' W',C.c);
  const A=[258,30],Bb=[196,158],Cc=[320,158];d.resistor(...A,...Bb,C.a);d.resistor(...Bb,...Cc,C.a);d.resistor(...Cc,...A,C.a);d.dot(...A);d.dot(...Bb);d.dot(...Cc);d.text(272,26,'R');d.text(186,162,'Y');d.text(330,162,'B');
  d.text(258,183,'Delta: I_L = '+num(Id)+' A',C.a);d.text(258,210,'P = '+num(V*V*3/R)+' W',C.a)},
 '06-760'(d,[a,b,c]){const O=[170,108],I=[12/a,12/b,12/c],ang=[0,-120,120],k=68/Math.max(...I),cols=[C.c,C.a,C.p],names=['I_R','I_Y','I_B'];let sx=0,sy=0;
  I.forEach((m,i)=>{const x=Math.cos(rad(ang[i]))*m,y=Math.sin(rad(ang[i]))*m;sx+=x;sy+=y;const ex=O[0]+x*k,ey=O[1]-y*k;d.arrow(O[0],O[1],ex,ey,cols[i]);d.text(O[0]+Math.cos(rad(ang[i]))*(m*k+17),O[1]-Math.sin(rad(ang[i]))*(m*k+17)+4,names[i],cols[i])});
  const n=Math.hypot(sx,sy);if(n>1e-6){d.arrow(O[0],O[1],O[0]+sx*k,O[1]-sy*k,C.g,3)}
  d.text(12,208,'Neutral I_N = '+num(n<1e-6?0:n)+' A'+(n<1e-6?' (balanced: phasors cancel)':''),C.g,'start')},
 '07-344'(d,[n,R]){const u=12*n/200;d.rect(100,35,140,140);d.rect(125,60,90,90);d.coil(112,60,8,90,1);d.coil(228,60,n/28,90,0);
  d.line(112,60,40,60);d.line(112,150,40,150);d.source(40,105,'v');d.line(40,60,40,91);d.line(40,119,40,150);d.line(228,60,305,60);d.line(228,150,305,150);d.resistor(305,60,305,150,C.c);
  d.arrow(58,48,90,48,C.g);d.arrow(250,48,282,48,C.g);d.text(72,38,'I_1',C.g);d.text(268,38,'I_2',C.g);d.text(62,110,'12 V',C.f,'start');d.text(292,110,'R',C.c,'end');
  d.text(112,194,'N_1 = 200',C.a);d.text(228,194,'N_2 = '+num(n),C.a);d.text(170,214,'V_2 = '+num(u)+' V,  I_2 = '+num(u/R)+' A,  I_1 = '+num(u/R*n/200)+' A')},
 '07-451'(d,[a,R,X]){d.text(85,20,'Actual circuit',C.c);d.coil(45,55,8,80,1);d.coil(75,55,5,80,0);d.line(58,48,58,142);d.line(62,48,62,142);d.line(12,55,45,55);d.line(12,135,45,135);
  d.line(75,55,135,55);d.line(75,135,135,135);d.block(115,72,40,46,'Z_L',C.a);d.line(135,55,135,72);d.line(135,118,135,135);d.text(60,160,num(a)+' : 1');d.text(135,160,num(R)+(X<0?' − j':' + j')+num(Math.abs(X))+' Ω',C.a);
  d.text(255,20,'Referred to primary',C.c);d.line(200,55,285,55);d.line(200,135,285,135);d.block(265,72,40,46,"Z'_L",C.g);d.line(285,55,285,72);d.line(285,118,285,135);d.dot(200,55);d.dot(200,135);
  d.text(255,160,num(a*a*R)+(X<0?' − j':' + j')+num(Math.abs(a*a*X))+' Ω',C.g);d.text(170,200,"Z'_L = a²Z_L,   |Z'_L| = "+num(a*a*Math.hypot(R,X))+' Ω')},
 '07-770'(d,[phi,r,x]){const O=[30,140],k=200,a=rad(phi),cu=Math.cos(a),su=Math.sin(a);const V=[O[0]+k,O[1]];const I=[cu,-su];
  const P=[V[0]+r*k*cu,V[1]+r*k*su],E=[P[0]+x*k*su,P[1]-x*k*cu];
  d.arrow(...O,...V,C.c,2.4);d.arrow(O[0],O[1],O[0]+95*cu,O[1]+95*su,C.p,2.4);if(r>0)d.arrow(...V,...P,C.a);if(x>0)d.arrow(...P,...E,C.g);d.arrow(...O,...E,C.f,2.2);
  d.angle(O[0],O[1],34,0,-phi);
  d.text(130,phi>40?132:157,'V (reference)',C.c);d.text(O[0]+105*cu,O[1]+105*su+4,'I',C.p);
  // A fixed legend keeps the short voltage-drop phasors legible at every load angle.
  d.line(16,16,34,16,C.a,3);d.text(40,20,'IR drop',C.a,'start');d.line(112,16,130,16,C.g,3);d.text(136,20,'jIX drop',C.g,'start');d.line(214,16,232,16,C.f,3);d.text(238,20,'E (induced)',C.f,'start');
  const e=Math.hypot(1+r*cu+x*su,x*cu-r*su);d.text(170,212,(phi>0?'Lagging':phi<0?'Leading':'Unity')+' load:  |E| = '+num(e)+' pu for V = 1 pu')},
 '07-1235'(d,[V,I,pf]){const Z=V/I,R=Z*pf,X=Z*Math.sqrt(Math.max(0,1-pf*pf));d.triangle(R,X,['R = '+num(R)+' Ω','X = '+num(X)+' Ω','Z = '+num(Z)+' Ω']);
  d.text(170,214,'V = '+num(V)+' V,  I = '+num(I)+' A,  cos φ = '+num(pf))},
 '08-771'(d,[f,P]){const cx=170,cy=108;d.circle(cx,cy,78);d.circle(cx,cy,34);for(let i=0;i<P;i++){const a=rad(90-i*360/P),x=cx+60*Math.cos(a),y=cy-60*Math.sin(a);d.circle(x,y,11,i%2?C.a:C.c);d.text(x,y+4,i%2?'S':'N',i%2?C.a:C.c)}
  d.angle(cx,cy,90,20,-70);d.arrow(cx+90*Math.cos(rad(-62)),cy+90*Math.sin(rad(62)),cx+90*Math.cos(rad(-72)),cy+90*Math.sin(rad(72)),C.g);
  d.text(10,24,num(P)+' poles',C.f,'start');d.text(10,42,num(f)+' Hz',C.f,'start');d.text(10,208,'n_s = 120f / P = '+num(120*f/P)+' rpm',C.g,'start')},
 '08-949'(d,[s,f,P]){const ns=120*f/P,n=ns*(1-s/100),k=250/ns;const bar=(y,name,v,c)=>{d.text(45,y-6,name,C.f,'start');d.rect(45,y,v*k,16,c,c,.75);d.text(Math.min(45+v*k+6,292),y+(v*k>240?30:13),num(v)+' rpm',c,'start')};
  bar(32,'Synchronous field speed n_s',ns,C.c);bar(98,'Rotor speed n',n,C.a);bar(164,'Slip speed n_s − n',ns-n,C.g);d.text(170,214,'Rotor frequency sf = '+num(s*f/100)+' Hz')},
 '08-1204'(d,[P,s]){const loss=P*s/100,h=90,hl=h*s/100,hc=h-hl;d.rect(20,45,95,h,C.c,C.c,.3);d.path('M115 45H235V'+(45+hc)+'H115Z',C.g,1.5,{fill:C.g,'fill-opacity':.3});
  if(s>0)d.path('M115 '+(45+hc)+'C170 '+(45+hc)+' 170 165 170 180L'+(170+Math.max(2,hl))+' 180C'+(170+Math.max(2,hl))+' 150 175 135 135 135H115Z',C.a,1.5,{fill:C.a,'fill-opacity':.35});
  d.text(20,32,'Air-gap '+num(P)+' kW',C.c,'start');d.text(235,32,'Converted '+num(P-loss)+' kW',C.g,'middle');d.text(170,202,'Rotor copper loss sP_{ag} = '+num(loss)+' kW',C.a)},
 '09-251'(d,[A,b]){d.circle(75,75,16);d.text(75,80,'Σ');d.block(140,55,70,40,'A = '+num(A),C.c);d.block(140,140,70,36,'β = '+num(b),C.a);
  d.arrow(12,75,59,75);d.arrow(91,75,140,75);d.arrow(210,75,325,75,C.g);d.line(265,75,265,158);d.arrow(265,158,210,158);d.line(140,158,75,158);d.arrow(75,158,75,91);d.dot(265,75);
  d.text(20,66,'v_i',C.f,'start');d.text(315,64,'v_o',C.g);d.text(115,66,'e');d.text(64,104,'−');d.text(50,68,'+');
  d.text(170,205,'Closed-loop gain A/(1 + Aβ) = '+num(A/(1+A*b))+'  (ideal 1/β = '+num(1/b)+')')},
 '09-661'(d,[rs,rl]){const v=5*rl/(rs+rl)*2/2;d.text(82,18,'Direct connection',C.a);d.source(20,115,'v');d.line(20,101,20,60);d.resistor(20,60,140,60);d.resistor(140,60,140,170,C.a);d.line(140,170,20,170);d.line(20,170,20,129);
  d.text(80,46,'R_s');d.text(128,119,'R_L',C.a,'end');d.text(40,119,'5 V',C.f,'start');d.text(82,200,'v_L = '+num(v)+' V',C.a);
  d.text(260,18,'With ideal buffer',C.g);d.source(190,115,'v');d.line(190,101,190,60);d.resistor(190,60,248,60);d.path('M248 42L284 60L248 78Z',C.g);d.line(284,60,318,60);d.resistor(318,60,318,170,C.g);d.line(318,170,190,170);d.line(190,170,190,129);
  d.text(219,44,'R_s');d.text(306,119,'R_L',C.g,'end');d.text(262,200,'v_L = 5 V',C.g)},
 '09-748'(d,[a,b,c]){const vs=[a,b,c],ys=[45,100,155],names=['v_1','v_2','v_3'],rs=['R/2','R','2R'];vs.forEach((v,i)=>{d.dot(30,ys[i],C.c);d.resistor(30,ys[i],150,ys[i]);d.text(30,ys[i]-10,names[i]+' = '+num(v)+' V',C.c,'start');d.text(116,ys[i]-10,rs[i])});
  d.line(150,45,150,155);d.line(150,100,200,100);d.path('M200 76L250 112L200 148Z',C.g);d.line(175,100,200,100);d.text(208,104,'−');d.text(208,138,'+');d.line(200,135,180,135);d.line(180,135,180,190);d.line(170,190,190,190);
  d.line(250,112,310,112,C.g);d.line(175,100,175,28);d.resistor(175,28,280,28);d.line(280,28,280,112);d.text(228,16,'R_f = R');d.text(290,134,'v_o = '+num(-(2*a+b+.5*c))+' V',C.g);d.text(170,214,'v_o = −(2v_1 + v_2 + 0.5v_3)')},
 '09-938'(d,[cm,db]){const err=100*cm/10**(db/20);d.path('M130 45L225 90L130 135Z',C.c);d.line(60,65,130,65);d.line(60,115,130,115);d.line(225,90,300,90,C.g);d.text(140,69,'+');d.text(140,119,'−');d.text(160,94,'A_d = 100');
  d.text(12,56,'v_{cm} + 5 mV',C.f,'start');d.text(12,134,'v_{cm} − 5 mV',C.f,'start');d.text(318,80,'v_o',C.g);
  d.text(20,168,'Wanted 1 V',C.g,'start');d.rect(138,159,180,11,C.g,C.g,.7);d.text(20,192,'Common-mode error',C.a,'start');d.rect(138,183,Math.max(1,Math.min(180,180*err)),11,C.a,C.a,.8);
  d.text(170,214,'v_{cm} = '+num(cm)+' V, CMRR = '+num(db)+' dB, error = '+num(err*1000)+' mV')},
 '10-82'(d,[x,ref,pol]){const X=v=>170+v*28,Y=v=>105-v*13;d.arrow(20,105,325,105);d.arrow(170,192,170,18);d.text(318,126,'v_i (V)');d.text(182,22,'v_o (V)',C.f,'start');
  d.path('M'+X(-5)+' '+Y(-5*pol)+'H'+X(ref)+'V'+Y(5*pol)+'H'+X(5),C.c,2.6);d.dash(X(ref),25,X(ref),185,C.a);d.text(X(ref),199,'v_{ref} = '+num(ref),C.a);
  const out=x===ref?0:pol*(x-ref)>0?5:-5;d.circle(X(x),Y(out),5,C.g,C.g);d.text(14,214,'v_i = '+num(x)+' V gives v_o = '+(x===ref?'indeterminate at threshold':num(out)+' V'),C.g,'start');d.text(326,214,pol>0?'non-inverting':'inverting',C.f,'end')},
 '10-554'(d,[x,r,g],state){const h=5*g/(r+g),out=state.output??5,X=v=>170+v*28,Y=v=>105-v*13;d.arrow(20,105,325,105);d.arrow(170,192,170,18);d.text(318,126,'v_i (V)');d.text(182,22,'v_o (V)',C.f,'start');
  d.path('M'+X(-5)+' '+Y(5)+'H'+X(h)+'V'+Y(-5),C.c,2.4);d.path('M'+X(5)+' '+Y(-5)+'H'+X(-h)+'V'+Y(5),C.a,2.4);d.arrow(X(h),70,X(h),92,C.c);d.arrow(X(-h),140,X(-h),118,C.a);
  d.circle(X(x),Y(out),5,C.g,C.g);d.text(X(h)+6,190,'+'+num(h)+' V',C.c,'start');d.text(X(-h)-6,190,'−'+num(h)+' V',C.a,'end');d.text(170,214,'Inside the band the previous output is held: v_o = '+num(out)+' V',C.g)},
 '10-857'(d,[x,lo,hi]){const X=v=>25+v*58,inside=x>lo&&x<hi;d.rect(X(lo),75,X(hi)-X(lo),45,C.g,C.g,.18);d.arrow(20,120,330,120);for(let v=0;v<=5;v++){d.line(X(v),117,X(v),123);d.text(X(v),137,v+' V')}
  d.line(X(lo),65,X(lo),120,C.c);d.line(X(hi),65,X(hi),120,C.a);d.text(X(lo),56,'V_L = '+num(lo),C.c);d.text(X(hi),56,'V_U = '+num(hi),C.a);
  d.arrow(X(x),170,X(x),126,C.p,2.6);d.text(X(x),186,'v_i = '+num(x)+' V',C.p);d.text(170,214,inside?'Inside window':'Outside window',inside?C.g:C.a);d.text(170,24,'Window comparator')},
 '10-972'(d,[N,span,x]){const levels=2**N,code=Math.max(0,Math.min(levels-1,Math.floor(x/span*levels))),X=v=>45+v/span*265,Y=c=>175-c/levels*150;
  d.arrow(45,175,325,175);d.arrow(45,175,45,14);const shown=Math.min(levels,64);let p='M'+X(0)+' '+Y(0);for(let i=0;i<shown;i++){const a=i*levels/shown,b=(i+1)*levels/shown;p+='V'+Y(a)+'H'+X(b*span/levels)}d.path(p,C.c,1.8);
  const xv=Math.min(x,span);d.dash(X(xv),175,X(xv),Y(code),C.a);d.circle(X(xv),Y(code),4.5,C.g,C.g);d.text(52,18,'Code (0 to '+(levels-1)+')',C.f,'start');d.text(190,191,'Input, 0 to '+num(span)+' V');
  d.text(170,212,'Input '+num(x)+' V gives code '+code+(levels>64?' (staircase shown at 64 levels)':''),C.g)},
 '10-1116'(d,[x],state){const steps=state.steps??4,Y=v=>175-v/5*150;let code=0;d.arrow(40,175,330,175);d.arrow(40,175,40,14);for(let v=0;v<=5;v++)d.text(30,Y(v)+4,v);
  for(let i=0;i<4;i++){const bit=3-i,trial=code+2**bit,volts=5*trial/16,ok=volts<=x,cx=65+i*68;if(ok)code=trial;if(i<steps){d.rect(cx,Y(volts),34,175-Y(volts),ok?C.g:C.p,ok?C.g:C.p,.45);d.text(cx+17,192,(ok?'keep b':'reject b')+bit,ok?C.g:C.p)}else d.text(cx+17,192,'b'+bit)}
  d.line(40,Y(x),330,Y(x),C.a,1.4,{'stroke-dasharray':'6 4'});d.text(336,16,'Dashed line: input '+num(x)+' V',C.a,'end');d.text(170,214,'Trials completed: '+steps+' of 4')},
 '10-1186'(d,bits){const w=[8,4,2,1];let code=0;bits.forEach((b,i)=>{const x=22+i*48,on=b>=.5;if(on)code+=w[i];d.rect(x,165-w[i]*15,30,w[i]*15,C.c,C.c,on?.8:.08);d.text(x+15,183,'b'+(3-i)+' = '+(on?1:0),on?C.c:C.f)});
  d.rect(262,165-code*8,36,code*8,C.g,C.g,.6);d.line(252,165,308,165);d.line(252,45,308,45,C.f,1,{'stroke-dasharray':'3 4'});d.text(280,36,'15');d.text(280,183,'code '+code,C.g);d.text(108,26,'Binary bit weights 8, 4, 2, 1');d.text(170,212,'Output = 5 × '+code+' / 16 = '+num(5*code/16)+' V',C.g)},
 '10-1442'(d,[a,b,bias]){const net=a+b+bias,y=net>=0?1:0;d.circle(40,60,15,C.c);d.circle(40,140,15,C.a);d.text(40,64,num(a),C.c);d.text(40,144,num(b),C.a);d.text(40,34,'x_1',C.c);d.text(40,172,'x_2',C.a);
  d.circle(140,100,22);d.text(140,105,'Σ');d.arrow(55,66,119,94,C.c);d.arrow(55,134,119,108,C.a);d.arrow(140,35,140,78,C.p);d.text(140,26,'bias '+num(bias),C.p);d.block(200,78,56,44,'step',C.g);d.arrow(162,100,200,100);d.arrow(256,100,305,100,C.g);
  d.path('M208 114H228V88H248',C.g,1.2);d.circle(320,100,14,C.g,y?C.g:'none');d.text(320,132,'y = '+y,C.g);d.text(90,70,'w = 1');d.text(90,138,'w = 1');d.text(170,205,'Weighted sum '+num(net)+(net>=0?' ≥ 0: fires':' < 0: silent'))},
 '11-130'(d,[ref,m]){const X=v=>25+v*29;d.arrow(20,115,335,115);for(let v=0;v<=10;v+=2){d.line(X(v),111,X(v),119);d.text(X(v),134,v+' V')}
  d.arrow(X(ref),55,X(ref),108,C.c,2.6);d.arrow(X(m),180,X(m),140,C.a,2.6);d.line(X(ref),90,X(m),90,C.p,4);
  d.text(Math.max(70,Math.min(270,X(ref))),45,'Reference '+num(ref)+' V',C.c);d.text(Math.max(70,Math.min(270,X(m))),197,'Measured '+num(m)+' V',C.a);d.text(170,20,'Signed error = '+num(m-ref)+' V  ('+num(Math.abs(m-ref)/ref*100)+'% of reference)',C.p)},
 '11-908'(d,[a,b,c,x]){const T=[170,25],L=[75,105],R=[265,105],Bm=[170,185];d.resistor(...T,...L);d.resistor(...L,...Bm);d.resistor(...T,...R);d.resistor(...R,...Bm,C.a);
  d.circle(170,105,15,C.g);d.text(170,110,'V',C.g);d.line(75,105,155,105,C.g);d.line(185,105,265,105,C.g);for(const p of [T,L,R,Bm])d.dot(...p);
  d.text(100,52,'R_1 = '+num(a),C.f,'end');d.text(100,168,'R_2 = '+num(b),C.f,'end');d.text(242,52,'R_3 = '+num(c),C.f,'start');d.text(242,168,'R_x = '+num(x),C.a,'start');d.text(170,14,'+5 V');d.text(170,201,'0 V');
  const v=5*(b/(a+b)-x/(c+x));d.text(170,218,'Detector '+num(v)+' V'+(Math.abs(v)<1e-9?' (balanced)':''),C.g)},
 '11-1036'(d,[e,g]){const stretch=e/1000*24,w=200+stretch,y=55;d.line(40,30,40,120,C.f,5);d.rect(43,y,w,36,C.c,C.c,.12);const x=80;let p='M'+x+' '+(y+10);const n=6,len=(90+stretch*.45);for(let i=0;i<n;i++){const xx=x+i*len/(n-1);p+='L'+xx+' '+(y+(i%2?26:10))}d.path(p,C.a,2);
  if(Math.abs(e)>0){const s=Math.sign(e);d.arrow(43+w+(s>0?4:34),y+18,43+w+(s>0?34:4),y+18,C.g,2.6)}
  d.text(170,40,e>0?'Tension: the gauge lengthens':e<0?'Compression: the gauge shortens':'Unstrained',C.g);d.text(125,108,'bonded strain gauge',C.a);
  d.text(170,155,'ΔR/R = G_F ε = '+num(g*e*1e-6));d.text(170,182,'Quarter-bridge output ≈ '+num(5*g*e*1e-6/4*1000)+' mV',C.g);d.text(170,208,'Length change exaggerated for visibility')}
};

export const diagramIds=Object.keys(figures);
export function diagramFor(id){
 const draw=figures[id.replace(/^ell1000-tool-/,'')];
 return draw&&((svg,values,state)=>{svg.replaceChildren();draw(pen(svg),values,state)});
}
