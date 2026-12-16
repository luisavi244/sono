const wave=document.querySelector('.wave');
for(let i=0;i<23;i++){
 const bar=document.createElement('i');
 bar.style.height=`${15+49*Math.abs(Math.cos(i*.69))}%`;
 bar.style.animationDelay=`-${i*.23}s`;
 wave.append(bar);
}
const video=document.querySelector('video'),play=document.querySelector('#play');
video.controls=false;play.hidden=false;
function start(){video.controls=true;play.hidden=true;video.play().catch(()=>{play.hidden=false})}
play.onclick=start;
video.addEventListener('click',()=>{if(!video.controls)start()});
video.onended=()=>{play.hidden=false;video.controls=false};
fetch('https://api.github.com/repos/luisavi244/Sono-Releases/releases/latest').then(r=>r.json()).then(data=>{
 const apk=data.assets.find(a=>a.name==='Sono.apk');
 if(apk&&/^v\d+\.\d+\.\d+$/.test(data.tag_name))document.querySelector('#version').textContent=`· ${data.tag_name} · ${(apk.size/1048576).toFixed(1)} MB`;
}).catch(()=>{});
