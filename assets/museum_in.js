// Interior Museum Islam Al-Aqsha — modul terpisah (disiapkan untuk jadi fitur berbayar).
// Rujukan: museum di bekas Masjid Al-Maghariba, sudut barat daya Masjidil Aqsha (didirikan 1923).
// Dua aula berkubah lengkung batu: aula utara-selatan (naskah, arsitektur, koin, kaca) dan aula timur-barat
// (sisa mimbar Shalahuddin, logam, keramik, batu berukir). Semua benda digambar sendiri secara prosedural.
export function build(c){
  const {THREE,add,box,arcade,MAT,canvasTex,colliders,MUS,dm,domeGeo,archCurve}=c;
  const {A,B,t}=MUS;
  const R=(()=>{let s=77;return()=>(s=(s*16807)%2147483647)/2147483647;})();
  const M=(col,rough=0.8,o={})=>new THREE.MeshStandardMaterial({color:col,roughness:rough,...o});
  // ---------- bahan ----------
  const floorT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#d8ccb4';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=200+R()*30|0;g.fillStyle=`rgb(${v},${v-10},${v-28})`;g.fillRect(x*64+1,y*64+1,62,62);}
    for(let i=0;i<1600;i++){g.fillStyle=`rgba(90,70,40,${R()*0.08})`;g.fillRect(R()*w,R()*h,2,2);}});floorT.repeat.set(1/2.4,1/2.4);
  const floorM=M(0xffffff,0.55,{map:floorT,emissive:0x2a2418,emissiveIntensity:0.35});
  const plaster=M(0xeadfca,0.9,{emissive:0x3a3020,emissiveIntensity:0.45});
  const stoneIn=M(0xd9c9a8,0.85,{emissive:0x2c2416,emissiveIntensity:0.4});
  const woodD=M(0x4a2e1a,0.6,{emissive:0x140a04,emissiveIntensity:0.3}),woodL=M(0x8a5a32,0.6);
  const glass=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.05,transmission:0.92,transparent:true,opacity:0.22,depthWrite:false});
  const brass=M(0xc9a24a,0.35,{metalness:0.85,emissive:0x2a1c00,emissiveIntensity:0.4}),copper=M(0xb5653a,0.4,{metalness:0.8});
  const lampM=new THREE.MeshStandardMaterial({color:0xfff1c8,emissive:0xffc070,emissiveIntensity:1.4,roughness:0.4});
  const charred=M(0x1d1410,0.95),charredE=M(0x3a2516,0.9);
  // ---------- lantai & lapisan dinding dalam ----------
  const plane=(x0,x1,z0,z1,y,mat)=>{const g=new THREE.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(x1-x0),uv.getY(i)*(z1-z0));
    const m=add(new THREE.Mesh(g,mat),false,true);m.position.set((x0+x1)/2,y,(z0+z1)/2);return m;};
  const ax0=A.x0+t,ax1=A.x1-t,az0=A.z0+t,bx0=B.x0+1.2,bx1=B.x1-t,bz0=B.z0+t,bz1=B.z1-1.4;
  // buang penghalang lama (bangku, tiang lampu) yang dulu diletakkan di sekitar bangunan padat dan kini jatuh di dalam ruangan
  {const inside=(x,z)=>(x>ax0&&x<ax1&&z>az0&&z<B.z0+t)||(x>bx0&&x<bx1&&z>bz0&&z<bz1);
   for(let i=colliders.length-1;i>=0;i--){const q=colliders[i];const cx=q.type==='c'?q.x:(q.x0+q.x1)/2,cz=q.type==='c'?q.z:(q.z0+q.z1)/2;if(inside(cx,cz))colliders.splice(i,1);}
   c.world.updateMatrixWorld(true);const kill=[];c.world.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;o.geometry.computeBoundingBox&&!o.geometry.boundingBox&&o.geometry.computeBoundingBox();if(!o.geometry.boundingBox)return;
     const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);const sx=bb.max.x-bb.min.x,sz=bb.max.z-bb.min.z,sy=bb.max.y-bb.min.y;if(sx>9||sz>9||sy>4)return;
     const cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;if(inside(cx,cz)&&bb.min.y<1)kill.push(o);});kill.forEach(o=>o.parent&&o.parent.remove(o));}
  plane(ax0,ax1,az0,B.z0+t,0.04,floorM);plane(bx0,bx1,bz0,bz1,0.045,floorM);
  const lin=(w,h,d,x,z)=>box(w,h,d,plaster,x,0.02,z);
  lin(0.06,8.4,B.z0-az0,ax0+0.03,(az0+B.z0)/2);lin(0.06,8.4,B.z0-az0,ax1-0.03,(az0+B.z0)/2);lin(ax1-ax0,8.4,0.06,(ax0+ax1)/2,az0+0.03);
  lin(bx1-bx0,8.4,0.06,(bx0+bx1)/2,bz1-0.03);lin(0.06,8.4,bz1-bz0,bx0+0.03,(bz0+bz1)/2);lin(0.06,8.4,bz1-bz0,bx1-0.03,(bz0+bz1)/2);
  lin(ax0-bx0,8.4,0.06,(bx0+ax0)/2,bz0+0.03);lin(bx1-ax1,8.4,0.06,(ax1+bx1)/2,bz0+0.03);
  // lis bawah dinding (batu gelap)
  for(const[w,d,x,z] of [[0.08,B.z0-az0,ax0+0.05,(az0+B.z0)/2],[0.08,B.z0-az0,ax1-0.05,(az0+B.z0)/2],[bx1-bx0,0.08,(bx0+bx1)/2,bz1-0.05]])box(w,0.5,d,M(0x8a7a5e,0.8),x,0.02,z);
  // ---------- deretan lengkung & kubah lengkung (barrel vault) ----------
  const SP=4.4;
  const vault=(x0,x1,z0,z1,axis)=>{const span=axis==='z'?x1-x0:z1-z0,len=axis==='z'?z1-z0:x1-x0;const half=span/2;
    const inner=archCurve(-half,half,0,true),outer=archCurve(-half-0.35,half+0.35,0,true);const sh=new THREE.Shape();
    sh.moveTo(outer[0][0],outer[0][1]);for(const p of outer.slice(1))sh.lineTo(p[0],p[1]);for(const p of inner.slice().reverse())sh.lineTo(p[0],p[1]);sh.closePath();
    const g=new THREE.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false,curveSegments:1});const m=add(new THREE.Mesh(g,plaster),false,true);
    if(axis==='z'){m.position.set((x0+x1)/2,SP,z0);}else{m.rotation.y=Math.PI/2;m.position.set(x0,SP,(z0+z1)/2);}
    // dinding pengisi di atas pegas sampai atap
    return m;};
  const ARC=(len,n,x,z,ry,colliderAxis)=>{const g=arcade(len,SP+1.6,n,0.8,stoneIn,{pier:0.9,spring:SP-0.2,cols:false});g.position.set(x,0,z);g.rotation.y=ry;add(g,true,true);
    const bay=(len-0.9)/n;for(let i=0;i<=n;i++){const o=-len/2+0.45+bay*i;const px=colliderAxis==='z'?x:x+o,pz=colliderAxis==='z'?z+o:z;colliders.push({type:'c',x:px,z:pz,r:0.7,y0:0,y1:9});}};
  const amid=(ax0+ax1)/2;
  ARC(B.z0+t-az0+0.2,9,amid,(az0+B.z0+t)/2,Math.PI/2,'z');
  vault(ax0,amid-0.4,az0,B.z0+t,'z');vault(amid+0.4,ax1,az0,B.z0+t,'z');
  const bzA=bz0+(bz1-bz0)/3,bzB=bz0+(bz1-bz0)*2/3;
  ARC(bx1-bx0,11,(bx0+bx1)/2,bzA,0,'x');ARC(bx1-bx0,11,(bx0+bx1)/2,bzB,0,'x');
  vault(bx0,bx1,bz0,bzA-0.4,'x');vault(bx0,bx1,bzA+0.4,bzB-0.4,'x');vault(bx0,bx1,bzB+0.4,bz1,'x');
  // ---------- lampu gantung ----------
  const lampAt=(x,z)=>{const y=6.2;const g=new THREE.Group();g.position.set(x,y,z);
    const ch=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,1.8,4),MAT.dark);ch.position.y=0.9;g.add(ch);
    const body=new THREE.Mesh(new THREE.LatheGeometry([[0,-0.35],[0.18,-0.28],[0.26,-0.05],[0.2,0.12],[0.1,0.2],[0,0.22]].map(p=>new THREE.Vector2(p[0],p[1])),16),lampM);g.add(body);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.2,0.08,12),brass);cap.position.y=0.24;g.add(cap);add(g);MUS.lamps.push([x,y,z]);};
  for(let z=az0+5;z<B.z0;z+=8){lampAt(ax0+2.6,z);lampAt(ax1-2.6,z);}
  for(let x=bx0+4;x<bx1-2;x+=7){lampAt(x,(bz0+bzA)/2);lampAt(x,(bzA+bzB)/2);lampAt(x,(bzB+bz1)/2);}
  // ---------- alat bantu pajangan ----------
  const caseAt=(x,z,w,d,h=1.0,ry=0)=>{const g=new THREE.Group();g.position.set(x,0.04,z);g.rotation.y=ry;
    const base=new THREE.Mesh(new THREE.BoxGeometry(w,0.9,d),woodD);base.position.y=0.45;g.add(base);
    const gl=new THREE.Mesh(new THREE.BoxGeometry(w-0.06,h,d-0.06),glass);gl.position.y=0.9+h/2;gl.renderOrder=2;g.add(gl);
    for(const sx of[-1,1])for(const sz of[-1,1]){const e=new THREE.Mesh(new THREE.BoxGeometry(0.04,h,0.04),brass);e.position.set(sx*(w/2-0.03),0.9+h/2,sz*(d/2-0.03));g.add(e);}
    const top=new THREE.Mesh(new THREE.BoxGeometry(w,0.04,d),woodD);top.position.y=0.9+h;g.add(top);add(g);
    colliders.push({type:'b',x0:x-(ry?d:w)/2-0.2,x1:x+(ry?d:w)/2+0.2,z0:z-(ry?w:d)/2-0.2,z1:z+(ry?w:d)/2+0.2,y0:0,y1:3});return g;};
  const inCase=(g,obj,y=0.92)=>{obj.position.y+=y;g.add(obj);return obj;};
  const plaque=(x,z,ry,text)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=128;const k=cv.getContext('2d');k.fillStyle='#2b2118';k.fillRect(0,0,256,128);k.strokeStyle='#c9a24a';k.lineWidth=5;k.strokeRect(5,5,246,118);
    k.fillStyle='#f3e8cf';k.textAlign='center';k.font='bold 22px Fredoka,sans-serif';const words=text.split(' ');let line='',y=48;const lines=[];for(const w of words){if(k.measureText(line+w).width>220){lines.push(line);line='';}line+=w+' ';}lines.push(line);
    lines.slice(0,3).forEach((l,i)=>k.fillText(l.trim(),128,40+i*30-(lines.length-1)*8));const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const st=new THREE.Group();st.position.set(x,0,z);st.rotation.y=ry;const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,0.9,8),brass);pole.position.y=0.45;st.add(pole);
    const p=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.31),new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:0.35}));p.position.set(0,0.98,0.02);p.rotation.x=-0.5;st.add(p);add(st);};
  const ex=(id,x,z,y,icon,title,text,fact)=>{MUS.exhibits.push({id,x,z,y:0,icon,title,text,fact});};
  // tekstur naskah (Al-Fatihah) & ornamen
  const pageT=canvasTex(256,320,(g,w,h)=>{g.fillStyle='#efe2c0';g.fillRect(0,0,w,h);g.strokeStyle='#b8862e';g.lineWidth=6;g.strokeRect(12,12,w-24,h-24);g.strokeStyle='#1e5a6b';g.lineWidth=2;g.strokeRect(20,20,w-40,h-40);
    g.fillStyle='#b8862e';g.fillRect(28,30,w-56,34);g.fillStyle='#fff6dc';g.textAlign='center';g.font='bold 20px Amiri,serif';g.fillText('سُورَةُ الفَاتِحَة',w/2,54);
    g.fillStyle='#1a1410';g.font='22px Amiri,serif';g.direction='rtl';const L=['بِسْمِ اللهِ الرَّحْمَٰنِ الرَّحِيمِ','الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','الرَّحْمَٰنِ الرَّحِيمِ','مَالِكِ يَوْمِ الدِّينِ','إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ'];
    L.forEach((l,i)=>{g.fillText(l,w/2,98+i*36);g.fillStyle='#b8862e';g.beginPath();g.arc(w/2,110+i*36,0,0,7);g.fill();g.fillStyle='#1a1410';});});
  const lattice=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#24180f';g.fillRect(0,0,w,h);g.strokeStyle='#6b4527';g.lineWidth=6;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(a)*64,64+Math.sin(a)*64);g.stroke();}
    g.beginPath();for(let i=0;i<=16;i++){const a=i/16*Math.PI*2,r=i%2?22:44;i?g.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r):g.moveTo(64+Math.cos(a)*r,64+Math.sin(a)*r);}g.stroke();
    for(let i=0;i<500;i++){g.fillStyle=`rgba(0,0,0,${R()*0.5})`;g.fillRect(R()*w,R()*h,3,3);}});
  const vine=canvasTex(512,64,(g,w,h)=>{g.fillStyle='#7a4a26';g.fillRect(0,0,w,h);g.strokeStyle='#4a2a12';g.lineWidth=5;g.beginPath();for(let x=0;x<=w;x+=4)g.lineTo(x,32+Math.sin(x/18)*16);g.stroke();
    for(let x=10;x<w;x+=36){g.fillStyle='#5a3418';g.beginPath();g.ellipse(x,32+Math.sin(x/18)*16-12,7,4,0.6,0,7);g.fill();}g.strokeStyle='#3a200c';g.lineWidth=4;g.strokeRect(2,2,w-4,h-4);});
  const tileT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#f4f1e8';g.fillRect(0,0,w,h);g.fillStyle='#1f5aa6';for(let i=0;i<4;i++){g.beginPath();g.ellipse(64,64,52,16,i*Math.PI/4,0,7);g.fill();}
    g.fillStyle='#2a8a7a';g.beginPath();g.arc(64,64,14,0,7);g.fill();g.fillStyle='#f4f1e8';g.beginPath();g.arc(64,64,6,0,7);g.fill();g.strokeStyle='#1f5aa6';g.lineWidth=4;g.strokeRect(2,2,w-4,h-4);});
  const sglass=canvasTex(128,192,(g,w,h)=>{g.fillStyle='#e9dcc0';g.fillRect(0,0,w,h);const cols=['#c8352e','#2b6fd6','#2f9a5a','#e8b62a','#7a3fa0'];
    for(let y=0;y<6;y++)for(let x=0;x<4;x++){g.fillStyle=cols[(x+y*2)%5];g.beginPath();g.arc(16+x*32,16+y*32,11,0,7);g.fill();}
    g.strokeStyle='#e9dcc0';g.lineWidth=5;for(let x=0;x<=w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}g.fillStyle='#e9dcc0';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(w/2,-40,w,0);g.lineTo(w,24);g.quadraticCurveTo(w/2,-14,0,24);g.fill();});
  // ---------- PAJANGAN aula A ----------
  const az1=B.z0+t;
  // pintu masuk: papan selamat datang
  plaque(ax1-1.8,MUS.doorA+2.6,-Math.PI/2,'Selamat datang di Museum Islam Al-Aqsha');ex('welcome',ax1-2.4,MUS.doorA+2.6,0,'🏛️','Museum Islam Al-Aqsha',
    'Museum ini didirikan tahun 1923 dan termasuk museum tertua di Palestina. Sejak 1929 menempati bekas Masjid Al-Maghariba di sudut barat daya Masjidil Aqsha.',
    'Koleksinya berasal dari Masjidil Aqsha sendiri: naskah Al-Qur’an, kayu dan batu bangunan lama, lampu, keramik, dan koin. Kumpulkan stempel di setiap pajangan!');
  // 1 mushaf raksasa
  {const g=caseAt(ax0+2.6,az0+3.4,2.2,1.6,1.1);const st=new THREE.Group();const leg=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.5,0.6),woodL);leg.position.y=0.25;st.add(leg);
   for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.04,1.0),new THREE.MeshStandardMaterial({map:pageT,roughness:0.9}));p.position.set(s*0.41,0.56,0);p.rotation.z=-s*0.18;st.add(p);
     const cv=new THREE.Mesh(new THREE.BoxGeometry(0.82,0.03,1.04),M(0x6b1d1d,0.6));cv.position.set(s*0.42,0.53,0);cv.rotation.z=-s*0.18;st.add(cv);}inCase(g,st);
   plaque(ax0+2.6,az0+4.9,0,'Mushaf Raksasa');ex('mushaf',ax0+2.6,az0+5.1,0,'📖','Mushaf tulisan tangan',
    'Museum ini menyimpan ratusan mushaf Al-Qur’an tulisan tangan, sebagian sangat besar dan dihias emas, dari masa Mamluk dan Utsmani. Banyak yang dulu diwakafkan para sultan untuk Masjidil Aqsha.',
    'Halaman yang terbuka ini menampilkan Surah Al-Fatihah, surah pembuka Al-Qur’an.');}
  // 2 rak naskah
  {const x=ax0+0.6;for(let k=0;k<2;k++){const z=az0+11+k*4.2;const g=caseAt(x,z,0.9,3.6,1.6,0);for(let r=0;r<3;r++)for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.12,0.32),M([0x6b1d1d,0x2b4a2e,0x5a3a1e,0x1e3a5a][(i+r)%4],0.7));b.position.set(0,0.1+r*0.5,-1.5+i*0.37);b.rotation.y=R()*0.2;inCase(g,b);}}
   plaque(x+1.2,az0+13.1,Math.PI/2,'Naskah & Kitab Lama');ex('naskah',x+1.6,az0+13.1,0,'📜','Naskah dan kitab lama',
    'Selain mushaf, ada kitab tafsir, hadits, dan ilmu lainnya yang ditulis tangan. Para penyalin bekerja berbulan-bulan untuk satu kitab.',
    'Sebelum ada mesin cetak, ilmu disebarkan dengan menyalin buku dengan tangan.');}
  // 3 hilal puncak kubah
  {const x=ax1-2.4,z=az0+4;const ped=box(1.4,0.8,1.4,stoneIn,x,0.04,z);const g=new THREE.Group();g.position.set(x,0.84,z);
   const stack=[[0.22,0.25],[0.32,0.3],[0.18,0.2],[0.26,0.28]];let y=0;for(const[r,h] of stack){const s=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),brass);s.scale.y=h/r;s.position.y=y+h;g.add(s);y+=h*1.8;}
   const cr=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.09,10,32,Math.PI*1.45),brass);cr.position.y=y+0.55;cr.rotation.z=Math.PI*0.27+Math.PI/2;g.add(cr);add(g);
   colliders.push({type:'c',x,z,r:1.0,y0:0,y1:4});plaque(x,z+1.3,0,'Hilal Puncak Kubah');ex('hilal',x,z+1.6,0,'🌙','Hilal (bulan sabit) puncak kubah',
    'Bulan sabit dari kuningan seperti ini dulu terpasang di puncak kubah bangunan di Masjidil Aqsha. Ketika diganti saat renovasi, yang lama disimpan di museum.',
    'Ukurannya jauh lebih besar dari yang terlihat dari bawah. Dari halaman, hilal di puncak kubah tampak kecil!');}
  // 4 balok kayu berukir (di dinding barat)
  {const z=az0+24,len=6.5;const bm=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.45,len),new THREE.MeshStandardMaterial({map:vine,roughness:0.8}));bm.position.set(ax0+0.4,2.4,z);add(bm);
   for(const dz of[-2.6,0,2.6])box(0.45,0.2,0.2,brass,ax0+0.3,2.06,z+dz);plaque(ax0+1.3,z,Math.PI/2,'Balok Kayu Kuno');ex('balok',ax0+1.7,z,0,'🪵','Balok kayu berukir',
    'Balok-balok kayu ini dulu menopang atap masjid di Masjidil Aqsha. Sebagian sangat tua dan dihias ukiran tumbuhan yang khas seni Islam awal.',
    'Seni Islam banyak memakai pola tumbuhan dan bentuk geometri yang berulang.');}
  // 5 kaca patri (di dinding timur)
  for(const z of[az0+14,az0+30]){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.3,2.0),new THREE.MeshStandardMaterial({map:sglass,emissive:0xffffff,emissiveMap:sglass,emissiveIntensity:0.9}));p.position.set(ax1-0.06,3.6,z);p.rotation.y=-Math.PI/2;add(p);
    box(0.12,0.12,1.5,woodD,ax1-0.08,2.55,z);}
  plaque(ax1-1.2,az0+22,-Math.PI/2,'Jendela Kaca Patri');ex('kaca',ax1-1.6,az0+22,0,'🪟','Jendela kaca patri',
    'Jendela berbingkai gipsum dengan kaca warna-warni seperti ini menghiasi Kubah Batu dan Al-Qibli. Saat matahari bersinar, cahaya berwarna menari di dalam masjid.',
    'Bingkainya diukir dari gipsum, lalu potongan kaca berwarna dipasang di lubang-lubangnya.');
  // 6 koin
  {const g=caseAt(ax1-2.4,az0+18,1.6,1.0,0.5);const cm=[brass,M(0xcfd3d6,0.3,{metalness:0.9}),copper];for(let i=0;i<24;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.012,16),cm[i%3]);k.position.set(-0.6+(i%8)*0.17,0.02,-0.3+Math.floor(i/8)*0.3);inCase(g,k);}
   plaque(ax1-2.4,az0+19.2,0,'Koin-koin Islam');ex('koin',ax1-2.4,az0+19.6,0,'🪙','Koin-koin Islam',
    'Ada dinar emas, dirham perak, dan fulus tembaga dari berbagai masa. Koin Islam awal dari masa Abdul Malik bin Marwan hanya berisi tulisan, tanpa gambar.',
    'Abdul Malik bin Marwan, pembangun Kubah Batu, juga memperkenalkan dinar emas bertulisan Arab.');}
  // 7 pintu kayu tua
  {const z=az1-6;const d=new THREE.Group();d.position.set(ax0+0.35,0.04,z);d.rotation.y=Math.PI/2;
   for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(1.2,3.6,0.14),woodL);p.position.set(s*0.62,1.8,0);d.add(p);for(let i=0;i<6;i++)for(let j=0;j<3;j++){const st=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),MAT.iron||brass);st.position.set(s*0.62-0.4+j*0.4,0.5+i*0.55,0.08);d.add(st);}}
   const fr=new THREE.Mesh(new THREE.BoxGeometry(2.8,0.3,0.3),stoneIn);fr.position.y=3.75;d.add(fr);add(d);
   plaque(ax0+1.4,z,Math.PI/2,'Pintu Kayu Tua');ex('pintu',ax0+1.8,z,0,'🚪','Pintu kayu tua',
    'Daun pintu kayu berpaku besi ini dulu dipakai di salah satu bangunan Masjidil Aqsha. Pintu-pintu lama diganti saat rusak, lalu disimpan agar sejarahnya terjaga.',
    'Masjidil Aqsha punya sekitar 15 gerbang, sebagian besar masih dibuka setiap hari.');}
  // 8 lampu kaca masjid
  {const g=caseAt(ax1-2.4,az1-8,1.8,1.0,1.2);for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[0.12,0.02],[0.09,0.22],[0.16,0.42],[0.2,0.5]].map(p=>new THREE.Vector2(p[0],p[1])),18),
     new THREE.MeshStandardMaterial({color:0xd8f0e8,emissive:0xffd28a,emissiveIntensity:0.7,transparent:true,opacity:0.8,roughness:0.2}));l.position.set(-0.55+i*0.55,0.05,0);inCase(g,l);}
   plaque(ax1-2.4,az1-6.8,0,'Lampu Kaca Masjid');ex('lampu',ax1-2.4,az1-6.4,0,'🏮','Lampu kaca masjid',
    'Lampu minyak dari kaca, kadang dihias email warna-warni, dulu digantung beratus-ratus untuk menerangi masjid di malam hari.',
    'Ayat tentang cahaya (An-Nur: 35) sering ditulis di lampu-lampu masjid zaman Mamluk.');}
  // ---------- PAJANGAN aula B ----------
  const bmid=(bzA+bzB)/2;
  // 9 sisa mimbar Shalahuddin
  {const x=(bx0+bx1)/2+1,z=bmid;const g=caseAt(x,z,4.2,1.6,1.4);const lat=new THREE.MeshStandardMaterial({map:lattice,roughness:0.95});
   const pieces=[[1.0,0.7,-1.4],[0.8,0.9,-0.4],[0.9,0.6,0.6],[0.6,1.0,1.5]];pieces.forEach(([w,h,px],i)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.08),lat);p.position.set(px,h/2+0.02,(i%2?0.2:-0.2));p.rotation.set(0,(R()-0.5)*0.4,(R()-0.5)*0.15);inCase(g,p);});
   for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.1,0.5+R()*0.5),i%2?charred:charredE);s.position.set(-1.8+i*0.9,0.05,0.55);s.rotation.y=R();inCase(g,s);}
   plaque(x,z+1.3,0,'Sisa Mimbar Shalahuddin');ex('mimbar',x,z+1.7,0,'🔥','Sisa Mimbar Shalahuddin',
    'Mimbar kayu berukir ini dibuat atas perintah Nuruddin Zanki dan dipasang Shalahuddin Al-Ayyubi di Al-Qibli setelah Baitul Maqdis dibebaskan tahun 1187. Tahun 1969 mimbar itu terbakar dalam serangan pembakaran masjid.',
    'Potongan yang selamat disimpan di sini. Mimbar tiruannya dibuat dengan teknik sambungan kayu tanpa paku, lalu dipasang kembali tahun 2007.');}
  // 10 kandil & lampu logam
  {const x=bx0+5,z=bmid;const g=caseAt(x,z,2.4,1.2,1.3);const can=(px,s)=>{const l=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[0.28,0],[0.3,0.06],[0.12,0.2],[0.1,0.7],[0.18,0.78],[0.06,0.82],[0.06,0.95],[0,0.95]].map(p=>new THREE.Vector2(p[0]*s,p[1]*s)),18),brass);l.position.x=px;inCase(g,l);};
   can(-0.7,1);can(0,0.8);can(0.7,1);plaque(x,z+1.1,0,'Kandil Logam');ex('kandil',x,z+1.5,0,'🕯️','Kandil dan lampu logam',
    'Kandil kuningan dan tembaga berhias ukiran dan tulisan Arab ini berasal dari masa Mamluk. Lilin besar ditaruh di atasnya untuk menerangi mihrab.',
    'Pengrajin Mamluk terkenal dengan logam bertatah perak dan emas.');}
  // 11 ubin & keramik Utsmani
  {const p=new THREE.Mesh(new THREE.PlaneGeometry(4.0,2.0),new THREE.MeshStandardMaterial({map:tileT,roughness:0.4,emissive:0x111111}));p.material.map.repeat&&p.material.map.repeat.set(4,2);p.position.set(bx0+10,2.6,bz1-0.07);p.rotation.y=Math.PI;add(p);
   const g=caseAt(bx0+10,bz1-1.6,2.4,0.9,0.7);for(let i=0;i<4;i++){const bw=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[0.1,0],[0.12,0.03],[0.22,0.12],[0.26,0.18]].map(q=>new THREE.Vector2(q[0],q[1])),20),new THREE.MeshStandardMaterial({color:[0x2a6fa8,0xe9e2cf,0x2a8a7a,0x9a3b2e][i],roughness:0.3,side:THREE.DoubleSide}));bw.position.x=-0.9+i*0.6;inCase(g,bw);}
   plaque(bx0+10,bz1-3,Math.PI,'Ubin & Keramik');ex('ubin',bx0+10,bz1-3.4,0,'🏺','Ubin dan keramik',
    'Ubin keramik biru-putih seperti ini dipasang di dinding luar Kubah Batu sejak masa Sultan Sulaiman Al-Qanuni (abad ke-16). Ubin lama yang rusak saat renovasi disimpan di museum.',
    'Ada ubin yang bertulisan ayat Al-Qur’an, membentuk pita kaligrafi mengelilingi Kubah Batu.');}
  // 12 batu berukir & kepala tiang
  {const pts=[[bx0+2.5,bz0+2],[bx0+5,bz0+2],[bx0+7.5,bz0+2]];for(const[x,z] of pts){box(0.9,0.9,0.9,stoneIn,x,0.04,z);const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.28,0.55,12),stoneIn);cap.position.set(x,1.22,z);add(cap);
     const ab=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.14,0.9),stoneIn);ab.position.set(x,1.56,z);add(ab);colliders.push({type:'c',x,z,r:0.7,y0:0,y1:3});}
   plaque(bx0+5,bz0+3.3,0,'Batu Berukir');ex('batu',bx0+5,bz0+3.7,0,'🏛️','Kepala tiang dan batu berukir',
    'Kepala tiang (kapital) dan batu bertulisan ini berasal dari bangunan-bangunan lama di Masjidil Aqsha. Ada yang berukir daun, ada yang bertulisan nama sultan dan tahun pembangunan.',
    'Tulisan pada batu (inskripsi) membantu sejarawan mengetahui siapa membangun apa dan kapan.');}
  // 13 mihrab kecil di dinding barat aula B
  {const x=bx0+0.25,z=bmid;const n=new THREE.Group();n.position.set(x,0.04,z);n.rotation.y=Math.PI/2;
   const fr=new THREE.Mesh(new THREE.BoxGeometry(2.2,3.4,0.4),stoneIn);fr.position.y=1.7;n.add(fr);const ni=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.7,2.4,16,1,true,0,Math.PI),M(0xc9b48a,0.8,{side:THREE.DoubleSide}));ni.position.set(0,1.25,0.2);ni.rotation.y=Math.PI;n.add(ni);
   const hood=new THREE.Mesh(new THREE.SphereGeometry(0.7,16,8,0,Math.PI,0,Math.PI/2),M(0xb8862e,0.5,{side:THREE.DoubleSide}));hood.position.set(0,2.45,0.2);hood.rotation.y=Math.PI;n.add(hood);add(n);
   plaque(x+1.4,z,Math.PI/2,'Mihrab Kecil');ex('mihrab',x+1.8,z,0,'🕌','Mihrab kecil',
    'Mihrab adalah ceruk di dinding yang menunjukkan arah kiblat. Mihrab-mihrab kecil seperti ini dulu ada di mushalla dan madrasah di sekitar Masjidil Aqsha.',
    'Di Masjidil Aqsha, kiblat ada di arah selatan, menuju Ka’bah di Makkah.');}
  // buka pintu
  MUS.doorMeshes.forEach(m=>m.visible=false);MUS.open=true;
}
