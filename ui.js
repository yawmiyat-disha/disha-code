/* ديشا كود — شاشات التطبيق */

function uiHome(){
 const all=lessons(), d=doneSet(), n=all.filter(function(l){return d.indexOf(l.id)>=0}).length;
 const pct=all.length?Math.round(n*100/all.length):0;
 const first=all[0];
 const nextLesson=(function(){for(var i=0;i<all.length;i++){if(d.indexOf(all[i].id)<0)return all[i]}return all[all.length-1]})();
 return head("ديشا كود","تعلّم البرمجة من الصفر — عربي بسيط، وشغل من غير نت")+
 '<div class="searchwrap"><div class="searchbox" onclick="go(\'#/search\')">'+ico('search',20)+'<input placeholder="دوّر على درس، مصطلح، أو اختصار..." readonly></div></div>'+
 '<div class="prog"><i style="width:'+pct+'%"></i></div>'+
 '<div class="hint">خلصت '+n+' من '+all.length+' درس'+(n? ' — كمّل من حيث ما وقفت.':' — ابدأ من تحت، بالترتيب.')+'</div>'+
 '<div class="tiles">'+
 '<button class="tile wide hot" onclick="go(\'#/p/yourApp\')">'+ico('spark',24)+'<span class="tt">اقرا ده الأول: تطبيقك هو موقع</span><span class="ct">تطبيق التكييف بتاعك مبني بنفس الحاجات اللي هتتعلمها هنا</span></button>'+
 '<button class="tile wide" onclick="go(\'#/lesson/'+nextLesson.id+'\')">'+ico('play',24)+'<span class="tt">'+(n?'كمّل: '+nextLesson.n:'ابدأ: '+first.n)+'</span><span class="ct">المستوى '+nextLesson.lv+' · '+(n?'التالي في ترتيبك':'أول درس')+'</span></button>'+
 (DB().levels||[]).map(function(L){
   const ls=all.filter(function(l){return l.lv===L.id});
   const dn=ls.filter(function(l){return d.indexOf(l.id)>=0}).length;
   return '<button class="tile" onclick="go(\'#/level/'+L.id+'\')">'+ico(L.icon||'book',24)+'<span class="tt">'+esc(L.n)+'</span><span class="ct">'+esc(L.sub||L.en)+' · '+dn+'/'+ls.length+'</span></button>';
 }).join('')+
 '<button class="tile" onclick="go(\'#/lab\')">'+ico('code',24)+'<span class="tt">المعمل</span><span class="ct">اكتب كود وشوف النتيجة على طول</span></button>'+
 '<button class="tile" onclick="go(\'#/gloss\')">'+ico('tag',24)+'<span class="tt">الاختصارات</span><span class="ct">'+((DB().gloss||[]).length)+' اختصار مكتوب كامل</span></button>'+
 '</div>'+
 '<div class="hint">كل درس فيه: شرح بسيط، المصطلح الإنجليزي، مثال شغّال بإيدك، صوت دونيا، وفيديو حقيقي للشاشة.</div>'+
 '<div class="list">'+
  card("#/p/yourApp","تطبيقك هو موقع","ليه انت مش على طريق جانبي — ده نفس اللي تطبيق التكييف مبني بيه",null)+
  card("#/p/how","إزاي تستخدم التطبيق","الترتيب، والمعمل، والفيديوهات من غير نت",null)+
  card("#/p/about","عن المحتوى والمصادر","المصادر الأصلية، وإيه اللي لسه بيتسجل",null)+
 '</div>';
}

function uiLevels(){
 const all=lessons(), d=doneSet();
 return head("المستويات","من الصفر لحد ما تبني صفحتك بإيدك")+
 '<div class="detail">'+backBtn("#/")+'<p style="font-size:15px;color:var(--dim)">امشي بالترتيب. كل مستوى مبني على اللي قبله، وكل درس بيطلع في إيدك حاجة شغالة.</p></div>'+
 '<div class="list">'+(DB().levels||[]).map(function(L){
   const ls=all.filter(function(l){return l.lv===L.id});
   const dn=ls.filter(function(l){return d.indexOf(l.id)>=0}).length;
   return card("#/level/"+L.id,L.n,L.sub+" · "+ls.length+" دروس · خلصت "+dn,dn===ls.length&&ls.length?'✓':String(L.id));
 }).join('')+'</div>';
}

function uiLevel(id){
 const L=(DB().levels||[]).filter(function(x){return String(x.id)===String(id)})[0];
 if(!L)return notFound();
 const ls=lessons().filter(function(l){return String(l.lv)===String(id)});
 const d=doneSet();
 return head(L.n,L.sub||L.en)+'<div class="detail">'+backBtn("#/levels")+
 '<p style="font-size:15px;color:var(--dim)">'+esc(L.sub||'')+'</p></div>'+
 '<div class="list">'+ls.map(function(l,i){
  const dn=d.indexOf(l.id)>=0;
  return '<a class="card'+(dn?' done':'')+'" href="#/lesson/'+l.id+'"><div class="num">'+(dn?'✓':(i+1))+'</div>'+
   '<div style="flex:1"><div class="t">'+esc(l.n)+'</div><div class="s">'+esc(l.en)+' · '+esc(l.lead||'')+'</div></div>'+
   '<div style="color:var(--dim)">›</div></a>';
 }).join('')+'</div>'+
 '<div class="hint">'+(ls.length?('آخر درس في المستوى ده بيطلع في إيدك: '+(ls[ls.length-1].n)):'')+'</div>';
}

function termCards(terms){
 if(!terms||!terms.length)return '';
 return '<div class="box"><h3>المصطلح بالإنجليزي</h3>'+
  terms.map(function(t){
   return '<div class="termcard"><div class="en">'+esc(t.en)+'</div>'+
    (t.full?'<div class="full">'+esc(t.full)+'</div>':'')+
    '<div class="ar">'+esc(t.ar)+'</div>'+
    '<div class="df">'+esc(t.def)+'</div></div>';
  }).join('')+
  '<p class="note">المصطلح الإنجليزي هو اللي هتلاقيه في كل مكان تاني: في جوجل، وفي الفيديوهات، وفي التوثيق. عشان كده بنحفظه مع العربي، مش بداله.</p></div>';
}

function labBlock(id,mode,code,t,note){
 const m=mode||"html";
 return '<div class="ex"><div class="et">'+esc(t||'مثال شغّال')+'</div>'+
  '<textarea class="editor" id="ed-'+id+'" spellcheck="false" dir="ltr" autocapitalize="off" autocorrect="off"></textarea>'+
  '<div class="btnrow">'+
   '<button class="btn sm" onclick="'+(m==="html"?'labPreview(\''+id+'\')':'labRun(\''+id+'\')')+'">شغّل</button>'+
   '<button class="btn ghost sm" id="cp-'+id+'" onclick="labCopy(\''+id+'\')">انسخ الكود</button>'+
   '<button class="btn ghost sm" onclick="labReset(\''+id+'\')">رجّع الأصل</button>'+
   '<button class="btn ghost sm" onclick="openInLab(\''+id+'\')">افتحه في المعمل</button>'+
  '</div>'+
  (m==="html"
    ? '<div style="font-size:12.5px;color:var(--dim);margin:6px 0 4px">النتيجة (المتصفح بيرسمها دلوقتي):</div><iframe class="preview" id="pv-'+id+'" sandbox="allow-scripts allow-modals"></iframe>'
    : '<div class="outbox" id="out-'+id+'"><span class="lbl">النتيجة</span></div>')+
  (note?'<p class="note">'+esc(note)+'</p>':'')+
  '<p class="note">التعديل في الصندوق بيتحفظ لوحده على جهازك. جرّب براحتك — مفيش حاجة هتخرب.</p>'+
 '</div>';
}

function audioBlock(l){
 const f=mediaAudio(l.id), a=l.audio||{};
 if(f){
  return '<div class="box"><h3>صوت دونيا</h3>'+
   '<div class="btnrow"><button class="btn" onclick="toggleClip(\''+l.id+'\',this)">▶ اسمع صوت دونيا</button></div>'+
   '<p class="note">التعليق المسجّل بيشرح الدرس كله بصوت دونيا. تقدر تقرا نفس الكلام تحت.</p>'+
   (a.script?'<details><summary>نص التعليق مكتوب</summary>'+a.script.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</details>':'')+
   '</div>';
 }
 return '<div class="box"><h3>صوت دونيا</h3>'+
  '<div class="soon"><b>التعليق الصوتي لسه بيتسجل.</b><br>النص مكتوب وجاهز، والتسجيل بصوت دونيا هيتركب هنا أول ما يخلص. مفيش زرار صوت وهمي — لما الملف يبقى موجود، الزرار هيظهر.</div>'+
  (a.script?'<details><summary>نص التعليق اللي هيتسجل</summary>'+a.script.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</details>':'')+
  '<p class="note">دلوقتي، زرار الصوت اللي تحت في الشمال بيقرا الصفحة بصوت الموبايل — مش صوت دونيا، بس بينفع تسمع وانت ماشي.</p>'+
  '</div>';
}

function videoBlock(l){
 const v=mediaVideo(l.id), d=l.video||{};
 if(v){
  return '<div class="box"><h3>الفيديو</h3><div class="vwrap">'+
   '<video class="vid" controls playsinline preload="none" poster="'+(v.p||'')+'">'+
   '<source src="'+v.f+'" type="video/mp4"></video></div>'+
   (d.note?'<p class="note">'+esc(d.note)+'</p>':'')+
   (d.cap?'<details><summary>كلام الفيديو مكتوب</summary>'+d.cap.map(function(c){return '<p>'+esc(c)+'</p>'}).join('')+'</details>':'')+
   '</div>';
 }
 return '<div class="box"><h3>الفيديو</h3><div class="soon"><b>الفيديو لسه ما اترفعش.</b><br>مفيش زرار تشغيل قبل ما الملف يبقى موجود.</div></div>';
}

function failBlock(l){
 const f=extra(l.id).fail||[];
 if(!f.length)return '';
 return '<div class="box"><h3>لو ظهرلك كذا</h3>'+
  f.map(function(x){
   return '<div class="fail"><div class="s">'+esc(x.s)+'</div>'+
    '<div class="c"><span class="k">السبب: </span>'+esc(x.c)+'</div>'+
    '<div class="f"><span class="k">انت تعمل إيه: </span>'+esc(x.f)+'</div></div>';
  }).join('')+
  '<p class="note">ده مش قسم إضافي — ده أهم قسم في الدرس. المشكلة اللي بتحصل لك هي الدرس الحقيقي.</p></div>';
}

function exBlock(l){
 const e=extra(l.id).exercise;
 if(!e)return '';
 return '<div class="box"><h3>تمرينك</h3>'+
  '<div class="et" style="font-weight:700;color:#9fe0ff;margin-bottom:4px">'+esc(e.t)+'</div>'+
  '<ol>'+(e.steps||[]).map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol>'+
  (e.out?'<p class="note" style="color:var(--ok)">'+esc(e.out)+'</p>':'')+'</div>';
}

function uiLesson(id){
 const l=lessonById(id); if(!l)return notFound();
 const e=extra(id), ex=e.ex||l.example||null;
 const all=lessons(), i=all.map(function(x){return x.id}).indexOf(id);
 const prev=i>0?all[i-1]:null, next=i<all.length-1?all[i+1]:null;
 const dn=isDone(id);
 const exSteps=l.steps;
 return head(l.n,l.en)+'<div class="detail">'+
  backBtn("#/level/"+l.lv)+
  '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">'+
   '<span class="pill">المستوى '+l.lv+'</span>'+
   '<span class="pill">'+(i+1)+' من '+all.length+'</span>'+
   '<button class="btn '+(dn?'ghost':'')+' sm" onclick="toggleDone(\''+l.id+'\')">'+(dn?'✓ خلصته — اضغط للتراجع':'علّمه كإنك خلصته')+'</button>'+
  '</div>'+
  '<h2>'+esc(l.n)+'</h2><div class="lead">'+esc(l.en)+'</div>'+
  '<p style="font-size:17px;color:#eaf1f8"><b>'+esc(l.lead||'')+'</b></p>'+
  '<div class="box"><h3>الشرح ببساطة</h3>'+(l.body||[]).map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</div>'+
  termCards(l.terms)+
  (ex?labBlock(id,ex.mode||"html",ex.code||"",ex.t||"مثال شغّال",ex.note):'')+
  (ex&&ex.mode==="out"&&ex.out?'<div class="box"><h3>النتيجة الحقيقية</h3><div class="outbox">'+esc(ex.out)+'</div></div>':'')+
  (exSteps?'<div class="box"><h3>اعملها بإيدك</h3><ol>'+exSteps.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol></div>':'')+
  audioBlock(l)+
  videoBlock(l)+
  failBlock(l)+
  exBlock(l)+
  '<div class="src">'+(l.src||[]).map(function(s){return '<div>'+esc(s)+'</div>'}).join('')+'</div>'+
  '<div class="btnrow" style="margin-top:18px">'+
   (prev?'<button class="btn ghost" onclick="go(\'#/lesson/'+prev.id+'\')">‹ '+esc(prev.n)+'</button>':'')+
   (next?'<button class="btn" onclick="go(\'#/lesson/'+next.id+'\')">'+esc(next.n)+' ›</button>':'<button class="btn ghost" onclick="go(\'#/levels\')">المستويات</button>')+
  '</div>'+
  '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}

function uiLab(){
 return head("المعمل","اكتب كود، وشوف النتيجة على طول — من غير نت")+
 '<div class="detail">'+
 '<p style="font-size:15.5px">ده المكان اللي بتكتب فيه بإيدك. مفيش حاجة هتخرب، والتعديل بيتحفظ لوحده.</p>'+
 '<div class="labbar">'+
  '<button class="btn sm '+(labMode()==="html"?"":"ghost")+'" onclick="setLabMode(\'html\')">HTML</button>'+
  '<button class="btn sm '+(labMode()==="js"?"":"ghost")+'" onclick="setLabMode(\'js\')">JavaScript</button>'+
 '</div>'+
 '<textarea class="editor" id="ed-lab" spellcheck="false" dir="ltr" autocapitalize="off" autocorrect="off"></textarea>'+
 '<div class="btnrow">'+
  '<button class="btn" onclick="runLab()">شغّل</button>'+
  '<button class="btn ghost" onclick="labReset(\'lab\')">رجّع الأصل</button>'+
  '<button class="btn ghost" id="cp-lab" onclick="labCopy(\'lab\')">انسخ الكود</button>'+
 '</div>'+
 '<div id="labarea">'+
  (labMode()==="html"
   ? '<div style="font-size:12.5px;color:var(--dim);margin:6px 0 4px">النتيجة:</div><iframe class="preview" id="pv-lab" sandbox="allow-scripts allow-modals"></iframe>'
   : '<div class="outbox" id="out-lab"><span class="lbl">النتيجة</span></div>')+
 '</div>'+
 '<p class="note">لو كتبت HTML، النتيجة بتظهر في مربع تحته. لو كتبت JavaScript، النتيجة بتبان في مربع اسمه «النتيجة»، وبتشوف فيها اللي كتبته بـ console.log.</p>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function setLabMode(m){
 try{localStorage.setItem("disha_lab_mode",m);localStorage.removeItem("disha_lab_code")}catch(e){}
 if(location.hash==="#/lab")render(); else go("#/lab");
}
function runLab(){
 if(labMode()==="html")labPreview("lab"); else labRun("lab");
}
function openInLab(id){
 const code=labCode(id), m=(LAB[id]||{}).mode||"html";
 try{localStorage.setItem("disha_lab_code",code);localStorage.setItem("disha_lab_mode",m)}catch(e){}
 go("#/lab");
}

function uiGloss(){
 const g=DB().gloss||[];
 return head("الاختصارات","كل اختصار مكتوب كامل، ومعناه، ومثال")+
 '<div class="detail">'+backBtn("#/")+'<p style="font-size:15px;color:var(--dim)">'+g.length+' اختصار هتقابلهم وانت بتتعلم. الاتنين اللي فوق هما اللي هتحتاجهم كل يوم: HTML وCSS.</p></div>'+
 '<div class="list">'+g.map(function(x,i){
  return '<div class="card" style="display:block"><div style="display:flex;gap:10px;align-items:baseline">'+
   '<div class="t" style="direction:ltr;font-family:var(--mono);color:#8fd3ff">'+esc(x.en)+'</div>'+
   '<div class="s" style="flex:1">'+esc(x.ar)+'</div></div>'+
   (x.full&&x.full!=="—"?'<div class="s" style="direction:ltr;text-align:left;font-family:var(--mono);font-size:12px;color:var(--or2)">'+esc(x.full)+'</div>':'')+
   '<div class="s" style="margin-top:4px;color:#dde8f2">'+esc(x.def)+'</div>'+
   (x.ex?'<div class="s" style="margin-top:4px;direction:ltr;text-align:left;font-family:var(--mono);font-size:12px;color:var(--dim)">'+esc(x.ex)+'</div>':'')+
  '</div>';
 }).join('')+'</div>';
}

function uiSearch(){
 return head("بحث","دوّر على درس أو مصطلح أو اختصار")+
 '<div class="searchwrap"><div class="searchbox">'+ico('search',20)+'<input id="q" placeholder="اكتب كلمة..." autocomplete="off"></div></div>'+
 '<div id="sres">'+uiSearchResults("")+'</div>';
}
function uiSearchResults(q){
 if(!q||!q.trim())return '<div class="hint">اكتب أي كلمة: h1، تاج، سيرفر، 404، charset، تعشيش...</div>';
 const r=search(q);
 if(!r.length)return '<div class="empty">مفيش نتيجة لـ«'+esc(q)+'»</div>';
 return '<div class="list">'+r.map(function(it){
  if(it.k==="lesson"){const l=lessonById(it.id);return card("#/lesson/"+it.id,esc(l.n),esc(it.s))}
  if(it.k==="page"){const p=DB().pages[it.id];return card("#/p/"+it.id,esc(p.n),esc(p.en||""))}
  return '<div class="card" style="display:block"><div class="t" style="direction:ltr;font-family:var(--mono);color:#8fd3ff">'+esc(it.t)+'</div><div class="s">'+esc(it.s)+'</div></div>';
 }).join('')+'</div>';
}

function uiPage(k){
 const p=DB().pages[k]; if(!p)return notFound();
 return head(p.n,p.en||"")+
 '<div class="detail">'+backBtn("#/")+
 '<h2>'+esc(p.n)+'</h2>'+
 (p.lead?'<p style="font-size:17px"><b>'+esc(p.lead)+'</b></p>':'')+
 (p.body||[]).map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+
 (p.box?'<div class="box"><h3>'+esc(p.box.h)+'</h3><ul>'+p.box.items.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul></div>':'')+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
