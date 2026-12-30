'use strict';
(() => {
  const canvas = document.getElementById('forest-canvas');
  const ctx = canvas.getContext('2d');
  const terrain = document.createElement('canvas');
  terrain.width = 960; terrain.height = 560;
  const g = terrain.getContext('2d');
  const map = document.getElementById('world');
  const dialog = document.getElementById('place-dialog');
  const content = document.getElementById('dialog-content');
  const quick = document.getElementById('quick-view');
  const toggle = document.getElementById('quick-toggle');
  const navigation = new ForestNavigation(960, 560);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sites = {
    about: { x: 224, y: 225, label: 'cabin' },
    projects: { x: 713, y: 225, label: 'lab' },
    experience: { x: 713, y: 452, label: 'station' },
    contact: { x: 246, y: 440, label: 'mailbox' }
  };
  const visited = new Set();
  const player = { x: 480, y: 303, direction: 'down', walking: false };
  const keys = new Set();
  let destination = null;
  let route = [];
  let lastTime = 0;
  let activeSite = null;
  let frame = 0;
  let seed = 82;
  function random() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function rect(x, y, w, h, color) { g.fillStyle = color; g.fillRect(x, y, w, h); }
  function tree(x, y, scale = 1, variant = 0) {
    const trunkX = Math.round(x), trunkY = Math.round(y);
    for (const [dx, dy, width, height] of [[-24,-27,48,30],[-19,-43,38,44],[-11,-53,22,50],[-4,-3,8,21]]) {
      navigation.add(trunkX + dx * scale, trunkY + dy * scale, width * scale, height * scale, 'tree');
    }
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(scale, scale);
    rect(-19, 10, 42, 10, '#254c3b33');
    rect(-4, -3, 8, 21, '#665844'); rect(0, -3, 4, 21, '#4c4936');
    const colors = variant ? ['#244c3c', '#326247', '#457c53'] : ['#204637', '#2d5c42', '#3c7350'];
    rect(-24, -27, 48, 30, colors[0]); rect(-19, -43, 38, 44, colors[0]); rect(-11, -53, 22, 50, colors[0]);
    rect(-21, -31, 34, 26, colors[1]); rect(-15, -45, 27, 24, colors[1]); rect(-8, -51, 14, 16, colors[1]);
    rect(-18, -32, 12, 12, colors[2]); rect(-11, -43, 10, 12, colors[2]); rect(-4, -49, 7, 7, colors[2]);
    rect(14, -22, 7, 17, '#193f32'); g.restore();
  }
  function roof(x, y, width, color, shade) {
    for (let row = 0; row < 8; row++) rect(x - row * 7, y + row * 6, width + row * 14, 6, row % 2 ? shade : color);
    rect(x - 49, y + 48, width + 98, 6, '#3c4434');
  }
  function windowAt(x, y, warm = true) {
    rect(x - 3, y - 3, 30, 31, '#4f5944'); rect(x, y, 24, 24, warm ? '#e9c478' : '#acd6cc');
    rect(x + 10, y, 4, 24, '#647564'); rect(x, y + 10, 24, 4, '#647564');
    rect(x + 3, y + 3, 6, 5, warm ? '#fff1b2' : '#d8ebe1');
  }
  function sign(x, y, text) {
    navigation.add(x - 23, y - 5, 58, 32, 'sign');
    rect(x + 4, y + 12, 4, 15, '#76664a'); rect(x - 21, y - 2, 56, 18, '#655d43'); rect(x - 23, y - 5, 56, 18, '#e8d9aa');
    g.fillStyle = '#3e5340'; g.font = 'bold 8px monospace'; g.textAlign = 'center'; g.fillText(text, x + 5, y + 7);
  }
  function flower(x, y, color) {
    rect(x, y, 2, 6, '#527b44'); rect(x - 2, y - 2, 6, 4, color); rect(x, y - 4, 2, 8, color); rect(x, y - 1, 2, 2, '#e7d197');
  }
  function drawTerrain() {
    rect(0, 0, 960, 560, '#7fa66d');
    for (let i = 0; i < 1800; i++) {
      const x = Math.floor(random() * 240) * 4, y = Math.floor(random() * 140) * 4;
      rect(x, y, random() > .7 ? 8 : 3, 3, random() > .5 ? '#749d63' : '#8baf76');
    }
    // The paths meet at the player's clearing.
    g.strokeStyle = '#688955'; g.lineWidth = 62; g.lineJoin = 'miter';
    const paths = [[[224, 195], [224, 285], [480, 285], [480, 560]], [[713, 195], [713, 285], [480, 285]], [[246, 420], [246, 365], [480, 365]], [[713, 450], [600, 450], [600, 365], [480, 365]]];
    paths.forEach(points => { g.beginPath(); points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); });
    g.strokeStyle = '#d5c28c'; g.lineWidth = 48;
    paths.forEach(points => { g.beginPath(); points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); });
    for (let i = 0; i < 170; i++) {
      let x = Math.round(random() * 960), y = Math.round(random() * 560);
      if (g.getImageData(x, y, 1, 1).data[0] === 213) rect(x, y, 3, 2, '#bba779');
    }
    // Pond with stepped banks and lily pads.
    rect(415, 66, 135, 100, '#638859'); rect(400, 82, 166, 67, '#638859');
    navigation.add(415, 66, 135, 100, 'pond'); navigation.add(400, 82, 166, 67, 'pond');
    rect(421, 74, 123, 84, '#6fa69a'); rect(407, 88, 153, 54, '#6fa69a');
    rect(427, 80, 111, 73, '#79b3a5'); rect(414, 94, 139, 43, '#79b3a5');
    [[429,98,23],[487,87,28],[512,122,26],[452,138,18]].forEach(([x,y,w]) => rect(x,y,w,2,'#a8cfc0'));
    rect(432, 117, 14, 8, '#467a53'); rect(436, 113, 10, 4, '#467a53'); flower(440,117,'#e6b0ad');
    rect(520, 101, 15, 8, '#467a53');
    // A bench, books, and a small telescope: personal places to pause.
    rect(583, 116, 50, 7, '#8d7049'); rect(583, 128, 50, 7, '#b39561'); rect(587, 135, 4, 12, '#5d6044'); rect(625, 135, 4, 12, '#5d6044');
    rect(598, 119, 11, 7, '#f3e3b9'); rect(598, 118, 11, 2, '#bc7150');
    navigation.add(583, 116, 50, 31, 'bench');
    // Tree line, with irregular clearings.
    for (let y = 30; y < 570; y += 45) {
      for (let x = 14; x < 990; x += 44) {
        const edge = x < 105 || x > 860 || y < 55 || y > 519;
        const grove = (x > 290 && x < 381 && y < 225) || (x > 552 && x < 620 && y > 160 && y < 200) || (x > 310 && x < 405 && y > 430);
        if ((edge || grove) && !(x > 440 && x < 520 && y > 490)) tree(x + random() * 18, y + random() * 12, .9 + random() * .25, random() > .55);
      }
    }
    // Cabin: warm terracotta roof, log walls, a lit window.
    rect(151, 184, 155, 21, '#3b5c3e55'); rect(163, 127, 123, 70, '#ba9867');
    for (let y = 132; y < 195; y += 12) rect(163, y, 123, 3, '#a48258');
    rect(249, 75, 16, 40, '#757362'); rect(246, 72, 22, 7, '#96907b');
    roof(201, 79, 47, '#ae654b', '#96583f');
    windowAt(174, 147); windowAt(248, 147);
    rect(211, 153, 27, 44, '#635841'); rect(215, 158, 18, 23, '#7e7250'); rect(231, 176, 3, 3, '#e9d094');
    rect(202, 196, 45, 7, '#ab9b77'); rect(197, 203, 55, 6, '#bfaf83');
    navigation.add(152, 75, 145, 122, 'cabin');
    rect(146, 182, 12, 15, '#ac7555'); flower(151,178,'#f0d4ab'); flower(155,177,'#f0d4ab');
    // Laboratory: greenhouse roof and a tiny data display.
    rect(636, 185, 157, 21, '#3b5c3e55'); rect(648, 131, 132, 67, '#e4d9ad');
    roof(689, 82, 50, '#51796b', '#42695c');
    rect(666, 102, 24, 14, '#a3c6b2'); rect(695, 90, 25, 25, '#a3c6b2'); rect(725, 102, 26, 14, '#a3c6b2');
    windowAt(658, 148, false); windowAt(746, 148, false);
    rect(701, 151, 27, 47, '#566d5b'); rect(706, 157, 17, 20, '#9cc6b5'); rect(718, 183, 3, 3, '#e9d094');
    rect(692, 198, 46, 8, '#b5b38b');
    rect(773, 77, 5, 49, '#606b58'); rect(763, 73, 24, 5, '#c5cfb2'); rect(766, 69, 18, 4, '#c5cfb2');
    navigation.add(640, 73, 149, 125, 'laboratory');
    // Railway and station: Mexico to Germany, with a stationary little train.
    rect(570, 465, 271, 31, '#718159');
    for (let x = 574; x < 839; x += 19) rect(x, 465, 9, 31, '#826e4d');
    rect(570, 469, 271, 4, '#c0bd9a'); rect(570, 487, 271, 4, '#c0bd9a');
    rect(631, 409, 168, 18, '#3b5c3e55'); rect(647, 356, 134, 57, '#d2bb85');
    roof(681, 309, 64, '#b27851', '#986345');
    windowAt(657, 368); windowAt(748, 368);
    rect(704, 372, 23, 41, '#71634a'); rect(709, 376, 13, 20, '#b6c9a6'); rect(638, 414, 153, 8, '#a29470');
    rect(700, 334, 27, 20, '#e8dfb7');
    g.fillStyle = '#3c5948'; g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.fillText('MEX ↔ DE', 714, 348);
    rect(754, 442, 66, 30, '#3b6a5c'); rect(763, 434, 43, 9, '#3b6a5c'); rect(760, 445, 17, 12, '#bbd4b9'); rect(783, 445, 17, 12, '#bbd4b9'); rect(807, 445, 9, 12, '#bbd4b9');
    rect(762, 469, 11, 8, '#344a3c'); rect(802, 469, 11, 8, '#344a3c');
    navigation.add(632, 309, 164, 104, 'station'); navigation.add(754, 434, 66, 43, 'train');
    // Mailbox and the little writing garden.
    rect(213, 393, 65, 10, '#36553844'); rect(240, 364, 8, 41, '#7f6548');
    rect(221, 343, 48, 28, '#b76a4e'); rect(227, 337, 35, 7, '#cb815d'); rect(225, 347, 38, 4, '#d6976d');
    rect(232, 352, 23, 13, '#f1dfb5'); rect(234, 354, 19, 2, '#be9169'); rect(263, 331, 4, 20, '#e2c18b'); rect(267, 331, 13, 7, '#e2c18b');
    navigation.add(221, 337, 48, 34, 'mailbox'); navigation.add(240, 364, 8, 41, 'mailbox');
    sign(175, 392, 'HELLO!');
    // A tent and campfire in the central clearing.
    g.save(); g.translate(-420, -84);
    rect(567, 404, 43, 5, '#3b5c3e44');
    for (let i = 0; i < 7; i++) rect(585 - i * 3, 374 + i * 4, 5 + i * 6, 4, '#d8b674');
    for (let i = 0; i < 7; i++) rect(590, 374 + i * 4, 4 + i * 3, 4, '#b88e58');
    rect(577, 389, 13, 13, '#626744');
    g.restore();
    [[531,410],[543,410],[537,421],[526,420]].forEach(([x,y])=>rect(x,y,7,5,'#9c9c7a'));
    rect(532,410,13,10,'#bf8152'); rect(537,404,5,12,'#e9b56b');
    navigation.add(144, 290, 47, 30, 'tent'); navigation.add(526, 404, 24, 22, 'campfire');
    // Handfuls of flowers, mushrooms and stepping stones.
    for (let i = 0; i < 95; i++) {
      const x = 108 + Math.floor(random() * 740), y = 70 + Math.floor(random() * 430);
      const pixel = g.getImageData(x, y, 1, 1).data;
      if (pixel[0] === 127 || pixel[0] === 139 || pixel[0] === 116) flower(x,y,['#f0d9a2','#e0af92','#d8dcbc'][i%3]);
    }
    [[134,245],[817,267],[318,338],[365,191],[141,442]].forEach(([x,y])=>{rect(x,y,9,5,'#b8b69a');rect(x+2,y-3,5,3,'#ceccb0');navigation.add(x,y-3,9,8,'rock');});
    [[128,322],[833,403],[372,493]].forEach(([x,y])=>{rect(x,y,4,8,'#e8d4a0');rect(x-4,y-4,12,5,'#b96f53');rect(x-1,y-4,3,2,'#f1ddad');});
    // Direction post at the crossroads.
    rect(529, 273, 5, 36, '#796d4c'); rect(509, 274, 48, 11, '#e5d2a2'); rect(518, 288, 37, 10, '#b49260');
    g.fillStyle = '#59744b'; g.fillRect(512,277,24,2); g.fillRect(527,291,22,2);
    navigation.add(509, 274, 48, 35, 'sign');
  }
  drawTerrain();
  navigation.build();

  function drawPlayer(time) {
    const x = Math.round(player.x), y = Math.round(player.y);
    const stride = player.walking && !reducedMotion ? Math.floor(time / 120) % 2 : 0;
    ctx.fillStyle = '#254b3c44'; ctx.fillRect(x - 9, y + 9, 19, 5);
    const pixel = (dx,dy,w,h,color) => {ctx.fillStyle=color;ctx.fillRect(x+dx,y+dy,w,h);};
    pixel(-6,4,5,8 + stride*2,'#304d43'); pixel(2,4,5,10-stride*2,'#304d43');
    pixel(-9,-8,18,14,'#e3ba75'); pixel(-6,-10,12,14,'#d9ae65');
    pixel(5,-7,7,12,'#69806b'); pixel(-12,-5,4,11,'#d8aa7d'); pixel(9,-4,3,10,'#d8aa7d');
    pixel(-7,-23,14,15,'#d8aa7d'); pixel(-8,-25,16,7,'#344438'); pixel(-9,-20,4,6,'#344438');
    if(player.direction !== 'up'){pixel(-3,-16,2,2,'#344438');pixel(4,-16,2,2,'#344438');}
    else pixel(-5,-20,12,9,'#344438');
    pixel(-7,12+stride*2,6,3,'#233c34');pixel(2,14-stride*2,6,3,'#233c34');
  }
  function move(dx,dy) {
    const moved = navigation.move(player, dx, dy);
    if(dx || dy) { player.direction = Math.abs(dx)>Math.abs(dy) ? (dx>0?'right':'left') : (dy>0?'down':'up'); map.classList.add('has-moved'); }
    return moved;
  }
  function labelFor(id) {return translations[document.documentElement.lang][sites[id].label];}
  function renderDialog() {
    if(!activeSite) return;
    document.getElementById('dialog-title').textContent = labelFor(activeSite);
    const clone = document.getElementById(activeSite).cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    content.replaceChildren(clone);
    document.getElementById('close-dialog').setAttribute('aria-label', translations[document.documentElement.lang].backToMap);
  }
  function openSite(id) {
    activeSite=id; visited.add(id);
    document.getElementById('visited-count').textContent = visited.size;
    document.querySelectorAll(`[data-destination="${id}"]`).forEach(el=>el.classList.add('visited'));
    document.getElementById('map-status').textContent = `${translations[document.documentElement.lang].arrival} ${labelFor(id)}`;
    renderDialog(); keys.clear(); route=[]; destination=null; player.walking=false;
    if(!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    document.getElementById('close-dialog').focus();
  }
  function visit(id) {
    destination=id; keys.clear(); map.classList.add('has-moved');
    const site=sites[id];
    route=navigation.route(player,site);
    if(!route.length) {destination=null;openSite(id);return;}
    // Reduced motion opens the content without teleporting the character.
    if(reducedMotion) {route=[];destination=null;openSite(id);return;}
  }
  document.querySelectorAll('[data-destination]').forEach(button=>button.addEventListener('click',()=>visit(button.dataset.destination)));
  document.querySelectorAll('header nav a').forEach(link=>link.addEventListener('click',event=>{
    if(!quick.hidden) return;
    const id=link.hash.slice(1); if(sites[id]){event.preventDefault();openSite(id);}
  }));
  document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{activeSite=null;document.body.classList.remove('dialog-open');map.focus({preventScroll:true});});
  toggle.addEventListener('click',()=>{
    quick.hidden=!quick.hidden;
    toggle.setAttribute('aria-expanded',String(!quick.hidden));
    toggle.querySelector('span').textContent=translations[document.documentElement.lang][quick.hidden?'quickView':'hideQuick'];
    if(!quick.hidden) quick.scrollIntoView({behavior:reducedMotion?'instant':'smooth'});
  });
  document.addEventListener('portfolio:language',()=>{
    toggle.querySelector('span').textContent=translations[document.documentElement.lang][quick.hidden?'quickView':'hideQuick'];
    renderDialog();
  });
  const movementKeys=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'];
  map.addEventListener('keydown',event=>{
    if(event.target!==map) return;
    const key=event.key.length===1?event.key.toLowerCase():event.key;
    if(movementKeys.includes(key)&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();keys.add(key);route=[];destination=null;}
    if(event.key==='Enter'){
      const closest=Object.keys(sites).sort((a,b)=>Math.hypot(player.x-sites[a].x,player.y-sites[a].y)-Math.hypot(player.x-sites[b].x,player.y-sites[b].y))[0];
      if(Math.hypot(player.x-sites[closest].x,player.y-sites[closest].y)<72&&navigation.clear(player,sites[closest])){event.preventDefault();openSite(closest);}
    }
  });
  document.addEventListener('keyup',event=>keys.delete(event.key.length===1?event.key.toLowerCase():event.key));
  map.addEventListener('blur',()=>keys.clear());
  window.addEventListener('blur',()=>{keys.clear();lastTime=0;});
  document.addEventListener('visibilitychange',()=>{keys.clear();lastTime=0;});
  canvas.addEventListener('pointerdown',()=>map.focus({preventScroll:true}));
  function animate(time) {
    const delta=Math.min((time-lastTime)/1000 || 0,.04);lastTime=time;
    player.walking=false;
    if(!dialog.open){
      let dx=(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0);
      let dy=(keys.has('ArrowDown')||keys.has('s')?1:0)-(keys.has('ArrowUp')||keys.has('w')?1:0);
      if(dx||dy){const length=Math.hypot(dx,dy);player.walking=move(dx/length*delta*130,dy/length*delta*130);}
      else if(route.length){
        const next=route[0],x=next.x-player.x,y=next.y-player.y,distance=Math.hypot(x,y),step=delta*620;
        const travel=Math.min(distance,step);
        if(distance<.1) route.shift();
        else {
          const target={x:player.x+x/distance*travel,y:player.y+y/distance*travel};
          if(!navigation.clear(player,target)){route=[];destination=null;}
          else {player.walking=move(target.x-player.x,target.y-player.y);if(Math.hypot(next.x-player.x,next.y-player.y)<.1)route.shift();}
        }
        if(!route.length&&destination){const id=destination;destination=null;openSite(id);}
      }
    }
    // Static scenery is cached; only the small character and fireflies animate.
    ctx.imageSmoothingEnabled=false;ctx.drawImage(terrain,0,0);drawPlayer(time);
    if(!reducedMotion){
      [[367,240],[608,278],[340,399],[818,194],[154,300]].forEach(([x,y],i)=>{
        ctx.globalAlpha=.3+Math.sin(time/1000+i*2)*.25;ctx.fillStyle='#fff0b5';ctx.fillRect(Math.round(x+Math.sin(time/2100+i)*6),Math.round(y+Math.cos(time/1700+i)*5),3,3);
      });ctx.globalAlpha=1;
    }
    frame=requestAnimationFrame(animate);
  }
  frame=requestAnimationFrame(animate);
  window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));
  window.addEventListener('pageshow',event=>{if(event.persisted){lastTime=0;frame=requestAnimationFrame(animate);}});
})();
