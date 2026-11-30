// Interior Jami' Al-Qibli — modul terpisah (disiapkan untuk jadi fitur berbayar).
// Rujukan bentuk: aula 7 lorong, lorong tengah bertiang marmer putih dengan plafon berlukis biru-emas,
// lorong samping berpilar batu & plafon kayu, kubah bermozaik emas di depan mihrab, mihrab marmer bertiang,
// mimbar kayu berukir di sebelah kanan (barat) mihrab, karpet merah bersaf, lampu gantung kuningan.
export function build(c){
  const {THREE,add,box,cyl,arcade,place,MAT,colMats,canvasTex,colliders,QIB,scene,world,dm,domeGeo}=c;
  const {x0,x1,z0,z1,t,cx,dx,dz,naveW,nzEnd}=QIB;
  const xi0=x0+t,xi1=x1-t,zi0=z0+t,zi1=z1-t,nx0=cx-naveW/2,nx1=cx+naveW/2;
  const R=(()=>{let s=21;return()=>(s=(s*16807)%2147483647)/2147483647;})();
  // ---------- tekstur (digambar sendiri) ----------
  const carpetT=canvasTex(256,320,(g,w,h)=>{g.fillStyle='#a8182a';g.fillRect(0,0,w,h);
    g.strokeStyle='#e8d9b5';g.lineWidth=14;g.beginPath();g.moveTo(w*0.12,0);g.lineTo(w*0.12,h*0.5);g.quadraticCurveTo(w*0.12,h*0.92,w*0.5,h*0.97);g.quadraticCurveTo(w*0.88,h*0.92,w*0.88,h*0.5);g.lineTo(w*0.88,0);g.stroke();
    g.strokeStyle='#c9a35b';g.lineWidth=3;g.stroke();g.fillStyle='#e8d9b5';g.fillRect(0,0,w,10);
    for(let i=0;i<9;i++){g.fillStyle='#d9c08a';g.beginPath();g.arc(w*0.5,h*(0.15+i*0.05),3,0,7);g.fill();}
    for(let i=0;i<2500;i++){g.fillStyle=`rgba(0,0,0,${R()*0.06})`;g.fillRect(R()*w,R()*h,2,2);}});
  carpetT.repeat.set(1/1.05,1/1.25);
  const naveCeilT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#173a4a';g.fillRect(0,0,w,h);
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){const cx2=(x+0.5)*w/4,cy=(y+0.5)*h/4;g.strokeStyle='#d6b25a';g.lineWidth=5;g.strokeRect(cx2-w/9,cy-h/9,w*2/9,h*2/9);
      g.fillStyle='#2a6b78';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;g.lineTo(cx2+Math.cos(a)*w/11,cy+Math.sin(a)*h/11);}g.fill();
      g.fillStyle='#e6c56a';g.beginPath();g.arc(cx2,cy,w/30,0,7);g.fill();for(let k=0;k<8;k++){const a=k*Math.PI/4;g.beginPath();g.ellipse(cx2+Math.cos(a)*w/18,cy+Math.sin(a)*h/18,6,3,a,0,7);g.fill();}}
    g.strokeStyle='#0d2530';g.lineWidth=8;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*w/4,0);g.lineTo(i*w/4,h);g.stroke();}});
  naveCeilT.repeat.set(1/6.5,1/6.5);
  const woodT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#6b4528';g.fillRect(0,0,w,h);for(let i=0;i<600;i++){g.fillStyle=`rgba(${R()<.5?40:120},${R()<.5?25:70},10,.15)`;g.fillRect(0,R()*h,w,1+R()*2);}
    g.fillStyle='#4a2e18';for(let i=0;i<4;i++)g.fillRect(0,i*h/4,w,h/14);});woodT.repeat.set(1/3,1/3);
  const clereT=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#ece5d6';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){const l=215+R()*30|0;g.fillStyle=`rgb(${l},${l-6},${l-18})`;g.fillRect(R()*w,R()*h,5,3);}
    for(let i=0;i<4;i++){const x=(i+0.5)*w/4;g.fillStyle='#cfc4ae';g.fillRect(x-28,h*0.35,56,h*0.4);g.beginPath();g.arc(x,h*0.35,28,Math.PI,0);g.fill();
      g.fillStyle='#b7ab92';g.fillRect(x-20,h*0.42,40,h*0.33);g.beginPath();g.arc(x,h*0.42,20,Math.PI,0);g.fill();
      for(let k=0;k<14;k++){g.fillStyle=['#2b67c9','#e0443a','#f0c43a','#33a36d'][k%4];g.fillRect(x-14+(k%4)*7,h*0.06+Math.floor(k/4)*7,6,6);}}
    g.fillStyle='#2a6b78';g.beginPath();g.arc(w*0.5,h*0.88,12,0,7);g.fill();g.strokeStyle='#bfa25a';g.lineWidth=3;g.strokeRect(2,h*0.95,w-4,h*0.04);});
  clereT.repeat.set(1/5.36,1);
  const mosaicT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b38a3c';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const l=150+R()*80|0;g.fillStyle=`rgb(${l+30},${l},${l*0.42|0})`;g.fillRect(R()*w,R()*h,3,3);}
    g.lineCap='round';for(let k=0;k<3;k++){const x=w*(k+0.5)/3;g.strokeStyle='#1f6a45';g.lineWidth=9;g.beginPath();g.moveTo(x,h);g.bezierCurveTo(x-50,h*0.6,x+50,h*0.4,x,h*0.1);g.stroke();
      for(let j=0;j<4;j++){g.fillStyle='#2f8a5c';g.beginPath();g.ellipse(x+(j%2?24:-24),h*(0.8-j*0.18),20,9,j%2?0.6:-0.6,0,7);g.fill();g.fillStyle='#f3ead0';g.beginPath();g.arc(x,h*(0.75-j*0.18),6,0,7);g.fill();}}
    g.strokeStyle='#7a2a22';g.lineWidth=7;g.strokeRect(3,3,w-6,h-6);});
  mosaicT.repeat.set(1/4,1/4);
  const greenCeilT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1d7a6a';g.fillRect(0,0,w,h);g.strokeStyle='#e2c068';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);
    for(const[x,y,r] of [[w/2,h/2,90],[w*0.2,h*0.25,40],[w*0.8,h*0.25,40],[w*0.2,h*0.75,40],[w*0.8,h*0.75,40]]){g.fillStyle='#e2c068';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#1d7a6a';g.beginPath();g.arc(x,y,r*0.7,0,7);g.fill();
      g.strokeStyle='#e2c068';g.lineWidth=3;for(let k=0;k<12;k++){const a=k*Math.PI/6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*0.65,y+Math.sin(a)*r*0.65);g.stroke();}}});
  const carveT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#5a3a20';g.fillRect(0,0,w,h);g.strokeStyle='#2e1c0e';g.lineWidth=4;
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){const cx2=(x+0.5)*w/3,cy=(y+0.5)*h/3,r=w/7;g.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,rr=k%2?r*0.55:r;g.lineTo(cx2+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.stroke();
      g.fillStyle='#7a5432';g.fill();}});carveT.repeat.set(1/0.9,1/0.9);
  const glassT=canvasTex(128,256,(g,w,h)=>{g.fillStyle='#1a1410';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle=['#e0443a','#2b67c9','#f0c43a','#33a36d','#f6efe0','#b04bd0'][i%6];g.beginPath();g.arc(8+R()*(w-16),12+R()*(h-24),5+R()*7,0,7);g.fill();}
    g.strokeStyle='#e8dcc0';g.lineWidth=5;g.strokeRect(3,3,w-6,h-6);});
  const M=(o)=>new THREE.MeshStandardMaterial({roughness:0.8,envMapIntensity:0.5,...o});
  const whiteStone=M({map:c.T('wallP_c'),color:0xf6f1e6,roughness:0.7});whiteStone.map=whiteStone.map.clone();whiteStone.map.repeat.set(1/3,1/3);
  const whiteMarble=MAT.marble,glassM=M({map:glassT,emissive:0xffffff,emissiveMap:glassT,emissiveIntensity:1.5});
  const ablaqW=MAT.ablaqW||MAT.marble,ablaqR=MAT.ablaqR||MAT.marble;
  // ---------- karpet ----------
  {const g=new THREE.PlaneGeometry(xi1-xi0,zi1-zi0);g.rotateX(-Math.PI/2);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i),-p.getZ(i));
   const m=add(new THREE.Mesh(g,M({map:carpetT,roughness:1})),false,true);m.position.set((xi0+xi1)/2,0.03,(zi0+zi1)/2);}
  // ---------- lorong tengah: tiang marmer, lengkung, balok pengikat ----------
  const nl=nzEnd-zi0,zc=(zi0+nzEnd)/2,n=11,bay=(nl-0.9)/n;
  for(const xr of [nx0+0.35,nx1-0.35]){const g=arcade(nl,12,n,0.7,whiteStone,{spring:7.0,pier:0.9,pointed:false,colMat:whiteMarble});place(g,xr,0,zc,Math.PI/2);
    for(let i=0;i<=n;i++){const z=zi0+0.45+bay*i;colliders.push({type:'c',x:xr,z,r:0.55,y0:0,y1:14});
      if(xr<cx)box(naveW-0.7,0.32,0.3,MAT.wood||M({color:0x3c2a1a}),cx,7.0,z);}}
  // dinding clerestory bagian dalam
  for(const[xr,ry] of [[nx0+0.71,Math.PI/2],[nx1-0.71,-Math.PI/2]]){const g=new THREE.PlaneGeometry(nl,4.0);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*(nl));
    const m=add(new THREE.Mesh(g,M({map:clereT,emissive:0x332b1a,emissiveIntensity:0.15})),false,false);m.position.set(xr,14,zc);m.rotation.y=ry;}
  // plafon lorong tengah berlukis
  {const g=new THREE.PlaneGeometry(naveW-1.4,nl);g.rotateX(Math.PI/2);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i),p.getZ(i));
   const m=add(new THREE.Mesh(g,M({map:naveCeilT,roughness:0.6,metalness:0.15,side:THREE.DoubleSide})),false,false);m.position.set(cx,15.95,zc);}
  // ---------- lorong samping: pilar batu persegi & lengkung ----------
  for(const xr of [nx0-7,nx0-14,nx1+7,nx1+14]){const g=arcade(zi1-zi0,12,15,1.0,whiteStone,{spring:6.6,pier:1.2,pointed:true,cols:false});place(g,xr,0,(zi0+zi1)/2,Math.PI/2);
    const b2=(zi1-zi0-1.2)/15;for(let i=0;i<=15;i++)colliders.push({type:'b',x0:xr-0.65,x1:xr+0.65,z0:zi0+b2*i-0.05,z1:zi0+b2*i+1.25,y0:0,y1:14});}
  // plafon kayu lorong samping (dengan lubang lorong tengah & kubah)
  {const g=new THREE.ShapeGeometry(QIB.roofShape(),40);g.rotateX(Math.PI/2);const uv=g.attributes.uv;
   const m=add(new THREE.Mesh(g,M({map:woodT,side:THREE.DoubleSide,roughness:0.9})),false,false);m.position.y=11.95;m.scale.z=-1;}
  // ---------- kubah: empat lengkung belang (ablaq), pendentif bermozaik, drum berjendela, kubah dalam ----------
  const S=8.6;
  for(const[ax,az,ry] of [[dx,dz-S,0],[dx,dz+S-0.6,0],[dx-S,dz,Math.PI/2],[dx+S,dz,Math.PI/2]]){
    const g=arcade(2*S,12,1,1.2,ablaqW,{spring:6.2,pier:1.4,pointed:false,cols:false});place(g,ax,0,az,ry);
    for(let k=0;k<7;k++)box(2*S,0.4,1.25,k%2?ablaqR:ablaqW,ax,9.4+k*0.4,az,ry);}
  for(const[sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]])colliders.push({type:'c',x:dx+sx*(S-0.7),z:dz+sz*(S-0.7),r:1.0,y0:0,y1:14});
  {const sh=new THREE.Shape();sh.moveTo(-S,-S);sh.lineTo(S,-S);sh.lineTo(S,S);sh.lineTo(-S,S);sh.closePath();const h=new THREE.Path();h.absarc(0,0,8.15,0,Math.PI*2,true);sh.holes.push(h);
   const g=new THREE.ShapeGeometry(sh,48);g.rotateX(Math.PI/2);const m=add(new THREE.Mesh(g,M({map:mosaicT,metalness:0.4,roughness:0.35,side:THREE.DoubleSide})),false,false);m.position.set(dx,11.97,dz);}
  {const dt=mosaicT.clone();dt.repeat.set(12,2);const d=add(new THREE.Mesh(new THREE.CylinderGeometry(8.15,8.15,8.5,48,1,true),M({map:dt,metalness:0.4,roughness:0.35,side:THREE.BackSide})),false,false);d.position.set(dx,16.25,dz);
   for(let i=0;i<16;i++){const a=(i+0.5)*Math.PI/8;const w=add(new THREE.Mesh(new THREE.PlaneGeometry(0.85,1.9),glassM),false,false);w.position.set(dx+Math.sin(a)*8.1,18,dz+Math.cos(a)*8.1);w.rotation.y=a+Math.PI;}
   const dIn=add(new THREE.Mesh(domeGeo(8.15,8.0,0.12,48),M({map:greenCeilT,metalness:0.3,roughness:0.4,side:THREE.BackSide})),false,false);dIn.position.set(dx,20.5,dz);}
  // ---------- mihrab Shalahuddin (lebih rinci) ----------
  const stripeT=canvasTex(256,256,(g,w,h)=>{const cols=['#f1ede4','#3b3f3c','#f1ede4','#a7342e','#f1ede4','#5f6c63'];for(let i=0;i<24;i++){g.fillStyle=cols[i%cols.length];g.fillRect(i*w/24,0,w/24+1,h);}
    for(let i=0;i<500;i++){g.fillStyle=`rgba(255,255,255,${R()*0.15})`;g.fillRect(R()*w,R()*h,1,6);}});
  const shellT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#b88d3d';g.fillRect(0,0,w,h);for(let i=0;i<6000;i++){const l=150+R()*90|0;g.fillStyle=`rgb(${l+30},${l},${l*0.4|0})`;g.fillRect(R()*w,R()*h,2,2);}
    g.strokeStyle='#1f6a45';g.lineWidth=5;for(let k=0;k<=12;k++){g.beginPath();g.moveTo(k*w/12,0);g.lineTo(w/2,h);g.stroke();}
    g.fillStyle='#e9dfc2';for(let k=0;k<12;k++){g.beginPath();g.arc((k+0.5)*w/12,h*0.12,6,0,7);g.fill();}});
  const panelT=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#d9d6cf';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.strokeStyle=`rgba(90,95,100,${0.15+R()*0.25})`;g.lineWidth=1+R()*2;g.beginPath();let x=R()*w,y=0;g.moveTo(x,y);while(y<h){x+=(R()-.5)*30;y+=20+R()*30;g.lineTo(x,y);}g.stroke();}
    g.strokeStyle='#2f5d4a';g.lineWidth=14;g.strokeRect(7,7,w-14,h-14);g.strokeStyle='#c9a35b';g.lineWidth=3;g.strokeRect(18,18,w-36,h-36);});
  const bandT=canvasTex(1024,128,(g,w,h)=>{g.fillStyle='#1d5e46';g.fillRect(0,0,w,h);g.fillStyle='#e2c068';for(let i=0;i<16;i++){const x=(i+0.5)*w/16;g.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,r=k%2?18:38;g.lineTo(x+Math.cos(a)*r,h/2+Math.sin(a)*r);}g.fill();
    g.fillStyle='#1d5e46';g.beginPath();g.arc(x,h/2,10,0,7);g.fill();g.fillStyle='#e2c068';}g.fillRect(0,4,w,6);g.fillRect(0,h-10,w,6);});
  {const zf=zi1-0.02,mx=dx,W2=1.7,H2=3.0,dep=1.05,front=zf-dep;
   const greenM=M({color:0x2c5a48,roughness:0.3,metalness:0.1}),redM=M({color:0x8a2a22,roughness:0.3}),goldM=M({color:0xd8b25a,metalness:0.85,roughness:0.3}),blackM=M({color:0x242826,roughness:0.3}),whiteM=M({color:0xf2efe8,roughness:0.3});
   // bingkai luar marmer hijau & panel samping
   for(const s of[-1,1]){box(1.25,H2+2.2,dep,M({map:panelT}),mx+s*(W2/2+0.62),0,zf-dep/2);box(0.12,H2+2.2,dep+0.04,greenM,mx+s*(W2/2+1.27),0,zf-dep/2);}
   box(W2+2.6,0.6,dep+0.02,greenM,mx,H2+2.2,zf-dep/2);box(W2+2.6,0.5,dep,M({map:bandT}),mx,H2+1.7,zf-dep/2-0.01);
   // ceruk bergaris & tudung kerang emas
   const niche=add(new THREE.Mesh(new THREE.CylinderGeometry(W2/2,W2/2,H2,32,1,true,-Math.PI/2,Math.PI),M({map:stripeT,roughness:0.25,side:THREE.BackSide})),false,false);niche.position.set(mx,H2/2,front+0.0);
   const hood=add(new THREE.Mesh(new THREE.SphereGeometry(W2/2,32,16,0,Math.PI,0,Math.PI/2),M({map:shellT,metalness:0.5,roughness:0.3,side:THREE.BackSide})),false,false);hood.position.set(mx,H2,front);
   {const back=add(new THREE.Mesh(new THREE.PlaneGeometry(W2+0.05,H2+W2/2),M({color:0x222})),false,false);back.position.set(mx,(H2+W2/2)/2,front+W2/2+0.01);back.rotation.y=Math.PI;}
   // spandrel bermozaik di atas lengkung
   {const sp=add(new THREE.Mesh(new THREE.PlaneGeometry(W2+0.3,1.1),M({map:mosaicT,metalness:0.4,roughness:0.35})),false,false);sp.position.set(mx,H2+0.85+0.02,front-0.02);sp.rotation.y=Math.PI;}
   // lengkung voussoir hitam-putih
   for(let k=0;k<=12;k++){const a=Math.PI-k/12*Math.PI;const m=box(0.32,0.34,0.25,k%2?blackM:whiteM,mx+Math.cos(a)*(W2/2+0.17),H2-0.17+Math.sin(a)*(W2/2+0.17),front-0.05);m.rotation.z=a-Math.PI/2;}
   // dua pasang tiang kecil marmer merah & hijau berkepala emas
   for(const s of[-1,1])for(const[k,cm] of [[0,redM],[1,greenM]]){const x=mx+s*(W2/2+0.12+k*0.26);cyl(0.09,0.1,H2-0.5,cm,x,0.25,front-0.14-k*0.04,14);box(0.3,0.25,0.3,goldM,x,0,front-0.14-k*0.04);box(0.3,0.28,0.3,goldM,x,H2-0.26,front-0.14-k*0.04);}
   box(W2+0.2,0.25,0.15,whiteM,mx,0,front-0.05);
   // panel mozaik besar di dinding & pita, jendela kaca
   const pan=add(new THREE.Mesh(new THREE.PlaneGeometry(8.4,4.4),M({map:mosaicT.clone(),metalness:0.35,roughness:0.4})),false,false);pan.position.set(mx,8.0,zf-0.01);pan.rotation.y=Math.PI;pan.material.map.repeat.set(2,1.1);
   {const bd=add(new THREE.Mesh(new THREE.PlaneGeometry(8.4,0.55),M({map:bandT})),false,false);bd.position.set(mx,5.75,zf-0.015);bd.rotation.y=Math.PI;}
   for(const s of[-1,0,1]){const w=add(new THREE.Mesh(new THREE.PlaneGeometry(s?0.9:1.7,2.0),glassM),false,false);w.position.set(mx+s*2.4,10.9,zf-0.03);w.rotation.y=Math.PI;}
   for(const s of[-1,1]){const w=add(new THREE.Mesh(new THREE.PlaneGeometry(0.8,1.8),glassM),false,false);w.position.set(mx+s*3.4,7.9,zf-0.03);w.rotation.y=Math.PI;}
   colliders.push({type:'b',x0:mx-2.4,x1:mx+2.4,z0:zf-1.6,z1:zf+0.2,y0:0,y1:6});}
  // ---------- mimbar Shalahuddin (replika): panel girih, pagar kisi, gerbang & kanopi ----------
  const girihT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4a2e17';g.fillRect(0,0,w,h);const N=4,c2=w/N;
    for(let y=0;y<=N;y++)for(let x=0;x<=N;x++){const cx2=x*c2,cy=y*c2;
      g.fillStyle='#7b5230';g.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8+Math.PI/16,r=k%2?c2*0.22:c2*0.42;g.lineTo(cx2+Math.cos(a)*r,cy+Math.sin(a)*r);}g.closePath();g.fill();
      g.strokeStyle='#e7cf9a';g.lineWidth=4;g.stroke();g.fillStyle='#5a381c';g.beginPath();g.arc(cx2,cy,c2*0.12,0,7);g.fill();g.strokeStyle='#e7cf9a';g.lineWidth=2;g.stroke();
      const mx2=cx2+c2/2,my=cy+c2/2;g.fillStyle='#7b5230';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?c2*0.1:c2*0.2;g.lineTo(mx2+Math.cos(a)*r,my+Math.sin(a)*r);}g.closePath();g.fill();g.strokeStyle='#e7cf9a';g.lineWidth=3;g.stroke();}
    for(let i=0;i<4000;i++){g.fillStyle=`rgba(0,0,0,${R()*0.12})`;g.fillRect(R()*w,R()*h,1,4);}});girihT.repeat.set(1/1.4,1/1.4);
  const latticeT=canvasTex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#5a381c';g.lineWidth=9;for(let i=-8;i<16;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+w,h);g.stroke();g.beginPath();g.moveTo(i*32+w,0);g.lineTo(i*32,h);g.stroke();}
    g.strokeStyle='#3a2410';g.lineWidth=14;g.strokeRect(0,0,w,h);});latticeT.repeat.set(1/0.9,1/0.9);
  {const mx=dx-3.4,zt=zi1-0.7,L=5.6,H=4.1,Wd=1.15;const wood=M({map:girihT,roughness:0.6}),dark=M({color:0x3a2414,roughness:0.55}),lat=M({map:latticeT,transparent:true,alphaTest:0.4,side:THREE.DoubleSide,roughness:0.6}),brass=M({color:0xb8913a,metalness:0.8,roughness:0.35});
   // sisi segitiga berpanel girih + bingkai
   for(const s of[-1,1]){const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(L,0);sh.lineTo(L,H);sh.lineTo(1.1,1.0);sh.lineTo(0,1.0);sh.closePath();
     const g=new THREE.ExtrudeGeometry(sh,{depth:0.1,bevelEnabled:false});const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i),uv.getY(i));
     const m=add(new THREE.Mesh(g,wood));m.rotation.y=-Math.PI/2;m.position.set(mx+s*Wd/2+(s<0?0.1:0),0,zt-L);
     const fr=add(new THREE.Mesh(new THREE.BoxGeometry(0.08,0.12,Math.hypot(L-1.1,H-1.0)+0.2),dark));fr.position.set(mx+s*(Wd/2+0.05),(H+1.0)/2+0.06,zt-(L+1.1)/2+0.0);fr.rotation.x=Math.atan2(H-1.0,L-1.1);
     box(0.1,0.12,L,dark,mx+s*(Wd/2+0.05),0,zt-L/2);}
   // anak tangga
   for(let i=0;i<12;i++){const z=zt-L+1.1+i*(L-1.1)/12;box(Wd-0.1,1.0+(H-1.0)*(i+1)/12,(L-1.1)/12,dark,mx,0,z+(L-1.1)/24);}
   // pagar kisi di kedua sisi tangga (miring)
   for(const s of[-1,1]){const len=Math.hypot(L-1.1,H-1.0);const p=add(new THREE.Mesh(new THREE.PlaneGeometry(len,0.9),lat),false,false);p.rotation.y=Math.PI/2;p.rotation.x=0;
     p.position.set(mx+s*(Wd/2+0.04),(H+1.0)/2+0.5,zt-(L+1.1)/2);p.rotateZ(-Math.atan2(H-1.0,L-1.1)*s*-1*(s<0?-1:1));
     const rail=add(new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,len+0.3,8),dark));rail.position.set(mx+s*(Wd/2+0.04),(H+1.0)/2+0.98,zt-(L+1.1)/2);rail.rotation.x=Math.PI/2-Math.atan2(H-1.0,L-1.1);}
   // kanopi atas: 4 tiang, lengkung kecil, kubah bawang + kemuncak
   const ky=H,kz=zt-0.55;for(const[ox,oz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){cyl(0.06,0.07,2.3,dark,mx+ox*0.52,ky,kz+oz*0.5,8);}
   for(const s of[-1,1]){const ar=add(new THREE.Mesh(new THREE.TorusGeometry(0.5,0.05,6,16,Math.PI),dark));ar.position.set(mx,ky+1.85,kz+s*0.5);
     const ar2=ar.clone();ar2.rotation.y=Math.PI/2;ar2.position.set(mx+s*0.52,ky+1.85,kz);world.add(ar2);}
   box(1.3,0.3,1.3,wood,mx,ky+2.3,kz);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;box(0.12,0.22,0.06,dark,mx+Math.cos(a)*0.62,ky+2.6,kz+Math.sin(a)*0.62,-a);}
   {const g=new THREE.LatheGeometry([...Array(14)].map((_,i)=>{const t2=i/13;return new THREE.Vector2(Math.sin(Math.min(1,t2*1.25)*Math.PI*0.85)*0.62*(1-t2*0.3)+0.001,t2*1.5);}),20);const d=add(new THREE.Mesh(g,brass));d.position.set(mx,ky+2.6,kz);}
   cyl(0.03,0.03,0.7,MAT.gold,mx,ky+4.05,kz,6);{const cr=add(new THREE.Mesh(new THREE.TorusGeometry(0.1,0.025,6,16,Math.PI*1.6),MAT.gold));cr.position.set(mx,ky+4.85,kz);}
   // gerbang depan: lengkung runcing + mahkota gerigi + daun pintu girih
   const gz=zt-L-0.08;for(const s of[-1,1])box(0.22,3.2,0.3,dark,mx+s*0.66,0,gz);box(1.55,0.45,0.32,wood,mx,2.6,gz);
   for(let i=0;i<7;i++)box(0.16,0.3,0.3,dark,mx-0.66+i*0.22,3.05,gz);
   {const sh=new THREE.Shape();sh.moveTo(-0.55,0);sh.lineTo(-0.55,1.9);sh.quadraticCurveTo(-0.5,2.45,0,2.6);sh.quadraticCurveTo(0.5,2.45,0.55,1.9);sh.lineTo(0.55,0);sh.lineTo(0.7,0);sh.lineTo(0.7,2.6);sh.lineTo(-0.7,2.6);sh.lineTo(-0.7,0);sh.closePath();
    const g=new THREE.ExtrudeGeometry(sh,{depth:0.2,bevelEnabled:false});const m=add(new THREE.Mesh(g,wood));m.position.set(mx,0,gz-0.1);}
   for(const s of[-1,1]){const dl=box(0.52,1.85,0.05,wood,mx+s*0.3,0.05,gz-0.6);dl.rotation.y=s*0.9;}
   colliders.push({type:'b',x0:mx-0.85,x1:mx+0.85,z0:zt-L-0.5,z1:zt+0.2,y0:0,y1:8});}
  // ---------- isi kecil: lemari mushaf, rehal, jam, papan waktu shalat, kipas, kursi ----------
  const booksT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#3a2414';g.fillRect(0,0,w,h);for(let r=0;r<4;r++){let x=6;const y=r*h/4+8;while(x<w-10){const bw=7+R()*6;g.fillStyle=['#1d6a45','#7a1f22','#16355f','#b8913a','#5a2a6a','#f0e6cf'][R()*6|0];g.fillRect(x,y,bw,h/4-16);g.fillStyle='rgba(230,200,120,.8)';g.fillRect(x+1,y+10,bw-2,2);x+=bw+1;}
    g.fillStyle='#2a180c';g.fillRect(0,(r+1)*h/4-8,w,8);}g.fillStyle='rgba(200,220,255,0.12)';g.fillRect(0,0,w,h);g.strokeStyle='#2a180c';g.lineWidth=10;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();});
  const cabFront=M({map:booksT,roughness:0.4}),cabWood=M({color:0x4a2d17,roughness:0.6});
  function cabinet(x,z,ry,w=1.4,h=2.1){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.45),cabWood);b.position.y=h/2;g.add(b);
    const f=new THREE.Mesh(new THREE.PlaneGeometry(w-0.08,h-0.25),cabFront);f.position.set(0,h/2-0.05,0.231);g.add(f);
    const top=new THREE.Mesh(new THREE.BoxGeometry(w+0.12,0.12,0.55),cabWood);top.position.y=h+0.06;g.add(top);
    g.position.set(x,0,z);g.rotation.y=ry;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});world.add(g);
    colliders.push({type:'c',x,z,r:Math.max(w,0.5)*0.6,y0:0,y1:3});}
  for(let z=zi0+6;z<zi1-24;z+=9){cabinet(xi0+0.25,z,Math.PI/2);cabinet(xi1-0.25,z+4,-Math.PI/2);}
  for(const z of [zi0+3,zi0+3]){} 
  cabinet(cx-4,zi0+0.25,0,2.0);cabinet(cx+4,zi0+0.25,0,2.0);cabinet(dx-6.5,zi1-0.3,Math.PI,1.6);cabinet(dx+6.5,zi1-0.3,Math.PI,1.6);
  // rehal (penyangga mushaf) berkelompok
  {const g1=new THREE.BoxGeometry(0.42,0.04,0.32);g1.rotateX(0.55);g1.translate(0,0.36,0.08);const g2=g1.clone();g2.rotateY(Math.PI);
   const base=new THREE.BoxGeometry(0.06,0.36,0.3);base.translate(0,0.18,0);const book=new THREE.BoxGeometry(0.34,0.05,0.26);book.rotateX(-0.25);book.translate(0,0.45,0.02);
   const pts=[];for(let i=0;i<60;i++){let x,z;for(let k=0;k<20;k++){x=xi0+2+R()*(xi1-xi0-4);z=zi0+3+R()*(zi1-zi0-26);if(!colliders.some(cc=>cc.type==='c'?(x-cc.x)**2+(z-cc.z)**2<(cc.r+0.6)**2:(x>cc.x0-0.6&&x<cc.x1+0.6&&z>cc.z0-0.6&&z<cc.z1+0.6)))break;}pts.push([x,z,R()*0.6-0.3]);}
   const mk=(geo,mat)=>{const im=new THREE.InstancedMesh(geo,mat,pts.length);pts.forEach((p,i)=>{dm.position.set(p[0],0,p[1]);dm.rotation.set(0,Math.PI+p[2],0);dm.scale.setScalar(1);dm.updateMatrix();im.setMatrixAt(i,dm.matrix);});im.castShadow=true;world.add(im);};
   mk(g1,cabWood);mk(g2,cabWood);mk(base,cabWood);mk(book,M({color:0x1d5a3e,roughness:0.5}));}
  // jam dinding bundar di pilar-pilar & jam berdiri dekat mihrab
  const clockT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#f7f3e8';g.beginPath();g.arc(w/2,h/2,w/2-4,0,7);g.fill();g.strokeStyle='#5a4320';g.lineWidth=10;g.stroke();
    g.fillStyle='#222';for(let k=0;k<12;k++){const a=k*Math.PI/6;g.fillRect(w/2+Math.cos(a)*96-4,h/2+Math.sin(a)*96-4,8,8);}
    g.strokeStyle='#222';g.lineWidth=7;g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w/2+40,h/2-50);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w/2-10,h/2-90);g.stroke();});
  const clockM=M({map:clockT,roughness:0.4});
  for(const[x,z,ry] of [[nx0-7+0.62,-30,Math.PI/2],[nx1+7-0.62,-30,-Math.PI/2],[nx0-7+0.62,-62,Math.PI/2],[nx1+7-0.62,-62,-Math.PI/2],[cx,zi0+0.02,0]]){
    const c2=add(new THREE.Mesh(new THREE.CircleGeometry(0.35,32),clockM),false,false);c2.position.set(x,4.2,z);c2.rotation.y=ry;}
  {const gx=dx-6.2,gz=zi1-0.4;box(0.6,2.3,0.4,cabWood,gx,0,gz);const f=add(new THREE.Mesh(new THREE.CircleGeometry(0.22,24),clockM),false,false);f.position.set(gx,1.95,gz-0.205);f.rotation.y=Math.PI;
   const pen=add(new THREE.Mesh(new THREE.CircleGeometry(0.1,16),M({color:0xd8b25a,metalness:0.9,roughness:0.3})),false,false);pen.position.set(gx,0.9,gz-0.205);pen.rotation.y=Math.PI;
   const cap=add(new THREE.Mesh(new THREE.ConeGeometry(0.42,0.35,4),cabWood));cap.position.set(gx,2.48,gz);cap.rotation.y=Math.PI/4;colliders.push({type:'c',x:gx,z:gz,r:0.5,y0:0,y1:3});}
  // papan waktu shalat digital (LED merah)
  const ledT=canvasTex(256,384,(g,w,h)=>{g.fillStyle='#120606';g.fillRect(0,0,w,h);g.fillStyle='#ff3a2a';g.font='bold 30px sans-serif';
    ['Shubuh','Syuruq','Zhuhur','Ashar','Maghrib','Isya'].forEach((n,i)=>{g.fillText(n,14,52+i*56);});g.fillStyle='#ffb02a';
    for(let i=0;i<6;i++)for(let k=0;k<4;k++){g.beginPath();g.arc(170+k*20,42+i*56,5,0,7);g.fill();}});
  {const b2=add(new THREE.Mesh(new THREE.PlaneGeometry(0.75,1.1),M({map:ledT,emissive:0xffffff,emissiveMap:ledT,emissiveIntensity:1.4})),false,false);b2.position.set(dx-S+1.42,3.0,dz-S+0.7);b2.rotation.y=Math.PI/2;}
  // kipas angin di tiang lorong tengah
  {const fg=new THREE.CylinderGeometry(0.28,0.28,0.12,16);fg.rotateX(Math.PI/2);const im=new THREE.InstancedMesh(fg,M({color:0x6d7470,metalness:0.5,roughness:0.5}),24);let k=0;
   for(const xr of [nx0+0.35,nx1-0.35])for(let i=1;i<n;i+=1){if(k>=24)break;const z=zi0+0.45+bay*i;dm.position.set(xr+(xr<cx?0.55:-0.55),5.3,z);dm.rotation.set(0,xr<cx?Math.PI/2:-Math.PI/2,0);dm.scale.setScalar(1);dm.updateMatrix();im.setMatrixAt(k++,dm.matrix);}
   im.count=k;world.add(im);}
  // kursi untuk jamaah lanjut usia
  {const seat=new THREE.BoxGeometry(0.45,0.05,0.45);seat.translate(0,0.45,0);const back=new THREE.BoxGeometry(0.45,0.45,0.04);back.translate(0,0.7,-0.21);const legs=new THREE.BoxGeometry(0.42,0.45,0.42);legs.translate(0,0.22,0);
   const pts=[[xi0+1.4,-26],[xi0+1.4,-27],[xi1-1.4,-50],[xi1-1.4,-51],[dx+4.5,zi1-3],[dx+5.3,zi1-3]];const wm=M({color:0xf2f2ee,roughness:0.5});
   for(const geo of [seat,back,legs]){const im=new THREE.InstancedMesh(geo,geo===legs?M({color:0xeeeeea,transparent:true,opacity:0.0}):wm,pts.length);pts.forEach((p,i)=>{dm.position.set(p[0],0,p[1]);dm.rotation.set(0,Math.PI,0);dm.scale.setScalar(1);dm.updateMatrix();im.setMatrixAt(i,dm.matrix);});world.add(im);}
   const lg=new THREE.CylinderGeometry(0.015,0.015,0.45,5);const lm=new THREE.InstancedMesh(lg,wm,pts.length*4);let j=0;for(const p of pts)for(const[a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){dm.position.set(p[0]+a*0.2,0.22,p[1]+b*0.2);dm.rotation.set(0,0,0);dm.updateMatrix();lm.setMatrixAt(j++,dm.matrix);}world.add(lm);}
  // ---------- lampu gantung kuningan & cahaya ----------
  const brass=M({color:0xc9a04a,metalness:0.9,roughness:0.3}),bulb=M({color:0x000000,emissive:0xffd89a,emissiveIntensity:3});
  function chandelier(x,z,y,s,top=15.9){cyl(0.03,0.03,top-y,brass,x,y,z,6);
    for(const[r,h,nb] of [[1.9,0,28],[1.35,0.7,20],[0.8,1.4,12]]){const ring=add(new THREE.Mesh(new THREE.TorusGeometry(r*s,0.05*s,6,48),brass),false,false);ring.rotation.x=Math.PI/2;ring.position.set(x,y+h*s,z);
      const bg=new THREE.SphereGeometry(0.09*s,8,6);const im=new THREE.InstancedMesh(bg,bulb,nb);for(let i=0;i<nb;i++){const a=i/nb*Math.PI*2;dm.position.set(x+Math.cos(a)*r*s,y+h*s+0.12*s,z+Math.sin(a)*r*s);dm.rotation.set(0,0,0);dm.scale.setScalar(1);dm.updateMatrix();im.setMatrixAt(i,dm.matrix);}world.add(im);}
    const b=add(new THREE.Mesh(new THREE.SphereGeometry(0.45*s,16,12),brass),false,false);b.position.set(x,y-0.3*s,z);}
  chandelier(cx,zc,9.2,1.4);chandelier(cx,zi0+8,10,0.9);chandelier(cx,nzEnd-6,10,0.9);chandelier(dx,dz,10.5,1.1);
  for(const xr of [nx0-10.5,nx1+10.5])for(const z of [-60,-35])chandelier(xr,z,8.5,0.6);
  const l1=new THREE.PointLight(0xffd29a,90,60,1.5);l1.position.set(cx,9,zc);scene.add(l1);
  const l2=new THREE.PointLight(0xffd29a,70,40,1.6);l2.position.set(dx,9,dz);scene.add(l2);
  // ---------- Jami' An-Nisa' (sayap barat): dua lorong berkubah tong, deret pilar tengah ----------
  {const N=QIB.nisa,a0=N.x0+N.t,a1=N.x1-N.t,b0=N.z0+N.t,b1=N.z1-N.t,zm=(N.z0+N.z1)/2,Wn=a1-a0,aw=(b1-b0-1.2)/2,r=aw/2,sp=4.4;
   {const g=new THREE.PlaneGeometry(Wn,b1-b0);g.rotateX(-Math.PI/2);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i),-p.getZ(i));
    const m=add(new THREE.Mesh(g,M({map:carpetT,roughness:1})),false,true);m.position.set((a0+a1)/2,0.03,(b0+b1)/2);}
   const vaultM=M({map:whiteStone.map,color:0xefe7d6,side:THREE.BackSide,roughness:0.8});
   for(const s2 of[-1,1]){const zc2=zm+s2*(0.6+r);const g=new THREE.CylinderGeometry(r,r,Wn,28,1,true,-Math.PI/2,Math.PI);g.rotateZ(Math.PI/2);g.rotateX(-Math.PI/2);
     const v=add(new THREE.Mesh(g,vaultM),false,false);v.position.set((a0+a1)/2,sp,zc2);
     box(Wn,sp,0.05,whiteStone,(a0+a1)/2,0,s2<0?b0+0.02:b1-0.02);}
   const nb=8,bw=(Wn-1.2)/nb;
   const g=arcade(Wn,sp+r,nb,1.2,whiteStone,{spring:sp,pier:1.2,pointed:true,cols:false});place(g,(a0+a1)/2,0,zm,0);
   for(let i=0;i<=nb;i++){const x=a0+0.6+bw*i;colliders.push({type:'b',x0:x-0.7,x1:x+0.7,z0:zm-0.7,z1:zm+0.7,y0:0,y1:10});
     for(const s2 of[-1,1]){const rib=add(new THREE.Mesh(new THREE.TorusGeometry(r-0.12,0.22,6,24,Math.PI),whiteStone),false,false);rib.rotation.y=Math.PI/2;rib.position.set(x,sp,zm+s2*(0.6+r));}}
   // mihrab kecil di dinding selatan & jendela kaca
   const mx2=(a0+a1)/2;for(const s2 of[-1,1])box(0.5,3.2,0.5,MAT.marble,mx2+s2*0.85,0,b1-0.25);box(2.2,0.6,0.5,MAT.marble,mx2,3.2,b1-0.25);
   {const ni=add(new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.6,2.6,20,1,true,-Math.PI/2,Math.PI),M({map:stripeT,side:THREE.BackSide})),false,false);ni.position.set(mx2,1.3,b1-0.5);
    const hd=add(new THREE.Mesh(new THREE.SphereGeometry(0.6,20,10,0,Math.PI,0,Math.PI/2),M({map:shellT,metalness:0.4,side:THREE.BackSide})),false,false);hd.position.set(mx2,2.6,b1-0.5);
    const bk=add(new THREE.Mesh(new THREE.PlaneGeometry(1.25,3.3),M({color:0x222})),false,false);bk.position.set(mx2,1.6,b1+0.11);bk.rotation.y=Math.PI;}
   colliders.push({type:'b',x0:mx2-1.3,x1:mx2+1.3,z0:b1-0.9,z1:b1+0.2,y0:0,y1:4});
   for(let x=a0+3;x<a1-2;x+=4.6){const w=add(new THREE.Mesh(new THREE.PlaneGeometry(0.9,1.8),glassM),false,false);w.position.set(x,6.2,b1-0.04);w.rotation.y=Math.PI;
     const w2=add(new THREE.Mesh(new THREE.PlaneGeometry(0.9,1.8),glassM),false,false);w2.position.set(x+2.3,6.2,b0+0.04);}
   // lemari mushaf, rehal & lampu
   cabinet(a0+0.25,zm-4.5,Math.PI/2);cabinet(a0+0.25,zm+4.5,Math.PI/2);cabinet(mx2-5,b1-0.3,Math.PI,1.6);cabinet(mx2+5,b1-0.3,Math.PI,1.6);
   for(let i=0;i<nb;i++){const x=a0+0.6+bw*(i+0.5);for(const s2 of[-1,1])chandelier(x,zm+s2*(0.6+r),5.6,0.45,sp+r-0.1);}
   const ln=new THREE.PointLight(0xffd29a,45,30,1.6);ln.position.set(mx2,6,zm);scene.add(ln);}
  // ---------- buka pintu ----------
  QIB.open=true;QIB.doorMeshes.forEach(m=>{m.scale.x=0.12;m.position.x+=1.1;});
  if(QIB.nisa){QIB.nisa.open=true;QIB.nisa.doorMeshes.forEach(m=>{m.scale.x=0.12;m.position.x+=1.05;});}
  if(QIB.passMesh)QIB.passMesh.visible=false;
}
