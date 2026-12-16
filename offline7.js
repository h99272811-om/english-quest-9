const cache='eq9-separate',files=["./offline-template.txt","./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest", "./assets/02-4.jpg", "./assets/02-5.jpg", "./assets/04-5.jpg", "./assets/04-7.jpg", "./assets/01-7.jpg", "./assets/03-7.jpg", "./assets/03-3.jpg", "./assets/02-1.jpg", "./assets/01-5.jpg", "./assets/05-3.jpg", "./assets/04-3.jpg", "./assets/02-2.jpg", "./assets/04-1.jpg", "./assets/02-3.jpg", "./assets/05-2.jpg", "./assets/01-3.jpg", "./assets/04-2.jpg", "./assets/01-4.jpg", "./assets/05-7.jpg", "./assets/03-1.jpg", "./assets/05-6.jpg", "./assets/01-6.jpg", "./assets/04-6.jpg", "./assets/05-1.jpg", "./assets/05-5.jpg", "./assets/03-5.jpg", "./assets/02-7.jpg", "./assets/05-4.jpg", "./assets/03-4.jpg", "./assets/01-1.jpg", "./assets/03-6.jpg", "./assets/01-2.jpg", "./assets/03-2.jpg", "./assets/04-4.jpg", "./assets/02-6.jpg", "./pdf/English_Quest_9_Model_04.pdf", "./pdf/English_Quest_9_Model_02.pdf", "./pdf/English_Quest_9_Model_01.pdf", "./pdf/English_Quest_9_Model_05.pdf", "./pdf/English_Quest_9_Model_03.pdf", "./assets/04-2.mp3", "./assets/03-1.mp3", "./assets/02-2.mp3", "./assets/04-1.mp3", "./assets/02-1.mp3", "./assets/05-1.mp3", "./assets/01-1.mp3", "./assets/05-2.mp3", "./assets/03-2.mp3", "./assets/01-2.mp3"];
const sizes={"./offline-template.txt": 201413, "./icon-192.png": 8480, "./icon-512.png": 12211, "./index.html": 161090, "./manifest.webmanifest": 417, "./assets/02-4.jpg": 465654, "./assets/02-5.jpg": 439221, "./assets/04-5.jpg": 447909, "./assets/04-7.jpg": 158401, "./assets/01-7.jpg": 158598, "./assets/03-7.jpg": 167510, "./assets/03-3.jpg": 268938, "./assets/02-1.jpg": 359781, "./assets/01-5.jpg": 425072, "./assets/05-3.jpg": 282824, "./assets/04-3.jpg": 257423, "./assets/02-2.jpg": 210916, "./assets/04-1.jpg": 378192, "./assets/02-3.jpg": 259358, "./assets/05-2.jpg": 228076, "./assets/01-3.jpg": 254551, "./assets/04-2.jpg": 214588, "./assets/01-4.jpg": 423092, "./assets/05-7.jpg": 141971, "./assets/03-1.jpg": 363106, "./assets/05-6.jpg": 139032, "./assets/01-6.jpg": 150765, "./assets/04-6.jpg": 155333, "./assets/05-1.jpg": 372715, "./assets/05-5.jpg": 452972, "./assets/03-5.jpg": 446025, "./assets/02-7.jpg": 158642, "./assets/05-4.jpg": 435408, "./assets/03-4.jpg": 440858, "./assets/01-1.jpg": 329485, "./assets/03-6.jpg": 160940, "./assets/01-2.jpg": 226695, "./assets/03-2.jpg": 231180, "./assets/04-4.jpg": 450807, "./assets/02-6.jpg": 151360, "./pdf/English_Quest_9_Model_04.pdf": 943002, "./pdf/English_Quest_9_Model_02.pdf": 1278726, "./pdf/English_Quest_9_Model_01.pdf": 676687, "./pdf/English_Quest_9_Model_05.pdf": 943295, "./pdf/English_Quest_9_Model_03.pdf": 1019528, "./assets/04-2.mp3": 2798657, "./assets/03-1.mp3": 3243617, "./assets/02-2.mp3": 3010337, "./assets/04-1.mp3": 3391073, "./assets/02-1.mp3": 3183425, "./assets/05-1.mp3": 3284225, "./assets/01-1.mp3": 3244769, "./assets/05-2.mp3": 3020129, "./assets/03-2.mp3": 2805569, "./assets/01-2.mp3": 2923937};
async function fill(){
 const c=await caches.open(cache),queue=files.slice(),missing=[];
 let count=0,done=0;
 async function update(failed){
  for(const w of await clients.matchAll({includeUncontrolled:true})){
   if(w.url.startsWith(self.registration.scope))w.postMessage({cache,count,done,total:files.length,failed})
  }
 }
 async function save(path){
  let prev=await c.match(path);
  if(prev&&prev.status===200&&(await prev.blob()).size===sizes[path])return;
  for(let attempt=0;attempt<4;attempt++){
   try{
    const isAudio=path.endsWith('.mp3');
    const r=await fetch(path+(attempt>1?'?retry='+attempt:''),{cache:'reload'}).catch(()=>null);
    if(!r?.ok&&!isAudio)throw Error('HTTP '+r?.status);
    let bytes=r?.ok?await r.arrayBuffer().catch(()=>new ArrayBuffer(0)):new ArrayBuffer(0);
    if(bytes.byteLength!==sizes[path]&&isAudio){
      const chunks=await Promise.all([0,1,2].map(async j=>{
       const part=await fetch('./parts/'+path.split('/').pop()+'.'+j,{cache:'reload'});
       if(!part.ok)throw Error('HTTP '+part.status);
       return part.arrayBuffer()
      }));
      bytes=await new Blob(chunks).arrayBuffer()
    }
    if(bytes.byteLength!==sizes[path])throw Error(bytes.byteLength+' / '+sizes[path]);
    await c.put(path,new Response(bytes,{headers:{'Content-Type':isAudio?'audio/mpeg':r.headers.get('Content-Type')||'application/octet-stream','Content-Length':String(bytes.byteLength)}}));
    return;
   }catch(err){if(attempt===3){missing.push(path);await update(path.split('/').pop()+' '+err.message);return}await new Promise(ok=>setTimeout(ok,500*(attempt+1)))}
  }
 }
 async function work(){
  while(queue.length){
   const path=queue.shift();await save(path);
   if(missing.includes(path))continue;
   if(path.endsWith('.mp3'))count++;
   done++;await update()
  }
 }
 await Promise.all(Array.from({length:5},work))
 if(missing.length){throw Error(missing.join(','))}
 await c.put('./',await c.match('./index.html'))
}
self.oninstall=e=>e.waitUntil(fill().then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(clients.claim())
self.onmessage=e=>{if(e.data.action==='repair-audio')e.waitUntil(fill().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))}
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
