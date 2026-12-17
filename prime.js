/* ===== Aman Bajpai Official — Prime membership (UPI + unlock + tools) =====
   CONFIG: yahan sirf ye 5 cheezein badalni hain. */
const PRIME={UPI:'jayshreeramjixs@axl',NAME:'Aman Bajpai',EMAIL:'ab9738136@gmail.com',OFFER:299,REGULAR:1196};

/* ---- small sha256 (works on file:// and http) ---- */
function sha256(s){
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const b=[...new TextEncoder().encode(s)],l=b.length*8;b.push(0x80);while(b.length%64!==56)b.push(0);
  for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const R=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<b.length;o+=64){const w=new Array(64);for(let i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
    for(let i=16;i<64;i++){const s0=R(w[i-15],7)^R(w[i-15],18)^(w[i-15]>>>3),s1=R(w[i-2],17)^R(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
    let [a,c,d,e,f,g,h,k]=H;
    for(let i=0;i<64;i++){const S1=R(f,6)^R(f,11)^R(f,25),ch=(f&g)^(~f&h),t1=(k+S1+ch+K[i]+w[i])|0,S0=R(a,2)^R(a,13)^R(a,22),mj=(a&c)^(a&d)^(c&d),t2=(S0+mj)|0;k=h;h=g;g=f;f=(e+t1)|0;e=d;d=c;c=a;a=(t1+t2)|0;}
    H=[(H[0]+a)|0,(H[1]+c)|0,(H[2]+d)|0,(H[3]+e)|0,(H[4]+f)|0,(H[5]+g)|0,(H[6]+h)|0,(H[7]+k)|0];}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
const isPrime=()=>store.get('ab-prime')==='1';
function tryUnlock(raw){const c=String(raw||'').trim().toUpperCase().replace(/\s+/g,'');if(!/^PRIME-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c))return false;
  if(PRIME_CODE_HASHES.includes(sha256(c))){store.set('ab-prime','1');return true;}return false;}
const price=()=>Date.now()<OFFER_END?PRIME.OFFER:PRIME.REGULAR;
const rupee=n=>'₹'+n.toLocaleString('en-IN');

/* ---- Prime badge in the header on every page ---- */
(function(){if(!isPrime())return;const j=$('.join-btn');if(j){j.href='prime.html';j.innerHTML='<svg class="ic"><use href="#i-crown"/></svg>PRIME ✓';}})();

/* ---- membership.html: UPI payment + unlock ---- */
(function(){const box=$('#payBox');if(!box)return;
  const am=price(),link='upi://pay?pa='+PRIME.UPI+'&pn='+encodeURIComponent(PRIME.NAME)+'&am='+am+'&cu=INR&tn='+encodeURIComponent('Prime Membership');
  $('#upiId').textContent=PRIME.UPI;$('#payAmt').textContent=rupee(am);$('#upiPay').href=link;
  $('#upiQr').src='assets/upi-qr-'+am+'.png';
  $('#copyUpi').onclick=async()=>{try{await navigator.clipboard.writeText(PRIME.UPI);}catch(e){const t=document.createElement('textarea');t.value=PRIME.UPI;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();}$('#copyUpi').textContent='Copied ✓';setTimeout(()=>$('#copyUpi').textContent='Copy UPI ID',1800);};
  $('#utrBtn').onclick=()=>{const n=$('#mName').value.trim(),p=$('#mPhone').value.trim(),u=$('#mUtr').value.trim(),o=$('#utrOut');
    if(!n||!/^[0-9+ ]{10,14}$/.test(p)||!/^\d{12}$/.test(u)){o.textContent='Naam, 10-digit phone aur 12-digit UTR / Transaction ID daalein.';return;}
    o.textContent='Email app khul raha hai…';
    location.href='mailto:'+PRIME.EMAIL+'?subject='+encodeURIComponent('Prime payment done - UTR '+u)+'&body='+encodeURIComponent('Hello Aman,\nMaine Prime membership ke liye '+rupee(am)+' UPI se pay kiya hai.\nName: '+n+'\nPhone: '+p+'\nUTR / Transaction ID: '+u+'\nUPI ID: '+PRIME.UPI+'\n\nKripya mujhe Prime unlock code bhejein.');};
  const st=$('#unlockState');
  function paint(){if(isPrime()){st.innerHTML='<b>✅ Prime unlocked.</b> <a class="text-link" href="prime.html">Prime Zone kholein →</a>';}}
  $('#unlockBtn').onclick=()=>{const m=$('#unlockMsg');if(tryUnlock($('#unlockCode').value)){m.textContent='';paint();location.href='prime.html';}else m.textContent='Code galat hai. Email me mila hua PRIME-XXXX-XXXX code daalein.';};
  paint();})();

/* ---- prime.html: gate + tools ---- */
(function(){const app=$('#primeApp');if(!app)return;
  const lock=$('#primeLock');
  if(!isPrime()){lock.hidden=false;app.hidden=true;
    $('#lockUnlock').onclick=()=>{if(tryUnlock($('#lockCode').value))location.reload();else $('#lockMsg').textContent='Code galat hai.';};return;}
  lock.hidden=true;app.hidden=false;
  const LS=(k,d)=>{try{return JSON.parse(store.get(k))??d}catch(e){return d}},SV=(k,v)=>store.set(k,JSON.stringify(v));
  /* tabs */
  $$('.ptab').forEach(b=>b.onclick=()=>{$$('.ptab').forEach(x=>x.classList.toggle('active',x===b));$$('.ppane').forEach(p=>p.hidden=p.id!=='pane-'+b.dataset.p);});
  /* member card */
  const mn=$('#cardName'),cd=$('#cardView');let me=LS('ab-p-member',{});
  if(!me.id){me.id='AB-'+Math.random().toString(36).slice(2,8).toUpperCase();me.since=new Date().toISOString().slice(0,10);SV('ab-p-member',me);}
  function paintCard(){cd.innerHTML='<div class="pcard"><small>AMAN BAJPAI OFFICIAL</small><b>PRIME MEMBER</b><div class="pc-name">'+esc(me.name||'Your name')+'</div><span>ID '+me.id+' · since '+me.since+'</span></div>';}
  mn.value=me.name||'';mn.oninput=()=>{me.name=mn.value.slice(0,40);SV('ab-p-member',me);paintCard();};paintCard();
  $('#cardPrint').onclick=()=>print();
  /* exam countdown */
  const ed=$('#examDate'),en=$('#examName'),eo=$('#examOut');let ex=LS('ab-p-exam',{});ed.value=ex.d||'';en.value=ex.n||'';
  function paintExam(){if(!ex.d){eo.textContent='Exam date chunein.';return;}const dd=Math.ceil((new Date(ex.d+'T00:00:00')-new Date().setHours(0,0,0,0))/864e5);
    eo.innerHTML=dd>0?'<b>'+dd+'</b> din baaki'+(ex.n?' — '+esc(ex.n):'')+' · ~'+Math.ceil(dd/7)+' hafte':dd===0?'<b>Aaj exam hai — best of luck!</b>':'Exam ki date nikal chuki hai.';}
  ed.onchange=en.oninput=()=>{ex={d:ed.value,n:en.value.slice(0,40)};SV('ab-p-exam',ex);paintExam();};paintExam();
  /* planner */
  const pl=$('#planList');let tasks=LS('ab-p-plan',[]);
  function paintPlan(){pl.innerHTML=tasks.map((t,i)=>'<li class="'+(t.done?'done':'')+'"><label><input type="checkbox" data-i="'+i+'" '+(t.done?'checked':'')+'> '+esc(t.t)+'</label><button type="button" data-x="'+i+'" aria-label="Delete">✕</button></li>').join('')||'<li class="muted">Koi task nahi. Upar se add karein.</li>';
    const d=tasks.filter(t=>t.done).length;$('#planStat').textContent=tasks.length?d+' / '+tasks.length+' complete ('+Math.round(d/tasks.length*100)+'%)':'';}
  $('#planAdd').onclick=()=>{const v=$('#planIn').value.trim();if(!v)return;tasks.push({t:v.slice(0,80),done:false});$('#planIn').value='';SV('ab-p-plan',tasks);paintPlan();};
  $('#planIn').onkeydown=e=>{if(e.key==='Enter')$('#planAdd').click();};
  pl.onclick=e=>{const c=e.target.dataset;if(c.i!==undefined){tasks[c.i].done=e.target.checked;}else if(c.x!==undefined){tasks.splice(c.x,1);}else return;SV('ab-p-plan',tasks);paintPlan();};
  $('#planClear').onclick=()=>{tasks=tasks.filter(t=>!t.done);SV('ab-p-plan',tasks);paintPlan();};paintPlan();
  /* focus timer */
  let fs=25*60,ft=null;const fo=$('#focusOut');const fp=()=>{fo.textContent=String(Math.floor(fs/60)).padStart(2,'0')+':'+String(fs%60).padStart(2,'0');};
  $('#focusStart').onclick=()=>{if(ft)return;ft=setInterval(()=>{fs--;fp();if(fs<=0){clearInterval(ft);ft=null;fs=25*60;fp();let n=LS('ab-p-focus',0)+1;SV('ab-p-focus',n);$('#focusCnt').textContent=n;alert('Focus session complete! 5 minute break lein.');}},1000);};
  $('#focusStop').onclick=()=>{clearInterval(ft);ft=null;};$('#focusReset').onclick=()=>{clearInterval(ft);ft=null;fs=25*60;fp();};fp();$('#focusCnt').textContent=LS('ab-p-focus',0);
  /* trading journal (education) */
  const jt=$('#jBody');let jr=LS('ab-p-journal',[]);
  function paintJ(){jt.innerHTML=jr.map((r,i)=>'<tr><td>'+esc(r.d)+'</td><td>'+esc(r.s)+'</td><td>'+r.b+'</td><td>'+r.x+'</td><td>'+r.q+'</td><td class="'+(r.p>=0?'pos':'neg')+'">'+r.p.toFixed(2)+'</td><td><button type="button" data-j="'+i+'">✕</button></td></tr>').join('');
    const tot=jr.reduce((a,r)=>a+r.p,0),w=jr.filter(r=>r.p>0).length;$('#jStat').textContent=jr.length?jr.length+' trades · win rate '+Math.round(w/jr.length*100)+'% · total P&L '+tot.toFixed(2):'Abhi koi entry nahi.';}
  $('#jAdd').onclick=()=>{const s=$('#jSym').value.trim().toUpperCase(),b=parseFloat($('#jBuy').value),x=parseFloat($('#jSell').value),q=parseFloat($('#jQty').value),sd=$('#jSide').value;
    if(!s||[b,x,q].some(n=>isNaN(n)||n<=0)){$('#jMsg').textContent='Symbol, buy, sell aur quantity sahi daalein.';return;}$('#jMsg').textContent='';
    jr.push({d:new Date().toISOString().slice(0,10),s:s.slice(0,16),b,x,q,p:(sd==='long'?x-b:b-x)*q});SV('ab-p-journal',jr);paintJ();['jSym','jBuy','jSell','jQty'].forEach(i=>$('#'+i).value='');};
  jt.onclick=e=>{if(e.target.dataset.j!==undefined){jr.splice(e.target.dataset.j,1);SV('ab-p-journal',jr);paintJ();}};
  $('#jCsv').onclick=()=>{const csv='Date,Symbol,Buy,Sell,Qty,PnL\n'+jr.map(r=>[r.d,r.s,r.b,r.x,r.q,r.p.toFixed(2)].join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='trading-journal.csv';a.click();};paintJ();
  /* prompts: copy */
  $$('[data-copy]').forEach(b=>b.onclick=async()=>{const t=b.parentElement.querySelector('p').textContent;try{await navigator.clipboard.writeText(t);}catch(e){}b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy',1500);});
  /* mock test */
  const MT=[['x² − 5x + 6 = 0 ke roots?',['2 aur 3','−2 aur −3','1 aur 6','−1 aur 6'],0],['sin 30° ka maan?',['1','1/2','√3/2','0'],1],['Ek vastu 10 m/s se 5 s chale to doori?',['2 m','15 m','50 m','100 m'],2],['Ohm ka niyam?',['V = IR','V = I/R','I = VR','R = VI'],0],['SI me bal ki ikai?',['Joule','Watt','Newton','Pascal'],2],['H₂O me hydrogen ka anupaat (mass) lagbhag?',['1:8','2:1','1:1','1:16'],0],['d/dx (x³) = ?',['x²','3x²','3x','x³/3'],1],['Ek tribhuj ke teen kon ka yog?',['90°','180°','270°','360°'],1],['Python me list banane ka syntax?',['(1,2)','{1,2}','[1,2]','<1,2>'],2],['₹2000 par 10% saalana sadharan byaj, 2 saal?',['₹200','₹400','₹420','₹220'],1],['log₁₀ 1000 = ?',['2','3','10','100'],1],['Ek vritt ki trijya 7 cm, kshetrafal (π=22/7)?',['44 cm²','154 cm²','22 cm²','49 cm²'],1],['Prakash ki gati lagbhag?',['3×10⁸ m/s','3×10⁶ m/s','3×10⁵ m/s','3×10¹⁰ m/s'],0],['pH 7 ka matlab?',['Amliya','Kshariya','Udasin','Lavan nahi'],2],['2⁵ = ?',['10','25','32','64'],2]];
  const mq=$('#mtQ'),mo=$('#mtOut');let mt=null,ms=0,ans=[];
  function mtRender(){mq.innerHTML=MT.map((q,i)=>'<div class="mtq"><b>'+(i+1)+'. '+esc(q[0])+'</b>'+q[1].map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'</div>').join('');}
  function mtEnd(){clearInterval(mt);mt=null;let s=0;const res=MT.map((q,i)=>{const v=document.querySelector('input[name=q'+i+']:checked');const ok=v&&+v.value===q[2];if(ok)s++;return (ok?'✅ ':'❌ ')+(i+1)+'. '+q[1][q[2]];});
    mo.innerHTML='<b>Score: '+s+' / '+MT.length+' ('+Math.round(s/MT.length*100)+'%)</b><br>'+res.map(esc).join('<br>');mq.querySelectorAll('input').forEach(i=>i.disabled=true);$('#mtSubmit').hidden=true;$('#mtStart').hidden=false;}
  $('#mtStart').onclick=()=>{mtRender();mo.textContent='';ms=15*60;$('#mtSubmit').hidden=false;$('#mtStart').hidden=true;const tk=()=>{$('#mtTime').textContent=String(Math.floor(ms/60)).padStart(2,'0')+':'+String(ms%60).padStart(2,'0');};tk();mt=setInterval(()=>{ms--;tk();if(ms<=0)mtEnd();},1000);};
  $('#mtSubmit').onclick=mtEnd;
  /* position size / SIP extras */
  $('#sipGo').onclick=()=>{const p=parseFloat($('#sipP').value),r=parseFloat($('#sipR').value)/1200,n=parseFloat($('#sipY').value)*12,o=$('#sipOut');if([p,r,n].some(x=>isNaN(x)||x<=0)){o.textContent='Sahi numbers daalein.';return;}
    const fv=p*((Math.pow(1+r,n)-1)/r)*(1+r),inv=p*n;o.textContent='Lagaya: '+rupee(Math.round(inv))+' → anumaanit value: '+rupee(Math.round(fv))+' (sirf udaharan, guarantee nahi)';};
  $('#primeLogout').onclick=()=>{if(confirm('Is browser se Prime lock karna hai? Dobara unlock code lagana padega.')){try{localStorage.removeItem('ab-prime')}catch(e){}location.reload();}};
})();
