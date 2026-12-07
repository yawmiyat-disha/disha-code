/* ديشا كود — الشغل الأساسي: التوجيه، الصوت، المعمل، التقدّم، البحث */
const APP_V=1, $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DB=()=>window.CODE_DB||{lessons:[],levels:[],gloss:[],extra:{},pages:{},media:{audio:{},video:{}}};

function lessons(){return DB().lessons||[]}
function lessonById(id){return lessons().filter(l=>l.id===id)[0]}
function extra(id){return (DB().extra||{})[id]||{}}
function mediaAudio(id){return ((DB().media||{}).audio||{})[id]||null}
function mediaVideo(id){return ((DB().media||{}).video||{})[id]||null}

/* ===== أيقونات ===== */
const IC={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M4 17h15"/>',
 tag:'<path d="M3 12l9-9h9v9l-9 9z"/><circle cx="16" cy="8" r="1.5"/>',
 code:'<path d="M8 6l-5 6 5 6"/><path d="M16 6l5 6-5 6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 12h18"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
 warn:'<path d="M12 3l9 17H3z"/><path d="M12 9v5M12 17h.01"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
};
function ico(n,size){size=size||24;return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block">'+(IC[n]||'')+'</svg>'}

/* ===== أدوات ===== */
function go(h){location.hash=h}
function backBtn(to){return '<button class="back" onclick="go(\''+to+'\')">‹ رجوع</button>'}
function head(title,sub){
 return '<header class="top"><div class="logo">&lt;/&gt;</div><div><h1>'+esc(title)+'</h1>'+
 (sub?'<div style="font-size:12px;color:var(--dim)">'+esc(sub)+'</div>':'')+
 '</div><div class="sp"></div><span class="ver">v'+APP_V+'</span></header>';
}
function navBar(active){
 const items=[["#/","home","الرئيسية"],["#/levels","list","المستويات"],["#/lab","code","المعمل"],["#/gloss","tag","الاختصارات"],["#/search","search","بحث"]];
 return items.map(function(it){return '<a href="'+it[0]+'" class="'+(active===it[0]?'on':'')+'"><span class="i">'+ico(it[1],19)+'</span>'+it[2]+'</a>'}).join("");
}
function card(href,t,s,num){
 return '<a class="card" href="'+href+'">'+(num?'<div class="num">'+num+'</div>':'')+'<div style="flex:1"><div class="t">'+t+'</div>'+
 (s?'<div class="s">'+s+'</div>':'')+'</div><div style="color:var(--dim)">›</div></a>';
}
function notFound(){return head("مش موجود","")+'<div class="detail">'+backBtn("#/")+'<p>الصفحة دي مش موجودة.</p></div>'}

/* ===== التقدّم ===== */
function doneSet(){try{return JSON.parse(localStorage.getItem("disha_code_done")||"[]")}catch(e){return []}}
function isDone(id){return doneSet().indexOf(id)>=0}
function toggleDone(id){
 var d=doneSet(),i=d.indexOf(id);
 if(i>=0)d.splice(i,1);else d.push(id);
 try{localStorage.setItem("disha_code_done",JSON.stringify(d))}catch(e){}
 render();
}

/* ===== تلوين الكود (خفيف وآمن) ===== */
function hl(code,lang){
 var s=esc(code);
 if(lang==="js"||lang==="python"){
  s=s.replace(/(^|\n)(\s*)(#|\/\/)([^\n]*)/g,function(m,a,b,c,d){return a+b+'<span class="cm">'+c+d+'</span>'});
  s=s.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g,'<span class="st">$1</span>');
  return s;
 }
 s=s.replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g,'$1<span class="tg">$2</span>');
 s=s.replace(/([a-zA-Z-]+)=(&quot;[^&]*?&quot;)/g,'<span class="at">$1</span>=$2');
 s=s.replace(/(&lt;!--[\s\S]*?--&gt;)/g,'<span class="cm">$1</span>');
 return s;
}

/* ===== الصوت: صوت دونيا المسجّل، ولو مش موجود صوت الموبايل ===== */
let AU=null, SPEAKING=false, VOICE=null;
function pickVoice(){
 try{const vs=speechSynthesis.getVoices()||[];
  VOICE=vs.find(v=>/ar[-_]?EG/i.test(v.lang))||vs.find(v=>/^ar/i.test(v.lang))||null;
 }catch(e){}
}
if("speechSynthesis" in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function stopAll(){
 if(AU){try{AU.pause()}catch(e){}AU=null}
 try{speechSynthesis.cancel()}catch(e){}
 SPEAKING=false;updateFab();
}
function updateFab(){
 const f=$("#fab"); if(!f)return;
 f.className="speak-fab"+(SPEAKING?" stop":"");
 f.innerHTML=ico(SPEAKING?"stop":"sound",26);
 f.setAttribute("aria-label",SPEAKING?"وقف الصوت":"اسمع الشرح");
}
function speakText(txt){
 if(!("speechSynthesis" in window)){alert("جهازك مش بيدعم القراءة الصوتية");return}
 stopAll();
 const u=new SpeechSynthesisUtterance(String(txt).replace(/\s+/g," ").trim().slice(0,6000));
 u.lang="ar-EG"; if(VOICE)u.voice=VOICE; u.rate=.95; u.pitch=1;
 u.onend=()=>{SPEAKING=false;updateFab()};
 u.onerror=()=>{SPEAKING=false;updateFab()};
 SPEAKING=true; updateFab();
 try{speechSynthesis.speak(u)}catch(e){}
}
function playClip(id){
 const src=mediaAudio(id); if(!src)return false;
 stopAll();
 AU=new Audio(src); SPEAKING=true; updateFab();
 AU.onended=function(){SPEAKING=false;AU=null;updateFab()};
 AU.onerror=function(){SPEAKING=false;AU=null;updateFab()};
 const p=AU.play(); if(p&&p.catch)p.catch(function(){SPEAKING=false;updateFab()});
 return true;
}
function toggleSpeak(){
 if(SPEAKING){stopAll();return}
 const m=(location.hash||"").match(/^#\/lesson\/(.+)$/);
 if(m&&playClip(m[1]))return;
 speakText($("#app").innerText||"");
}
function toggleClip(id,btn){
 if(AU&&SPEAKING){stopAll();if(btn)btn.textContent="▶ اسمع صوت دونيا";return}
 if(playClip(id)&&btn)btn.textContent="⏸ وقف";
}

/* ===== المعمل: تشغيل الكود جوه التطبيق ===== */
const LAB={};
let labTimer=null;
function labInit(id,mode,code){
 LAB[id]={mode:mode,orig:code};
 let saved=null;
 try{saved=localStorage.getItem("disha_lab_"+id)}catch(e){}
 const el=document.getElementById("ed-"+id);
 if(el){
  el.value=(saved!=null?saved:code);
  el.oninput=function(){
   labSave(id,el.value);
   if(mode==="html"){clearTimeout(labTimer);labTimer=setTimeout(function(){labPreview(id)},450)}
  };
 }
 if(mode==="html")labPreview(id);
 else labRun(id);
}
function labSave(id,val){try{localStorage.setItem("disha_lab_"+id,val)}catch(e){}}
function labCode(id){const el=document.getElementById("ed-"+id);return el?el.value:(LAB[id]||{}).orig||""}
function labReset(id){
 const el=document.getElementById("ed-"+id); if(el)el.value=(LAB[id]||{}).orig||"";
 try{localStorage.removeItem("disha_lab_"+id)}catch(e){}
 if((LAB[id]||{}).mode==="html")labPreview(id); else labRun(id);
}
function labCopy(id){
 const t=labCode(id);
 try{navigator.clipboard.writeText(t)}catch(e){}
 const b=document.getElementById("cp-"+id); if(b){b.textContent="اتنسخ ✓";setTimeout(function(){b.textContent="انسخ الكود"},1400)}
}
function labPreview(id){
 const fr=document.getElementById("pv-"+id); if(!fr)return;
 fr.srcdoc=labCode(id);
}
function fmtVal(v){
 if(typeof v==="string")return v;
 if(v===undefined)return "undefined";
 try{return JSON.stringify(v)}catch(e){return String(v)}
}
function labRun(id){
 const out=document.getElementById("out-"+id); if(!out)return;
 const code=labCode(id); const lines=[];
 out.className="outbox"; out.innerHTML='<span class="lbl">النتيجة</span>';
 const c={log:function(){lines.push([].slice.call(arguments).map(fmtVal).join(" "))},
          info:function(){c.log.apply(null,arguments)},
          warn:function(){c.log.apply(null,arguments)},
          error:function(){c.log.apply(null,arguments)}};
 try{ new Function("console",code)(c) }
 catch(e){ out.className="outbox err"; lines.push((e&&e.name?e.name+": ":"")+(e&&e.message?e.message:String(e))) }
 out.innerHTML='<span class="lbl">النتيجة</span>'+esc(lines.length?lines.join("\n"):"(الكود اشتغل، بس مفيش حاجة اتطبعت — استخدم console.log عشان تشوف نتيجة)");
}

/* ===== البحث ===== */
let INDEX=null;
function buildIndex(){
 if(INDEX)return INDEX;
 const I=[];
 lessons().forEach(function(l){
  const terms=(l.terms||[]).map(function(t){return t.en+" "+(t.full||"")+" "+t.ar+" "+t.def}).join(" ");
  const ex=(extra(l.id).ex||l.example||{});
  I.push({k:"lesson",id:l.id,t:l.n,s:"المستوى "+l.lv+" · "+l.en,x:[l.n,l.en,l.lead||"",(l.body||[]).join(" "),terms,ex.code||""].join(" ")});
 });
 (DB().gloss||[]).forEach(function(g,i){
  I.push({k:"gloss",id:i,t:g.en+" — "+g.ar,s:"اختصار: "+(g.full||""),x:[g.en,g.full,g.ar,g.def,g.ex||""].join(" ")});
 });
 (DB().pages||{});
 Object.keys(DB().pages||{}).forEach(function(k){
  const p=DB().pages[k];
  I.push({k:"page",id:k,t:p.n,s:p.en||"",x:[p.n,(p.body||[]).join(" ")].join(" ")});
 });
 INDEX=I; return I;
}
function search(q){
 q=(q||"").trim().toLowerCase(); if(!q)return [];
 const words=q.split(/\s+/).filter(Boolean);
 return buildIndex().filter(function(it){
  const hay=(it.x+" "+it.t+" "+it.s).toLowerCase();
  return words.every(function(w){return hay.indexOf(w)>=0});
 }).slice(0,60);
}

/* ===== التوجيه ===== */
function render(){
 const h=(location.hash||"#/").replace(/^#/,"");
 const p=h.split("/").filter(Boolean);
 let html="";
 if(!p.length)html=uiHome();
 else if(p[0]==="levels")html=uiLevels();
 else if(p[0]==="level"&&p[1]!=null)html=uiLevel(p[1]);
 else if(p[0]==="lesson"&&p[1])html=uiLesson(p[1]);
 else if(p[0]==="lab")html=uiLab();
 else if(p[0]==="gloss")html=uiGloss();
 else if(p[0]==="search")html=uiSearch();
 else if(p[0]==="p"&&p[1]&&DB().pages[p[1]])html=uiPage(p[1]);
 else html=notFound();
 app.innerHTML=html;
 let nav="";
 if(!p.length)nav=navBar("#/");
 else if(p[0]==="levels")nav=navBar("#/levels");
 else if(p[0]==="lab")nav=navBar("#/lab");
 else if(p[0]==="gloss")nav=navBar("#/gloss");
 else if(p[0]==="search")nav=navBar("#/search");
 else nav=navBar("");
 $("#nav").innerHTML=nav;
 window.scrollTo(0,0);
 initPage(p);
}
function initPage(p){
 const sp=$("#sp"); if(sp){sp.oninput=function(){const r=$("#sres"); if(r)r.innerHTML=uiSearchResults(sp.value)}}
 const q=$("#q"); if(q){q.oninput=function(){const r=$("#sres"); if(r)r.innerHTML=uiSearchResults(q.value)}}
 if(p[0]==="lesson"&&p[1]){
  const l=lessonById(p[1]); if(!l)return;
  const e=extra(p[1]).ex||l.example;
  if(e)labInit(p[1],e.mode||"html",e.code||"");
 }
 if(p[0]==="lab"){
  labInit("lab",labMode(),labStored());
 }
 updateFab();
}
function labMode(){try{return localStorage.getItem("disha_lab_mode")||"html"}catch(e){return "html"}}
function labStored(){try{return localStorage.getItem("disha_lab_code")||LAB_DEFAULT[labMode()]}catch(e){return LAB_DEFAULT.html}}
const LAB_DEFAULT={
 html:"<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>تجربتي</title>\n</head>\n<body>\n  <h1>أهلاً يا مصطفى</h1>\n  <p>اكتب هنا وشوف النتيجة على طول.</p>\n</body>\n</html>",
 js:"// اكتب كود هنا ودوس شغّل\nconsole.log(2 + 2);\nconsole.log(\"أهلاً\");"
};
window.addEventListener("hashchange",render);
window.addEventListener("DOMContentLoaded",render);
if(document.readyState!=="loading")render();
