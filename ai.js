(function(){const f=$('#chatForm'),i=$('#chatIn'),log=$('#chatLog'),note=$('#chatNote'),btn=$('#chatSend'),history=[];
if(!AI_ENDPOINT){note.textContent='AI Mode abhi chalu nahi hua hai. Jaldi aa raha hai.';i.disabled=btn.disabled=true;return;}
function add(who,text){const d=document.createElement('div');d.className='msg '+who;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;}
f.onsubmit=async e=>{e.preventDefault();const q=i.value.trim();if(!q||btn.disabled)return;add('user',q);i.value='';btn.disabled=true;const w=add('bot','Soch raha hoon…');
history.push({role:'user',text:q});
try{const r=await fetch(AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({history:history.slice(-9)})});const j=await r.json();if(!r.ok||!j.reply)throw new Error(j.error||'Error');w.textContent=j.reply;history.push({role:'model',text:j.reply});}
catch(err){history.pop();i.value=q;w.textContent='Jawab nahi mil paya ('+err.message+'). Thodi der baad dobara try karein.';}
btn.disabled=false;log.scrollTop=log.scrollHeight;};
i.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit();}};})();
