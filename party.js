// Add your music file inside dist and set its path here.
const BIRTHDAY_MUSIC = "music/bday_music.mp3"; // Example: "music/birthday.mp3"
// WhatsApp: country code and number, digits only (no +). Call: international number with +.
const DEBU_WHATSAPP = "+8801822547474"; // Example: "8801712345678"
const DEBU_PHONE = "+8801822547474"; // Example: "+8801712345678"
const whatsappLink = document.querySelector('#debu-whatsapp');
const callLink = document.querySelector('#debu-call');
const whatsappNumber = DEBU_WHATSAPP.replace(/^\+/, '');
if (/^\d{7,15}$/.test(whatsappNumber)) {
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('A birthday cake slice for you, Debu! ♡')}`;
  whatsappLink.hidden = false; document.querySelector('#whatsapp-pending').hidden = true;
}
if (/^\+?\d{7,15}$/.test(DEBU_PHONE)) {
  callLink.href = `tel:${DEBU_PHONE}`;
  callLink.hidden = false; document.querySelector('#call-pending').hidden = true;
}
const contactHint = document.querySelector('#contact-hint');
if (contactHint && !whatsappLink.hidden && !callLink.hidden) contactHint.hidden = true;
const spinButton = document.querySelector('#spin-button');
const wheel = document.querySelector('#wheel');
const result = document.querySelector('#spin-result');
const music = document.querySelector('#birthday-music');
let partyStarted = false;
if (BIRTHDAY_MUSIC) { music.src = BIRTHDAY_MUSIC; music.preload = 'auto'; }
function startPartyMusic() {
  if (BIRTHDAY_MUSIC && music.paused) music.play().catch(() => {});
}
spinButton.addEventListener('click', () => {
  spinButton.disabled = true;
  wheel.style.transform = 'rotate(1710deg)';
  const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 4400;
  setTimeout(() => { result.hidden = false; result.scrollIntoView({behavior:'smooth', block:'nearest'}); }, delay);
});
document.querySelector('#enter-party').addEventListener('click', () => {
  startPartyMusic();
  showPage(partyPage);
  if (!partyStarted) { partyStarted = true; initParty(); }
});
document.querySelector('#party-back').addEventListener('click', () => { music.pause(); showPage(videoPage); });
// If the browser blocks the first attempt, retry on the next party interaction.
document.querySelector('#blow-button').addEventListener('click', startPartyMusic);
document.querySelector('#cut-button').addEventListener('click', startPartyMusic);

function initParty() {
  const container = document.querySelector('#party-scene');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); }
  catch (_) { document.querySelector('#scene-error').hidden = false; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
  camera.position.set(0, 4.2, 14); camera.lookAt(0, 1.35, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xdab6bb, 2.2));
  const light = new THREE.DirectionalLight(0xffffff, 2.2); light.position.set(4, 8, 6); scene.add(light);
  const mat = c => new THREE.MeshStandardMaterial({color:c, roughness:.65});
  const white=mat(0xfffaf4), black=mat(0x37313a), blush=mat(0xf3aebb), pink=mat(0xe99aad), cream=mat(0xffeaca), gold=mat(0xe8be7a), flameMat=new THREE.MeshBasicMaterial({color:0xffc65a});
  function ball(parent, material, x,y,z,sx,sy,sz){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;}
  function cylinder(parent, material, radiusTop,radiusBottom,height,x,y,z){const m=new THREE.Mesh(new THREE.CylinderGeometry(radiusTop,radiusBottom,height,40),material);m.position.set(x,y,z);parent.add(m);return m;}
  const floor=cylinder(scene,mat(0xffe8e6),5.5,5.5,.12,0,-.12,0);
  function panda(x,z,scale){
    const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);scene.add(g);
    ball(g,black,0,.37,0,.6,.4,.4); ball(g,white,0,1.08,0,.78,.89,.55); ball(g,white,0,2.17,0,.8,.7,.57);
    ball(g,black,-.58,2.72,0,.27,.3,.2);ball(g,black,.58,2.72,0,.27,.3,.2);
    ball(g,black,-.33,2.22,.48,.23,.29,.12);ball(g,black,.33,2.22,.48,.23,.29,.12);
    ball(g,white,-.32,2.25,.59,.085,.10,.06);ball(g,white,.32,2.25,.59,.085,.10,.06);
    ball(g,black,-.31,2.25,.64,.043,.053,.03);ball(g,black,.34,2.25,.64,.043,.053,.03);
    ball(g,white,0,1.99,.54,.25,.18,.17);ball(g,black,0,2.06,.69,.10,.07,.05);
    ball(g,blush,-.57,1.99,.48,.10,.06,.04);ball(g,blush,.57,1.99,.48,.10,.06,.04);
    ball(g,black,-.45,.27,.32,.35,.25,.43);ball(g,black,.45,.27,.32,.35,.25,.43);
    const left=new THREE.Group(),right=new THREE.Group();left.position.set(-.64,1.55,0);right.position.set(.64,1.55,0);g.add(left,right);
    ball(left,black,-.25,-.30,0,.29,.55,.27);ball(right,black,.25,-.30,0,.29,.55,.27);
    return {g,left,right,base:g.position.y,phase:x*1.4};
  }
  const pandas=[panda(-3.25,-.5,.72),panda(3.25,-.5,.72),panda(0,-2.3,.60)];
  const cake=new THREE.Group();scene.add(cake);cake.position.z=1;
  cylinder(cake,white,1.65,1.7,.14,0,.07,0);const cakeBody=new THREE.Group();cake.add(cakeBody);cylinder(cakeBody,pink,1.43,1.43,.85,0,.54,0);cylinder(cakeBody,cream,1.45,1.45,.19,0,1.01,0);
  for(let i=0;i<24;i++){let a=i*Math.PI*2/24;ball(cakeBody,white,Math.cos(a)*1.36,1.02,Math.sin(a)*1.36,.14,.15,.14)}
  const flames=[];for(let i=0;i<5;i++){const a=i*Math.PI*2/5, x=Math.cos(a)*.65,z=Math.sin(a)*.65;cylinder(cakeBody,i%2?gold:blush,.055,.055,.48,x,1.34,z);const f=ball(cakeBody,flameMat,x,1.68,z,.065,.14,.065);flames.push(f)}
  let knife=null, cutStart=0, slices=null, splitStart=0, blowStart=null;
  const smoke = flames.map((flame) => {
    const material = new THREE.MeshBasicMaterial({color:0xd1bfc1, transparent:true, opacity:0, depthWrite:false});
    const puff = ball(cakeBody, material, flame.position.x, flame.position.y, flame.position.z, .08, .08, .08);
    puff.visible = false; return puff;
  });
  function makeSlices(){
    cakeBody.visible=false; knife.visible=false;
    const list=[];
    for(let i=0;i<4;i++){
      const start=i*Math.PI/2, group=new THREE.Group();
      const body=new THREE.Mesh(new THREE.CylinderGeometry(1.43,1.43,.85,32,1,false,start,Math.PI/2),pink);body.position.y=.54;group.add(body);
      const icing=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.45,.19,32,1,false,start,Math.PI/2),cream);icing.position.y=1.01;group.add(icing);
      for(let j=0;j<6;j++){const a=start+(j+.5)*Math.PI/12;ball(group,white,Math.sin(a)*1.36,1.02,Math.cos(a)*1.36,.14,.15,.14)}
      group.position.copy(cake.position);scene.add(group);list.push(group);
    }
    return list;
  } const blow=document.querySelector('#blow-button'),cut=document.querySelector('#cut-button'), instruction=document.querySelector('#party-instruction');
  blow.addEventListener('click',()=>{
    blow.hidden=true; blowStart=performance.now();
    instruction.textContent='Make a wish... ♡';
  });
  cut.addEventListener('click',()=>{cut.disabled=true;knife=new THREE.Group();const blade=new THREE.Mesh(new THREE.BoxGeometry(.12,1.35,.34),mat(0xc7cdd1));blade.position.y=-.45;knife.add(blade);const handle=new THREE.Mesh(new THREE.BoxGeometry(.16,.55,.25),mat(0xc67f91));handle.position.y=.5;knife.add(handle);knife.position.set(0,3.4,1);scene.add(knife);cutStart=performance.now();instruction.textContent='A little slice of happiness, just for you! ♡';});
  const resize=()=>{const w=container.clientWidth,h=container.clientHeight || container.parentElement.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
  container.style.height='100%';new ResizeObserver(resize).observe(container);resize();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animate(t){requestAnimationFrame(animate);if(partyPage.hidden)return;const time=t*.001;pandas.forEach((p,i)=>{let wave=reduced?0:Math.sin(time*2.5+p.phase);p.g.rotation.z=wave*.12;p.g.position.y=p.base+(reduced?0:Math.abs(Math.sin(time*2.5+p.phase))*.09);p.left.rotation.z=-.45+wave*.45;p.right.rotation.z=.45+wave*.45});if (blowStart !== null) {
      const elapsed=t-blowStart, duration=reduced?1:1300;
      flames.forEach((f,i)=>{
        const fade=Math.min(1,elapsed/(reduced?1:550));
        f.scale.set(.065*(1-fade), .14*(1-fade), .065*(1-fade));
        f.rotation.z=-fade*.8; f.visible=fade<1;
        const puff=smoke[i], rise=Math.max(0,Math.min(1,(elapsed-250)/duration));
        puff.visible=elapsed>=250 && rise<1;
        puff.position.y=1.68+rise*.62; puff.position.x=f.position.x+Math.sin(rise*5+i)*.09*rise;
        puff.scale.setScalar(.05+rise*.13); puff.material.opacity=.38*(1-rise);
      });
      if(elapsed>=duration+200 && cut.hidden){cut.hidden=false; instruction.textContent='Now let’s cut the cake! ♡';}
    } else { flames.forEach((f,i)=>{if(!reduced)f.scale.y=.12+Math.sin(time*8+i)*.025}); }
    if(knife){const progress=Math.min(1,(t-cutStart)/1600);knife.position.y=3.4-progress*1.6;knife.rotation.z=-.3+progress*.3;if(progress===1&&!slices){slices=makeSlices();splitStart=t;instruction.textContent='Three slices for our panda friends, and one for Debu! ♡';}}
    if(slices){
      const p=Math.min(1,(t-splitStart)/(reduced?1:2600)), eased=1-Math.pow(1-p,3);
      const targets=[[-3.25, .88, -.1],[3.25,.88,-.1],[0,.55,-1.85],[1.9,1.7,1.3]];
      slices.forEach((slice,i)=>{
        const [x,y,z]=targets[i];slice.position.set(x*eased,y*eased,1+(z-1)*eased);
        const scale=i===3 ? 1-eased*.35 : 1-eased*.82;slice.scale.setScalar(scale);
        if(i<3 && p>=1) slice.visible=false;
        if(i===3 && p>=1){
          const transform=Math.min(1,Math.max(0,(t-splitStart-(reduced?1:3300))/(reduced?1:800)));
          slice.position.y=y+(reduced?0:Math.sin(time*2)*.1);
          slice.rotation.y=reduced?0:Math.sin(time)*.12;
          slice.scale.setScalar(.65*(1-transform));
          const note=document.querySelector('#debu-note');
          if(transform>0){
            const pos=new THREE.Vector3(x,y+1,z).project(camera);
            const w=container.clientWidth, h=container.clientHeight;
            const halfWidth=Math.min(150,w*.41), halfHeight=Math.min(125,h*.4);
            note.style.left=`${Math.max(halfWidth,Math.min(w-halfWidth,(pos.x*.5+.5)*w))}px`;
            note.style.top=`${Math.max(halfHeight,Math.min(h-halfHeight,(-pos.y*.5+.5)*h))}px`;
            if(note.hidden) note.hidden=false;
          }
          if(transform>=1) slice.visible=false;
        }
      });
    }
    renderer.render(scene,camera)}requestAnimationFrame(animate);
}
