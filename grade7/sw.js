const files=["./", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest", "./audio/G7-D-Full.mp3", "./audio/G7-B-Full.mp3", "./audio/G7-B-Listening1.mp3", "./audio/G7-D-Listening1.mp3", "./audio/G7-A-Listening2.mp3", "./audio/G7-C-Full.mp3", "./audio/G7-B-Listening2.mp3", "./audio/G7-D-Listening2.mp3", "./audio/G7-E-Full.mp3", "./audio/G7-E-Listening1.mp3", "./audio/G7-C-Listening2.mp3", "./audio/G7-E-Listening2.mp3", "./audio/G7-A-Listening1.mp3", "./audio/G7-C-Listening1.mp3", "./audio/G7-A-Full.mp3", "./assets/C2.png", "./assets/A4.png", "./assets/D6.png", "./assets/C3.png", "./assets/C5.png", "./assets/B4.png", "./assets/E6.png", "./assets/B3.png", "./assets/E1.png", "./assets/E5.png", "./assets/D4.png", "./assets/B1.png", "./assets/A0.png", "./assets/A2.png", "./assets/E3.png", "./assets/E2.png", "./assets/A1.png", "./assets/C6.png", "./assets/D5.png", "./assets/A5.png", "./assets/C4.png", "./assets/B5.png", "./assets/C1.png", "./assets/E4.png", "./assets/E0.png", "./assets/D2.png", "./assets/A6.png", "./assets/A3.png", "./assets/B2.png", "./assets/B0.png", "./assets/B6.png", "./assets/D3.png", "./assets/D1.png", "./assets/C0.png", "./assets/D0.png", "./pdf/EQ7_Model_C_Student.pdf", "./pdf/EQ7_Model_A_Student.pdf", "./pdf/EQ7_Model_E_Student.pdf", "./pdf/EQ7_Model_D_Student.pdf", "./pdf/EQ7_Model_B_Student.pdf"];
const id='eq7-v20-20261218-02'
const hashes={"./icon-192.png": "5f983aaa25c370437d914ac296a075919b8a55db2b3582484cf9a1cd4593ad47", "./icon-512.png": "90c81c8a4d1a859d6104e6ce06fa7943183792e23a1e4b8fb9f479cdd707b2c0", "./index.html": "fe5b9e0e2c9500f590ed043d923213ae53cd7acabb42b186c3c5b3e898a61381", "./manifest.webmanifest": "fae1722b1d9f4b46166efd9e812a647561a401a6220b46b2e6f71cd6dffa3ec1", "./audio/G7-D-Full.mp3": "91ef38d90df5a132d20326f20405129dfde57132e7e36974f67c82d58b0b6460", "./audio/G7-B-Full.mp3": "e6a9c2c2d3891078ddee71804f87e21e7fba71faf2bcce7c5422293c7c5207e2", "./audio/G7-B-Listening1.mp3": "53581ec591cb4e24185c817ef5fb132b829ff02a536ab1fff209e443367cf300", "./audio/G7-D-Listening1.mp3": "e721deb1d72196163bb0a220fa687e1624a67a43c01d8afd0337915686150c21", "./audio/G7-A-Listening2.mp3": "b68c7dbbae73ff26364bc822522fdf2969d7064dab734c7fc7baabcb760be887", "./audio/G7-C-Full.mp3": "148c5b2d3e4a004ae31004ddf1e43bb7f4e29e710d0efcfd5a60da3adfc7ebcd", "./audio/G7-B-Listening2.mp3": "a1148ada84e60d9593dcb085fb83b113bcc2fa9f257314ef78664ddd09e8cc5e", "./audio/G7-D-Listening2.mp3": "4f1adfe1969030190419a36cff38697e4813f5eb73ae219078006b68dfeee20c", "./audio/G7-E-Full.mp3": "5a2c2b710e0262281cfa51cc1238a0c22baec2ca074109388865e7299baf058b", "./audio/G7-E-Listening1.mp3": "a534d8007ebe3de463b3eb927b7c19b4892609ffc318f66b80c33d711c243789", "./audio/G7-C-Listening2.mp3": "8ba5e7100f569b542955ba4b44cb871ca1984b909a66358620bf68cf0355e6dd", "./audio/G7-E-Listening2.mp3": "cf42fe7b0449a551eced619de00baafe389fb8f2b950bef42abec84f81ebf1cf", "./audio/G7-A-Listening1.mp3": "d9e999b83807a04a690b6dc2bfba8d608574f66f8feb86f16ef2ba3fe740c4e9", "./audio/G7-C-Listening1.mp3": "74570551c86cca1d3c7e78fe750b4d86d78b788f108b6e956751bf5bfbcf51e1", "./audio/G7-A-Full.mp3": "79b1edf22644fa0bf38c004e21eba7b043c51a5c57aa0fdd36d74004d1da528a", "./assets/C2.png": "ab0a467b0fe3ba58a04bf5ee958da3ef01cdfe730f9386d286d002c7a6d0e969", "./assets/A4.png": "fcdfd2422113802628965e77db34b21361fe559a5966d70c455cb20c81c593e4", "./assets/D6.png": "2cdd24870a54e99d3fd6abd1c2f57ae22d53efa714c275a701369f3677e02df7", "./assets/C3.png": "65875f1a9b6bd472884e2c0c2958826c3b23e37e1084b4d7feddba3e7bb779bc", "./assets/C5.png": "6563fb77cd8d4a2e79789200b20b1bb2ab6ebf544f3f3280c4046e0df49ac405", "./assets/B4.png": "edb2935f033f6f1522b4e2cba895b6d3bc7e105e8a594d03dbb0fcf904b346bb", "./assets/E6.png": "479fd44fbacf716118a925b801f275239357263a0cdf181a49fd4a4f65a7139e", "./assets/B3.png": "e4661e80f06d150c531743a93dd6a6204e85fb4f19e863018ffa7c48788446cd", "./assets/E1.png": "3bada43158e5f3864106afd5bdb8c8412242834faf9fc2a4d0768136704cb075", "./assets/E5.png": "17d6e2d0f482b2ca5bdfbf3666de72a1b61682435e2fca695a72e5cd91b90ed9", "./assets/D4.png": "3bfb537b2f4962481870364a53d2f874da1b8fc1e6b0b60a37841da56ef1e7a2", "./assets/B1.png": "529aebfbe99cb32d157471c37fb5cfff5dbd285b9273ee136535504d18fabc7d", "./assets/A0.png": "0be7ad31607745690e090e32e3f6d6a8fcc0f86edeb05662b329a9c1909f8441", "./assets/A2.png": "0f4ec5aaa5cc38ecd6cf5b1818785cbd6de4d08891f89e07885e91dd03ba55ff", "./assets/E3.png": "3f0d6b0e61a40f20ce6a0c66bf1e528b28c89d0d1a7618fa6be9ee6e086f448e", "./assets/E2.png": "a57dbfd848ed79570d2fce67bcd04c737a9fba644df498d4caf4635984aae6e3", "./assets/A1.png": "c647153b4f8cbbb44ea81ab7f405d5ef45785da8d2357644868499948685b706", "./assets/C6.png": "775a8ca1cba4585d10538179972acec84e7c108c3b06feb823420bdc3d287cc4", "./assets/D5.png": "964dfd7c8f6ffd24b141ae1add70032469d6f3a261b0781e70af7d0398722f8b", "./assets/A5.png": "70ec9d8bcce8807e262cc50c29c4f26c5eebdde19bc606dfe24dd331178716fa", "./assets/C4.png": "27cbcf4ec6f1858e909f688bdeae1f0267d6cea3256b1964b8aa34ddd886222a", "./assets/B5.png": "68293dd7ff452032bc95f0e6da569478c63e8f97a0d85f399115333b4d396954", "./assets/C1.png": "5b12f949360a72cc50603dfb36edc421cc53b09eeebe4036590b23b9a7c36ca1", "./assets/E4.png": "e3887ed068134a1badc1ae05590fdba5d62fdb410eed7ebc80d0863c773fda3a", "./assets/E0.png": "76e863117ce75198f7b184772e19f41875e3fa7014cbc432ac635ee34d429d7c", "./assets/D2.png": "f519812a34bbda491eb3272d33bfed5911b6f5c4358088577623581d0fc7b476", "./assets/A6.png": "925a310e3815521530b16a7137775d4145f7b3c366667cfd35f1df21b6f5f042", "./assets/A3.png": "bdcb7bf6b2f5a9ebadb7f28ddb19b4fc479da3f6305336c8b9b8c3239db44037", "./assets/B2.png": "7c0b8389c34249b554381e0b382420e0b1cdb1b0537a16978ebbaf5836f52787", "./assets/B0.png": "61ad579687465aa955c542ef54463d2b6dcd3c6fea644c4f924d559a024574ce", "./assets/B6.png": "70cec5c26dafe99f4788e9104797f94730f70e91ecbc53d9cac0895b330a974f", "./assets/D3.png": "d3eb2657c8e89452ed63f9a2dd19d045f55e30a046eee724e2828a9bbd0999c0", "./assets/D1.png": "d85e246d6da71dac2ec818da51126478d7f98a952f78ef90cc03206d7d2a6719", "./assets/C0.png": "4795f3f85472b5b37c3ea696009ce4a07dac3e21f39efa10a67dfb8db4f6af63", "./assets/D0.png": "525e865965ac27b377007a8de9e889ced874c8dc4f459b8640ac2809c3eb1212", "./pdf/EQ7_Model_C_Student.pdf": "9ac5f8e69894177c07b7d9c12b70bcbf540dab4503e78e936c21aedae1473e69", "./pdf/EQ7_Model_A_Student.pdf": "7c99bb58272a6e45e8c98434d230f6079b39897fdd9b506fe5f732f86162790a", "./pdf/EQ7_Model_E_Student.pdf": "6ccf9d1d472d1a9d799417e2e664e8ea728644f4cfaa882570947463eef837f3", "./pdf/EQ7_Model_D_Student.pdf": "f18b2249ae0ab6b3ee86c497fc7452e69d7617dd6af589cce06cd3604c9fcf91", "./pdf/EQ7_Model_B_Student.pdf": "959260f3b30865254005c717ffbc7a561597ba27634dd01a7b6ea653fa974d60"}
async function installAll(){
 const c=await caches.open(id),q=Object.keys(hashes)
 let n=0
 async function job(){
  while(q.length){
   const url=q.shift()
   if(!(await c.match(url))){
    for(let i=0;i<3;i++){
     try{
      const r=await fetch(url+(i?'?eq7retry='+i:''),{cache:'reload'})
      if(r.status!==200)throw Error(url)
      const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('')
      if(hash!==hashes[url])throw Error(url)
      await c.put(url,r);break
     }catch(err){if(i===2)throw err;await new Promise(r=>setTimeout(r,800*(i+1)))}
    }
   }
   n++
   for(const client of await clients.matchAll({includeUncontrolled:true}))if(client.url.startsWith(self.registration.scope))client.postMessage({eq7:'progress',n})
  }
 }
 await Promise.all(Array.from({length:4},job))
 await c.put('./',await c.match('./index.html'))
 await self.skipWaiting()
}
self.addEventListener('install',e=>e.waitUntil(installAll()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith((async()=>{
 const r=await (await caches.open(id)).match(e.request,{ignoreSearch:true})
 if(!r)return fetch(e.request)
 const q=e.request.headers.get('range')
 if(!q)return r
 const a=/^bytes=(\d+)-(\d*)$/.exec(q),b=await r.blob()
 if(!a||+a[1]>=b.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}})
 const start=+a[1],end=a[2]?Math.min(+a[2],b.size-1):b.size-1
 return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+b.size,'Content-Length':end-start+1,'Content-Type':b.type,'Accept-Ranges':'bytes'}})
 })())
})
