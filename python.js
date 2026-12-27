(function(){const code=$('#pyCode'),out=$('#pyOut'),run=$('#pyRun'),stop=$('#pyStop');let w=null;
const src=`importScripts('https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.js');
const ready=loadPyodide();
onmessage=async e=>{try{const py=await ready,lines=e.data.input.split('\\n');let n=0;
py.setStdin({stdin:()=>n<lines.length?lines[n++]:undefined});py.setStdout({batched:s=>postMessage({t:s+'\\n'})});py.setStderr({batched:s=>postMessage({t:s+'\\n'})});
const g=py.globals.get('dict')();await py.runPythonAsync(e.data.code,{globals:g});postMessage({done:1});}catch(err){postMessage({t:String(err.message||err),done:1});}};`;
function end(){run.disabled=false;stop.disabled=true;}
function kill(){if(w){w.terminate();w=null;}end();}
run.onclick=()=>{out.textContent='Chal raha hai…\n';let first=true;run.disabled=true;stop.disabled=false;
if(!w){w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));}
const put=t=>{if(first){out.textContent='';first=false;}out.textContent=(out.textContent+t).slice(-20000);};
w.onmessage=e=>{if(e.data.t)put(e.data.t);if(e.data.done){if(first)put('(koi output nahi)');end();}};
w.onerror=()=>{put('Python load nahi hua. Internet check karein.');kill();};
w.postMessage({code:code.value,input:$('#pyInput').value});};
stop.onclick=()=>{kill();out.textContent+='\nRoka gaya.';};
$$('.py-ex').forEach(b=>b.onclick=()=>code.value=b.dataset.code);code.value=$('.py-ex').dataset.code;})();
