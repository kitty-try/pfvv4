const progress=document.getElementById('progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.topbar nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const filters=document.querySelectorAll('.filter'),pubs=document.querySelectorAll('.publication');filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;let count=0;pubs.forEach(p=>{const show=f==='all'||p.dataset.category===f;p.hidden=!show;if(show)count++});document.getElementById('pub-count').textContent=String(count).padStart(2,'0')+' RECORDS'}));

const avatar=document.getElementById('avatar-trigger');
if(avatar){avatar.addEventListener('click',()=>{avatar.classList.remove('is-active');void avatar.offsetWidth;avatar.classList.add('is-active');avatar.setAttribute('aria-pressed','true');window.setTimeout(()=>{avatar.classList.remove('is-active');avatar.setAttribute('aria-pressed','false')},2600)});}

// Advanced interactive 3D research globe: layered meridians, parallels, orbital rings,
// luminous data nodes, animated signal paths and pointer-driven rotation.
(function initResearchGlobe(){
 const canvas=document.getElementById('research-globe'); if(!canvas) return;
 const ctx=canvas.getContext('2d'); const stage=document.getElementById('globe-stage');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w=0,h=0,dpr=1,rotY=.42,rotX=-.18,drag=false,lastX=0,lastY=0,pulse=0,raf=0,time=0;
 const nodes=[],edges=[],stars=[]; const latN=26,lonN=52;
 for(let i=0;i<=latN;i++){const lat=-Math.PI/2+Math.PI*i/latN;for(let j=0;j<lonN;j++){const lon=2*Math.PI*j/lonN;nodes.push({x:Math.cos(lat)*Math.cos(lon),y:Math.sin(lat),z:Math.cos(lat)*Math.sin(lon),i,j,hot:(i*7+j*13)%47===0});}}
 const idx=(i,j)=>i*lonN+((j%lonN)+lonN)%lonN;
 for(let i=0;i<=latN;i++)for(let j=0;j<lonN;j++){edges.push([idx(i,j),idx(i,j+1),0]);if(i<latN)edges.push([idx(i,j),idx(i+1,j),1]);if(i<latN&&j%2===0)edges.push([idx(i,j),idx(i+1,j+1),2]);}
 for(let i=0;i<95;i++)stars.push({x:Math.random(),y:Math.random(),r:.35+Math.random()*1.05,a:.15+Math.random()*.45,phase:Math.random()*6.28});
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function resize(){const r=stage.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);}
 function project(p){const x=p.x*Math.cos(rotY)-p.z*Math.sin(rotY),z=p.x*Math.sin(rotY)+p.z*Math.cos(rotY),y=p.y;const yy=y*Math.cos(rotX)-z*Math.sin(rotX),zz=y*Math.sin(rotX)+z*Math.cos(rotX);const radius=Math.min(w*.335,h*.405);const perspective=3.6/(3.6-zz*.62);return{x:w/2+x*radius*perspective,y:h/2+yy*radius*perspective,z:zz,front:zz>-.24,scale:perspective};}
 function line(a,b,color,width=1){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
 function draw(){time+=.012;ctx.clearRect(0,0,w,h);
  // Ambient starfield and central aurora.
  for(const s of stars){ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(177,220,255,${s.a*(.65+.35*Math.sin(time+s.phase))})`;ctx.fill();}
  const radius=Math.min(w*.335,h*.405),aura=ctx.createRadialGradient(w/2,h/2,radius*.12,w/2,h/2,radius*1.42);aura.addColorStop(0,'rgba(80,255,220,.16)');aura.addColorStop(.42,'rgba(65,160,255,.12)');aura.addColorStop(.76,'rgba(161,105,255,.07)');aura.addColorStop(1,'rgba(5,10,30,0)');ctx.fillStyle=aura;ctx.fillRect(0,0,w,h);
  const projected=nodes.map(project);
  // Longitude/latitude mesh with depth-sensitive teal-to-violet color.
  for(const [a,b,type] of edges){const p=projected[a],q=projected[b];if(!p.front&&!q.front)continue;const depth=clamp((Math.max(p.z,q.z)+.24)/1.24,0,1);const alpha=.12+depth*.53;const hue=type===0?168:type===1?194:264;line(p,q,`hsla(${hue},95%,${type===2?73:67}%,${alpha*(type===2?.55:1)})`,type===2?.55:.8);}
  // Animated great-circle orbital paths, tilted around the globe.
  for(let k=0;k<3;k++){ctx.save();ctx.translate(w/2,h/2);ctx.rotate([-.42,.68,1.12][k]+Math.sin(time*.35+k)*.035);ctx.beginPath();ctx.ellipse(0,0,radius*(1.19+k*.075),radius*(.27+k*.025),0,0,Math.PI*2);ctx.strokeStyle=['rgba(103,255,215,.34)','rgba(103,185,255,.25)','rgba(190,130,255,.24)'][k];ctx.lineWidth=1;ctx.stroke();const angle=time*(.55+k*.17)+k*2;ctx.beginPath();ctx.arc(Math.cos(angle)*radius*(1.19+k*.075),Math.sin(angle)*radius*(.27+k*.025),2.5,0,Math.PI*2);ctx.fillStyle=['#75ffe0','#7bdcff','#c3a0ff'][k];ctx.shadowBlur=15;ctx.shadowColor=ctx.fillStyle;ctx.fill();ctx.restore();}
  // Hotspots and subtle data connections.
  const hot=projected.filter((p,i)=>nodes[i].hot&&p.front);hot.forEach((p,i)=>{const r=2.1+Math.sin(time*2+i)*.7;ctx.beginPath();ctx.arc(p.x,p.y,r+3,0,Math.PI*2);ctx.strokeStyle='rgba(255,205,132,.34)';ctx.lineWidth=.7;ctx.stroke();ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fillStyle='#ffe0a2';ctx.shadowBlur=12;ctx.shadowColor='#ffc978';ctx.fill();ctx.shadowBlur=0;if(i>0&&i%3===0)line(hot[i-1],p,'rgba(255,208,140,.2)',.65);});
  // Signal wave expands from center when globe is clicked/tapped.
  if(pulse>0){ctx.beginPath();ctx.arc(w/2,h/2,radius*(.2+(1-pulse)*1.35),0,Math.PI*2);ctx.strokeStyle=`rgba(117,255,220,${pulse*.75})`;ctx.lineWidth=2.2;ctx.shadowBlur=18;ctx.shadowColor='#75ffe0';ctx.stroke();ctx.shadowBlur=0;pulse=Math.max(0,pulse-.009);}
  // Glass-like equatorial highlight.
  ctx.beginPath();ctx.ellipse(w/2,h/2,radius*.99,radius*.23,Math.sin(rotX)*.22,Math.PI,Math.PI*2);ctx.strokeStyle='rgba(210,246,255,.19)';ctx.lineWidth=1.1;ctx.stroke();
 }
 function animate(){if(!drag&&!reduced)rotY+=.0018;draw();if(!reduced||pulse>0)raf=requestAnimationFrame(animate);else raf=0;}
 function start(){if(!raf)animate();}function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 const ro=new ResizeObserver(resize);ro.observe(stage);resize();start();
 canvas.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;rotY+=(e.clientX-lastX)*.008;rotX=clamp(rotX+(e.clientY-lastY)*.006,-1.05,1.05);lastX=e.clientX;lastY=e.clientY;if(reduced)draw()});
 canvas.addEventListener('pointerup',()=>{drag=false});canvas.addEventListener('pointercancel',()=>{drag=false});canvas.addEventListener('click',()=>{pulse=1;start()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
})();
