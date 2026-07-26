const tools=[
{name:"Instagram Downloader",cat:"downloader",icon:"◎",desc:"Download public Instagram media.",type:"external"},
{name:"TikTok Downloader",cat:"downloader",icon:"♪",desc:"Download TikTok videos and media.",type:"external"},
{name:"YouTube Downloader",cat:"downloader",icon:"▶",desc:"Download YouTube videos and audio.",type:"external"},
{name:"iPhone Quick Chat",cat:"creative",icon:"▣",desc:"Create custom iPhone-style chat screenshots.",type:"iqc"},
{name:"Windows Quotes",cat:"creative",icon:"▦",desc:"Create quotes with a Windows-style design.",type:"quotes"},
{name:"QR Generator",cat:"creative",icon:"▥",desc:"Generate QR codes for text, links and WiFi.",type:"qr"},
{name:"Meme Generator",cat:"creative",icon:"☻",desc:"Create simple memes with custom text.",type:"meme"},
{name:"Random Name Picker",cat:"creative",icon:"⚄",desc:"Pick a random name from a list.",type:"random"},
{name:"Calculator",cat:"utility",icon:"＋",desc:"A simple everyday calculator.",type:"calculator"},
{name:"Password Generator",cat:"utility",icon:"⌁",desc:"Generate strong random passwords.",type:"password"},
{name:"Age Calculator",cat:"utility",icon:"⌛",desc:"Calculate your exact age.",type:"age"},
{name:"Unit Converter",cat:"utility",icon:"⇄",desc:"Convert common units quickly.",type:"unit"},
{name:"Countdown Timer",cat:"utility",icon:"◷",desc:"Create a countdown timer.",type:"countdown"},
{name:"Stopwatch",cat:"utility",icon:"◉",desc:"Track time with a simple stopwatch.",type:"stopwatch"},
{name:"Percentage Calculator",cat:"utility",icon:"%",desc:"Calculate percentages easily.",type:"percentage"},
{name:"Remove Background",cat:"image",icon:"✧",desc:"Remove image backgrounds.",type:"external"},
{name:"Image Enhancer",cat:"image",icon:"✦",desc:"Improve and enhance your images.",type:"external"},
{name:"Image Compressor",cat:"image",icon:"◈",desc:"Reduce image file size in your browser.",type:"compress"},
{name:"Image Resizer",cat:"image",icon:"⤢",desc:"Resize images to any dimension.",type:"resize"},
{name:"Image Converter",cat:"image",icon:"⇩",desc:"Convert images between formats.",type:"convert"},
{name:"Text to Speech",cat:"productivity",icon:"◖",desc:"Turn written text into spoken audio.",type:"speech"},
{name:"Word Counter",cat:"productivity",icon:"T",desc:"Count words, characters and lines.",type:"words"},
{name:"Text Formatter",cat:"productivity",icon:"Aa",desc:"Change text case and formatting.",type:"format"},
{name:"Notes",cat:"productivity",icon:"✎",desc:"Write and save notes locally.",type:"notes"},
{name:"To-Do List",cat:"productivity",icon:"✓",desc:"Manage your daily tasks.",type:"todo"}
];

const grid=document.getElementById("toolsGrid"), search=document.getElementById("searchInput"), empty=document.getElementById("empty");
let category="all";

function render(){
 const q=search.value.toLowerCase().trim();
 const filtered=tools.filter(t=>(category==="all"||t.cat===category)&&(t.name+" "+t.desc).toLowerCase().includes(q));
 grid.innerHTML=filtered.map(t=>`<article class="tool-card"><div class="tool-icon">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><div class="tool-bottom"><span class="tag">${t.cat.toUpperCase()}</span><button class="open" onclick="openTool('${t.type}','${t.name}')">Open →</button></div></article>`).join("");
 empty.style.display=filtered.length?"none":"block";
}
render();

document.querySelectorAll("#categories button").forEach(b=>b.onclick=()=>{document.querySelectorAll("#categories button").forEach(x=>x.classList.remove("active"));b.classList.add("active");category=b.dataset.category;render()});
search.oninput=render;

const modal=document.getElementById("modal"), content=document.getElementById("toolContent");
document.getElementById("closeModal").onclick=()=>modal.classList.remove("show");
modal.onclick=e=>{if(e.target===modal)modal.classList.remove("show")};

function openTool(type,name){
 if(type==="external"){
 const views={
  "Instagram Downloader":`<h2>Instagram Downloader</h2><p>Paste a public Instagram URL.</p><div class="tool-form"><input id="socialUrl" placeholder="https://www.instagram.com/..."><button class="tool-action" onclick="openDownloader()">Open Download Helper</button><div id="downloadResult" class="result">Use public content only and respect copyright rules.</div></div>`,
  "TikTok Downloader":`<h2>TikTok Downloader</h2><p>Paste a public TikTok URL.</p><div class="tool-form"><input id="socialUrl" placeholder="https://www.tiktok.com/..."><button class="tool-action" onclick="openDownloader()">Open Download Helper</button><div id="downloadResult" class="result">Use public content only and respect copyright rules.</div></div>`,
  "YouTube Downloader":`<h2>YouTube Downloader</h2><p>Paste a YouTube URL.</p><div class="tool-form"><input id="socialUrl" placeholder="https://www.youtube.com/watch?v=..."><button class="tool-action" onclick="openDownloader()">Open Download Helper</button><div id="downloadResult" class="result">Use content you have permission to download.</div></div>`,
  "Remove Background":`<h2>Remove Background</h2><p>Remove a simple solid-color background in your browser.</p><div class="tool-form"><input id="bgFile" type="file" accept="image/*"><div class="row"><input id="bgTolerance" type="number" value="35" min="1" max="150"><input id="bgColor" type="color" value="#ffffff"></div><button class="tool-action" onclick="removeBackground()">Remove Background</button><div id="bgResult" class="result">Best for mostly solid backgrounds.</div></div>`,
  "Image Enhancer":`<h2>Image Enhancer</h2><p>Improve brightness, contrast and saturation locally.</p><div class="tool-form"><input id="enhanceFile" type="file" accept="image/*"><label>Brightness <input id="brightness" type="range" min="50" max="160" value="110"></label><label>Contrast <input id="contrast" type="range" min="50" max="180" value="115"></label><button class="tool-action" onclick="enhanceImage()">Enhance Image</button><div id="enhanceResult" class="result">No cloud API required.</div></div>`
 };
 content.innerHTML=`<div class="tool-view">${views[name]||`<h2>${name}</h2><div class="result">Tool unavailable.</div>`}</div>`;
 return modal.classList.add("show")
}
 const views={
  iqc:`<h2>iPhone Quick Chat</h2><p>Create a custom chat preview.</p><div class="tool-form"><input id="iqcName" placeholder="Contact name"><textarea id="iqcText" placeholder="Message"></textarea><button class="tool-action" onclick="showResult('Chat preview created for '+document.getElementById('iqcName').value+'\\n\\n“'+document.getElementById('iqcText').value+'”')">Generate Preview</button></div>`,
  quotes:`<h2>Windows Quotes</h2><p>Create a quote card text.</p><div class="tool-form"><textarea id="quoteText" placeholder="Write your quote..."></textarea><input id="quoteAuthor" placeholder="Author"><button class="tool-action" onclick="showResult('“'+document.getElementById('quoteText').value+'”\\n\\n— '+document.getElementById('quoteAuthor').value)">Generate Quote</button></div>`,
  qr:`<h2>QR Generator</h2><p>Generate a QR code from text or a URL.</p><div class="tool-form"><input id="qrText" placeholder="https://example.com"><button class="tool-action" onclick="makeQR()">Generate QR</button><div id="qrResult"></div></div>`,
  meme:`<h2>Meme Generator</h2><p>Create a simple text meme.</p><div class="tool-form"><input id="mTop" placeholder="Top text"><input id="mBottom" placeholder="Bottom text"><button class="tool-action" onclick="showResult(document.getElementById('mTop').value+'\\n\\n'+document.getElementById('mBottom').value)">Create Meme Text</button></div>`,
  random:`<h2>Random Name Picker</h2><p>Enter names separated by commas or new lines.</p><div class="tool-form"><textarea id="names" placeholder="Bintang, Adit, Raka"></textarea><button class="tool-action" onclick="pickName()">Pick Random Name</button><div id="pickResult"></div></div>`,
  calculator:`<h2>Calculator</h2><p>Calculate basic mathematical expressions.</p><div class="tool-form"><input id="calc" placeholder="Example: (25*4)+10"><button class="tool-action" onclick="calculate()">Calculate</button><div id="calcResult"></div></div>`,
  password:`<h2>Password Generator</h2><p>Generate a random secure password.</p><div class="tool-form"><input id="passLength" type="number" value="16" min="4" max="100"><label class="check"><input id="symbols" type="checkbox" checked> Include symbols</label><button class="tool-action" onclick="generatePassword()">Generate Password</button><div id="passResult"></div></div>`,
  age:`<h2>Age Calculator</h2><p>Calculate your age from your date of birth.</p><div class="tool-form"><input id="birth" type="date"><button class="tool-action" onclick="calcAge()">Calculate Age</button><div id="ageResult"></div></div>`,
  unit:`<h2>Unit Converter</h2><p>Convert common length units.</p><div class="tool-form"><div class="row"><input id="unitVal" type="number" placeholder="Value"><select id="unitFrom"><option>m</option><option>km</option><option>cm</option><option>ft</option><option>in</option></select></div><select id="unitTo"><option>m</option><option>km</option><option>cm</option><option>ft</option><option>in</option></select><button class="tool-action" onclick="convertUnit()">Convert</button><div id="unitResult"></div></div>`,
  countdown:`<h2>Countdown Timer</h2><p>Set a countdown in seconds.</p><div class="tool-form"><input id="seconds" type="number" placeholder="Seconds"><button class="tool-action" onclick="startCountdown()">Start Countdown</button><div id="countResult" class="big-result">00:00</div></div>`,
  stopwatch:`<h2>Stopwatch</h2><p>Track elapsed time.</p><div class="tool-form"><div id="stopResult" class="big-result">00:00:00</div><div class="row"><button class="tool-action" onclick="startStopwatch()">Start</button><button class="tool-action" onclick="stopStopwatch()">Stop</button></div></div>`,
  percentage:`<h2>Percentage Calculator</h2><p>Calculate what percentage one number is of another.</p><div class="tool-form"><div class="row"><input id="p1" type="number" placeholder="Value"><input id="p2" type="number" placeholder="Total"></div><button class="tool-action" onclick="calcPercent()">Calculate</button><div id="percentResult"></div></div>`,
  compress:`<h2>Image Compressor</h2><p>Compress an image locally in your browser.</p><div class="tool-form"><input id="compressFile" type="file" accept="image/*"><input id="quality" type="range" min="10" max="100" value="70"><button class="tool-action" onclick="compressImage()">Compress Image</button><div id="compressResult"></div></div>`,
  resize:`<h2>Image Resizer</h2><p>Resize an image in your browser.</p><div class="tool-form"><input id="resizeFile" type="file" accept="image/*"><div class="row"><input id="width" type="number" placeholder="Width"><input id="height" type="number" placeholder="Height"></div><button class="tool-action" onclick="resizeImage()">Resize Image</button><div id="resizeResult"></div></div>`,
  convert:`<h2>Image Converter</h2><p>Convert an image to PNG, JPEG or WebP.</p><div class="tool-form"><input id="convertFile" type="file" accept="image/*"><select id="format"><option value="image/png">PNG</option><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option></select><button class="tool-action" onclick="convertImage()">Convert Image</button><div id="convertResult"></div></div>`,
  speech:`<h2>Text to Speech</h2><p>Turn text into spoken audio.</p><div class="tool-form"><textarea id="speechText" placeholder="Type something..."></textarea><select id="voiceRate"><option value="1">Normal speed</option><option value=".7">Slow</option><option value="1.4">Fast</option></select><button class="tool-action" onclick="speak()">Speak</button></div>`,
  words:`<h2>Word Counter</h2><p>Count words, characters and lines.</p><div class="tool-form"><textarea id="wordText" oninput="countWords()" placeholder="Type or paste text..."></textarea><div id="wordResult" class="result">Words: 0 | Characters: 0 | Lines: 0</div></div>`,
  format:`<h2>Text Formatter</h2><p>Convert text case.</p><div class="tool-form"><textarea id="formatText" placeholder="Enter text..."></textarea><div class="row"><button class="tool-action" onclick="formatText('upper')">UPPERCASE</button><button class="tool-action" onclick="formatText('lower')">lowercase</button></div><button class="tool-action" onclick="formatText('title')">Title Case</button><div id="formatResult"></div></div>`,
  notes:`<h2>Notes</h2><p>Your note is saved locally in this browser.</p><div class="tool-form"><textarea id="notesText" placeholder="Write your note..."></textarea><button class="tool-action" onclick="saveNotes()">Save Note</button><div id="notesResult"></div></div>`,
  todo:`<h2>To-Do List</h2><p>Add tasks and manage your day.</p><div class="tool-form"><div class="row"><input id="todoInput" placeholder="New task"><button class="tool-action" onclick="addTodo()">Add</button></div><div id="todoList"></div></div>`
 };
 content.innerHTML=`<div class="tool-view">${views[type]}</div>`;
 modal.classList.add("show");
 if(type==="notes")document.getElementById("notesText").value=localStorage.getItem("ft_notes")||"";
 if(type==="todo")renderTodos();
}

function showResult(x){document.getElementById("toolContent").querySelector(".tool-view").insertAdjacentHTML("beforeend",`<div class="result">${escapeHTML(x)}</div>`)}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function makeQR(){const x=document.getElementById("qrText").value;document.getElementById("qrResult").innerHTML=x?`<img style="width:220px;margin:10px auto;display:block;background:white;padding:10px;border-radius:10px" src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(x)}"><div class="result">${escapeHTML(x)}</div>`:"Enter something first."}
function pickName(){const a=document.getElementById("names").value.split(/[\n,]+/).map(x=>x.trim()).filter(Boolean);document.getElementById("pickResult").innerHTML=`<div class="big-result">${a.length?a[Math.floor(Math.random()*a.length)]:"No names"}</div>`}
function calculate(){try{const x=document.getElementById("calc").value.replace(/[^0-9+\-*/().% ]/g,"");document.getElementById("calcResult").innerHTML=`<div class="big-result">${Function("return "+x)()}</div>`}catch{document.getElementById("calcResult").textContent="Invalid expression"}}
function generatePassword(){const n=+document.getElementById("passLength").value||16;let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";if(document.getElementById("symbols").checked)chars+="!@#$%^&*()_+-=[]{}";let p="";for(let i=0;i<n;i++)p+=chars[Math.floor(Math.random()*chars.length)];document.getElementById("passResult").innerHTML=`<div class="result">${p}</div>`}
function calcAge(){const b=new Date(document.getElementById("birth").value),n=new Date();let age=n.getFullYear()-b.getFullYear();if(new Date(n.getFullYear(),b.getMonth(),b.getDate())>n)age--;document.getElementById("ageResult").innerHTML=`<div class="big-result">${age} years old</div>`}
const factors={m:1,km:1000,cm:.01,ft:.3048,in:.0254};function convertUnit(){const v=+document.getElementById("unitVal").value,f=document.getElementById("unitFrom").value,t=document.getElementById("unitTo").value;document.getElementById("unitResult").innerHTML=`<div class="big-result">${(v*factors[f]/factors[t]).toFixed(4)} ${t}</div>`}
let cd;function startCountdown(){clearInterval(cd);let s=+document.getElementById("seconds").value;cd=setInterval(()=>{document.getElementById("countResult").textContent=`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;if(s--<=0)clearInterval(cd)},1000)}
let sw,st=0;function startStopwatch(){if(sw)return;st=Date.now()-st;sw=setInterval(()=>{let s=Math.floor((Date.now()-st)/1000);document.getElementById("stopResult").textContent=`${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor(s/60)%60).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`},1000)}function stopStopwatch(){clearInterval(sw);sw=null}
function calcPercent(){const a=+document.getElementById("p1").value,b=+document.getElementById("p2").value;document.getElementById("percentResult").innerHTML=`<div class="big-result">${b?(a/b*100).toFixed(2):0}%</div>`}
function readImage(input,cb){const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{const i=new Image();i.onload=()=>cb(i);i.src=e.target.result};r.readAsDataURL(f)}
function downloadCanvas(c,name,type="image/png",quality=.8){const a=document.createElement("a");a.href=c.toDataURL(type,quality);a.download=name;a.click()}
function compressImage(){readImage(document.getElementById("compressFile"),i=>{const c=document.createElement("canvas"),x=c.getContext("2d");c.width=i.width;c.height=i.height;x.drawImage(i,0,0);downloadCanvas(c,"compressed-image.jpg","image/jpeg",+document.getElementById("quality").value/100);document.getElementById("compressResult").textContent="Compressed image downloaded."})}
function resizeImage(){readImage(document.getElementById("resizeFile"),i=>{const c=document.createElement("canvas"),x=c.getContext("2d");c.width=+document.getElementById("width").value||i.width;c.height=+document.getElementById("height").value||i.height;x.drawImage(i,0,0,c.width,c.height);downloadCanvas(c,"resized-image.png");document.getElementById("resizeResult").textContent="Resized image downloaded."})}
function convertImage(){readImage(document.getElementById("convertFile"),i=>{const c=document.createElement("canvas"),x=c.getContext("2d");c.width=i.width;c.height=i.height;x.drawImage(i,0,0);downloadCanvas(c,"converted-image",document.getElementById("format").value,.9);document.getElementById("convertResult").textContent="Converted image downloaded."})}
function speak(){const u=new SpeechSynthesisUtterance(document.getElementById("speechText").value);u.rate=+document.getElementById("voiceRate").value;speechSynthesis.speak(u)}
function countWords(){const t=document.getElementById("wordText").value;document.getElementById("wordResult").textContent=`Words: ${t.trim()?t.trim().split(/\s+/).length:0} | Characters: ${t.length} | Lines: ${t? t.split("\n").length:0}`}
function formatText(mode){let t=document.getElementById("formatText").value;if(mode==="upper")t=t.toUpperCase();if(mode==="lower")t=t.toLowerCase();if(mode==="title")t=t.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());document.getElementById("formatResult").innerHTML=`<div class="result">${escapeHTML(t)}</div>`}
function saveNotes(){localStorage.setItem("ft_notes",document.getElementById("notesText").value);document.getElementById("notesResult").textContent="Note saved locally."}
let todos=JSON.parse(localStorage.getItem("ft_todos")||"[]");function addTodo(){const x=document.getElementById("todoInput").value.trim();if(x){todos.push({text:x,done:false});localStorage.setItem("ft_todos",JSON.stringify(todos));document.getElementById("todoInput").value="";renderTodos()}}function renderTodos(){const el=document.getElementById("todoList");el.innerHTML=todos.map((t,i)=>`<div class="result" style="margin-top:8px;display:flex;justify-content:space-between;gap:10px"><span style="${t.done?'text-decoration:line-through;opacity:.5':''}">${escapeHTML(t.text)}</span><span><button class="open" onclick="toggleTodo(${i})">✓</button><button class="open" onclick="deleteTodo(${i})">×</button></span></div>`).join("")}function toggleTodo(i){todos[i].done=!todos[i].done;localStorage.setItem("ft_todos",JSON.stringify(todos));renderTodos()}function deleteTodo(i){todos.splice(i,1);localStorage.setItem("ft_todos",JSON.stringify(todos));renderTodos()}

function openDownloader(){
 const input=document.getElementById("socialUrl"), result=document.getElementById("downloadResult"), url=input.value.trim();
 if(!url){result.textContent="Paste a URL first.";return}
 try{new URL(url)}catch{result.textContent="Invalid URL.";return}
 navigator.clipboard?.writeText(url).catch(()=>{});
 result.textContent="URL copied. Opening the download helper...";
 window.open("https://cobalt.tools/","_blank");
}
function rgb(hex){return [parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)]}
function removeBackground(){
 readImage(document.getElementById("bgFile"),img=>{
  const c=document.createElement("canvas"),x=c.getContext("2d");c.width=img.width;c.height=img.height;x.drawImage(img,0,0);
  const d=x.getImageData(0,0,c.width,c.height),p=d.data,t=rgb(document.getElementById("bgColor").value),tol=+document.getElementById("bgTolerance").value;
  for(let i=0;i<p.length;i+=4){const dist=Math.sqrt((p[i]-t[0])**2+(p[i+1]-t[1])**2+(p[i+2]-t[2])**2);if(dist<tol)p[i+3]=0}
  x.putImageData(d,0,0);downloadCanvas(c,"background-removed.png","image/png");document.getElementById("bgResult").textContent="Processed image downloaded."
 })
}
function enhanceImage(){
 readImage(document.getElementById("enhanceFile"),img=>{
  const c=document.createElement("canvas"),x=c.getContext("2d");c.width=img.width;c.height=img.height;
  x.filter=`brightness(${document.getElementById("brightness").value}%) contrast(${document.getElementById("contrast").value}%) saturate(115%)`;
  x.drawImage(img,0,0);downloadCanvas(c,"enhanced-image.png","image/png");document.getElementById("enhanceResult").textContent="Enhanced image downloaded."
 })
}

document.getElementById("menuBtn").onclick=()=>{const n=document.querySelector("nav");n.style.display=n.style.display==="flex"?"none":"flex";n.style.position="absolute";n.style.top="70px";n.style.right="20px";n.style.flexDirection="column";n.style.padding="18px";n.style.background="#0b1630";n.style.border="1px solid rgba(96,165,250,.2)";n.style.borderRadius="12px"};
