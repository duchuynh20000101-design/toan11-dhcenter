/* DH CENTER – Toán 11 – ứng dụng học tập (HTML tĩnh, không backend). Dữ liệu cá nhân lưu bằng localStorage của trình duyệt. */
(function(){
'use strict';
const T=window.T11;
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const LS='dhc_t11_v1';
const LV={NB:'Nhận biết',TH:'Thông hiểu',VD:'Vận dụng',VDC:'Vận dụng cao'};
const LET=['A','B','C','D'];

/* ---------- lưu trữ ---------- */
let mem=null;
function load(){
  const d={done:{},history:[],wrong:{},qs:{},profile:{name:''}};
  try{const j=JSON.parse(localStorage.getItem(LS)||'null');if(j)return Object.assign(d,j);}catch(e){}
  return mem||d;
}
let S=load();
if(!S.qs)S.qs={};if(!S.profile)S.profile={name:''};
/* Di trú dữ liệu cũ (v1.3.0): dựng thống kê theo câu từ lịch sử (chỉ câu đã trả lời) */
if(!Object.keys(S.qs).length&&S.history.length){
  S.history.slice().reverse().forEach(r=>r.items.forEach(x=>{const g=x.given;const ans=g!==null&&g!==undefined&&!(Array.isArray(g)&&g.every(v=>v===null));if(!ans)return;const e=S.qs[x.qid]||(S.qs[x.qid]={n:0,ok:0});e.n++;if(x.ok)e.ok++;e.ts=r.ts;e.last=x.ok?1:0;}));
}
function save(){mem=S;try{localStorage.setItem(LS,JSON.stringify(S));return true;}catch(e){toast('Không lưu được vào trình duyệt (chế độ riêng tư?). Kết quả chỉ giữ tới khi đóng trang.');return false;}}
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>t.hidden=true,3500);}

/* ---------- tiện ích ---------- */
function fixMath(s){if(typeof s!=='string'||s.indexOf('$')<0)return s;return s.split('$').map((g,i)=>i%2?g.replace(/</g,'\\lt ').replace(/>/g,'\\gt '):g).join('$');}
function fixAll(x){if(typeof x==='string')return fixMath(x);if(Array.isArray(x)){for(let i=0;i<x.length;i++)x[i]=fixAll(x[i]);return x;}if(x&&typeof x==='object'){for(const k of Object.keys(x))x[k]=fixAll(x[k]);}return x;}
T.lessons.forEach(l=>{const x=T.extra&&T.extra[l.id];if(x){l.basics=x.basics;l.symbols=x.symbols;l.conds=x.conds;l.ex2=x.ex2;}});
fixAll(T.lessons);fixAll(T.questions);
const LESSON={};T.lessons.forEach(l=>LESSON[l.id]=l);
const QUES={};T.questions.forEach(q=>QUES[q.id]=q);
const CH={};T.chapters.forEach(c=>CH[c.id]=c);
T.questions.forEach(q=>{q.kind=T.kindOf?T.kindOf(q):'Khác';});
const REASONS=['Chưa nhớ công thức','Hiểu sai khái niệm','Tính toán sai','Đọc sai đề','Đoán mò','Khác'];
function hasAnswer(g){return g!==null&&g!==undefined&&!(Array.isArray(g)&&g.every(v=>v===null));}
function parseNum(s){const v=parseFloat(String(s).trim().replace(/\s/g,'').replace(',','.'));return isNaN(v)?null:v;}
function errKind(q,g){
  if(q.type==='mcq')return 'Chọn sai phương án';
  if(q.type==='tf'){const n=q.a.filter((v,k)=>g&&g[k]===v).length;return 'Sai '+(4-n)+'/4 ý';}
  const v=parseNum(g);if(v===null)return 'Nhập sai định dạng';
  return Math.abs(v-q.a)<=0.05*Math.max(1,Math.abs(q.a))?'Sai số nhỏ (làm tròn/tính sai)':'Sai kết quả';
}
function typeset(el){
  if(window.renderMathInElement)try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false,errorColor:'#dc2626'});}catch(e){console.error(e);}
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function lessonsOf(ch){return T.lessons.filter(l=>l.ch===ch);}
function qOfLesson(id){return T.questions.filter(q=>q.lesson===id);}
function fmtTime(s){s=Math.max(0,Math.round(s));const m=Math.floor(s/60);return String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function fmtDate(ts){const d=new Date(ts);return d.toLocaleDateString('vi-VN')+' '+d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});}
function tag(lv){return `<span class="tag ${lv}">${LV[lv]||lv}</span>`;}
function pctDone(){return Math.round(100*T.lessons.filter(l=>S.done[l.id]).length/T.lessons.length);}

/* ---------- khung: sidebar, tiến độ ---------- */
function renderSide(cur){
  let h='<a href="#/" class="'+(cur==='home'?'on':'')+'">🏠 Trang chủ</a><a href="#/practice" class="'+(cur==='practice'?'on':'')+'">✍️ Luyện tập</a><a href="#/errorbook" class="'+(cur==='errorbook'?'on':'')+'">📕 DH Error Book</a><a href="#/path" class="'+(cur==='path'?'on':'')+'">🧭 DH Learning Path</a><a href="#/stats" class="'+(cur==='stats'?'on':'')+'">📊 DH Student Analytics</a><a href="#/exams" class="'+(cur==='exams'?'on':'')+'">📝 Luyện đề</a><a href="#/history">🕘 Lịch sử làm bài</a><a href="#/school" class="'+(cur==='school'?'on':'')+'">🏫 Học sinh – Giáo viên</a><a href="#/review" class="'+(cur==='review'?'on':'')+'">🧑‍🏫 Duyệt đáp án (GV)</a>';
  T.chapters.forEach(c=>{
    h+=`<h4>Chương ${c.n}. ${esc(c.title)}</h4>`;
    lessonsOf(c.id).forEach(l=>{h+=`<a href="#/lesson/${l.id}" class="${cur===l.id?'on':''}">Bài ${l.n}. ${esc(l.title.length>46?l.title.slice(0,44)+'…':l.title)}${S.done[l.id]?'<span class="tick">✓</span>':''}</a>`;});
  });
  h+='<h4>Thông tin</h4><a href="#/about">ℹ️ Giới hạn &amp; nguồn tài liệu</a>';
  $('#side').innerHTML=h;
  $('#gprog').style.width=pctDone()+'%';
}
function openMenu(o){$('#side').classList.toggle('open',o);$('#scrim').hidden=!o;$('#menuBtn').setAttribute('aria-expanded',o);}
$('#menuBtn').onclick=()=>openMenu(!$('#side').classList.contains('open'));
$('#scrim').onclick=()=>openMenu(false);
$('#side').addEventListener('click',e=>{if(e.target.closest('a'))openMenu(false);});

/* ---------- tìm kiếm ---------- */
const INDEX=T.lessons.map(l=>{
  const parts=[l.title,l.intro,l.theory,...l.formulas.map(f=>f.t+' '+f.n),...l.methods.map(m=>m.name+' '+m.recog+' '+m.think),...l.examples.map(e=>e.q)];
  const text=parts.join(' ').replace(/<[^>]+>/g,' ').replace(/\\[a-zA-Z]+/g,' ').replace(/[$\\{}]/g,' ');
  return {l,n:norm(text),title:norm(l.title)};
});
function search(term){
  const k=norm(term).trim();if(k.length<2)return[];
  const words=k.split(/\s+/);
  const out=[];
  INDEX.forEach(it=>{
    if(words.every(w=>it.n.indexOf(w)>=0)){
      const inTitle=words.every(w=>it.title.indexOf(w)>=0);
      const i=it.n.indexOf(words[0]);
      out.push({l:it.l,score:(inTitle?100:0)+(it.n.split(words[0]).length),snip:'…'+it.n.slice(Math.max(0,i-30),i+60)+'…'});
    }
  });
  return out.sort((a,b)=>b.score-a.score).slice(0,8);
}
const qi=$('#q'),sr=$('#sres');
qi.addEventListener('input',()=>{
  const r=search(qi.value);
  if(!qi.value.trim()){sr.hidden=true;return;}
  sr.innerHTML=r.length?r.map(x=>`<a href="#/lesson/${x.l.id}"><b>Bài ${x.l.n}. ${esc(x.l.title)}</b><small>Chương ${CH[x.l.ch].n} · ${esc(x.snip)}</small></a>`).join(''):'<a href="#/" onclick="return false"><small>Không tìm thấy. Thử từ khóa khác (ví dụ: giới hạn, song song, trung vị).</small></a>';
  sr.hidden=false;
});
sr.addEventListener('click',e=>{if(e.target.closest('a[href^="#/lesson"]')){sr.hidden=true;qi.value='';}});
document.addEventListener('click',e=>{if(!e.target.closest('.searchbox'))sr.hidden=true;});
qi.addEventListener('keydown',e=>{if(e.key==='Escape'){sr.hidden=true;}if(e.key==='Enter'){const a=$('a[href^="#/lesson"]',sr);if(a){location.hash=a.getAttribute('href');sr.hidden=true;qi.value='';}}});

/* ---------- Trang chủ ---------- */
function vHome(){
  const total=T.questions.length;
  const done=T.lessons.filter(l=>S.done[l.id]).length;
  const attempts=S.history.length;
  const avg=attempts?Math.round(S.history.reduce((a,h)=>a+h.score10,0)/attempts*10)/10:'–';
  const nWrong=Object.keys(S.wrong).length;
  let h=`<section class="hero"><h1>Ôn tập Toán 11 – Học kỳ 1</h1><p>Học từ căn bản: lý thuyết dễ hiểu → công thức → phương pháp giải từng dạng → ví dụ có lời giải → luyện tập và chấm điểm tự động.</p>
  <div class="row"><a class="btn acc" href="#/lesson/l1">▶ Bắt đầu học Bài 1</a><a class="btn sec" href="#/practice">✍️ Làm bài luyện tập</a><a class="btn sec" href="#/path">🧭 Lộ trình của tôi</a></div></section>
  <div class="stats card"><div class="stat"><b>${done}/${T.lessons.length}</b>bài đã học</div><div class="stat"><b>${total}</b>câu hỏi luyện tập</div><div class="stat"><b>${attempts}</b>lần làm bài · điểm TB ${avg}</div><div class="stat"><b>${nWrong}</b>câu cần làm lại</div></div>
  <div class="card"><b>Tiến độ học tập: ${pctDone()}%</b><div class="bar" style="margin-top:6px"><i style="width:${pctDone()}%"></i></div></div>
  <div class="grid"><a class="card toolcard" href="#/errorbook"><b>📕 DH Error Book</b><span>Sổ lỗi sai: phân loại, lời giải, gợi ý ôn lại, luyện lại (${nWrong} câu)</span></a><a class="card toolcard" href="#/path"><b>🧭 DH Learning Path</b><span>Kiểm tra đầu vào, kiến thức yếu theo dữ liệu, bài nên học tiếp</span></a><a class="card toolcard" href="#/stats"><b>📊 DH Student Analytics</b><span>Thống kê theo chương, dạng toán, tiến bộ qua các lần làm</span></a><a class="card toolcard" href="#/exams"><b>📝 Luyện đề</b><span>Đề nguyên văn từ các trường (THPT Dương Văn Thì), có hình vẽ lại</span></a></div><h2>Danh mục chương và bài</h2><div class="grid">`;
  T.chapters.forEach(c=>{
    const ls=lessonsOf(c.id);const d=ls.filter(l=>S.done[l.id]).length;
    h+=`<div class="card chcard" style="--c:${c.color}"><h3>Chương ${c.n}. ${esc(c.title)}</h3><div class="sub">${esc(c.sub)}</div><div class="bar" style="margin:8px 0"><i style="width:${100*d/ls.length}%"></i></div>`;
    ls.forEach(l=>{h+=`<a class="lessonlink" href="#/lesson/${l.id}"><span>Bài ${l.n}. ${esc(l.title)}</span><span>${S.done[l.id]?'✓':qOfLesson(l.id).length+' câu'}</span></a>`;});
    h+=`<div style="margin-top:10px"><a class="btn sm sec" href="#/practice/c:${c.id}">Luyện tập cả chương</a></div></div>`;
  });
  h+=`</div><div class="card warn" style="margin-top:16px"><b>Lưu ý:</b> đáp án và lời giải trong ngân hàng câu hỏi do DH CENTER biên soạn, tự kiểm tra và đang <b>chờ giáo viên duyệt</b>. Kết quả học tập lưu ngay trên trình duyệt của em (localStorage) — không đồng bộ giữa các thiết bị. <a href="#/about">Xem chi tiết</a>.</div>`;
  return h;
}

/* ---------- Bài học ---------- */
function selfPractice(qs){
  const pick=qs.filter(q=>q.lv==='NB'||q.lv==='TH').filter(q=>q.type!=='tf').slice(0,4);
  if(!pick.length)return '';
  return `<div class="card"><h3 style="margin-top:0">📝 Bài tập tự luyện có đáp án</h3><p class="muted">Tự làm trước, rồi mở đáp án để so sánh. Đáp án chờ GV duyệt.</p>`+pick.map((q,i)=>`<div class="qtext"><b>Bài ${i+1}.</b> ${q.q}${q.type==='mcq'?'<ol type="A">'+q.o.map(o=>`<li>${o}</li>`).join('')+'</ol>':''}</div><details><summary>Xem đáp án &amp; giải thích</summary><p><b>Đáp án:</b> ${correctText(q,[0,1,2,3])}</p>${solBlock(q)}</details>`).join('<hr>')+`</div>`;
}
function vLesson(id){
  const l=LESSON[id];if(!l)return '<div class="card">Không tìm thấy bài học. <a href="#/">Về trang chủ</a></div>';
  const i=T.lessons.indexOf(l),prev=T.lessons[i-1],next=T.lessons[i+1];
  const qs=qOfLesson(id);
  let h=`<div class="row"><a class="btn sm sec" href="#/">← Trang chủ</a><span style="color:var(--mut)">Chương ${CH[l.ch].n}. ${esc(CH[l.ch].title)}</span></div>
  <h1>Bài ${l.n}. ${esc(l.title)}</h1><p>${l.intro}</p><div class="srcnote"><b>Nguồn nội dung:</b> phần Lý thuyết · Công thức · Phương pháp · Ví dụ do <b>DH CENTER biên soạn bổ sung để giảng giải</b> theo chương trình Toán 11 (các PDF nguồn chỉ là đề cương bài tập, không có phần lý thuyết) – <b>cần giáo viên xác minh</b>. Câu luyện tập lấy từ PDF nguồn (xem trường 
  <div class="tabs" role="tablist"><button class="on" data-t="theory">📖 Lý thuyết</button><button data-t="formula">🧮 Công thức</button><button data-t="method">🧭 Phương pháp</button><button data-t="example">📝 Ví dụ</button><button data-t="practice">✍️ Luyện tập (${qs.length})</button></div>`;
  h+=`<section class="panel on" id="p-theory">${l.basics?`<div class="card basics"><span class="badge ext">Bổ sung · DH CENTER biên soạn · cần GV xác minh</span><h3 style="margin-top:4px">🌱 Kiến thức nền (cho em mất gốc)</h3>${l.basics}</div>`:""}<div class="card"><span class="badge ext">Bổ sung · DH CENTER biên soạn · cần GV xác minh</span>${l.theory}</div>${l.symbols?`<div class="card"><span class="badge ext">Bổ sung · cần GV xác minh</span><h3 style="margin-top:4px">🔤 Ý nghĩa ký hiệu</h3><table class="hist"><tr><th>Ký hiệu</th><th>Ý nghĩa</th></tr>${l.symbols.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join("")}</table></div>`:""}${l.conds?`<div class="card"><span class="badge ext">Bổ sung · cần GV xác minh</span><h3 style="margin-top:4px">✅ Điều kiện áp dụng &amp; lưu ý</h3><ul>${l.conds.map(c=>`<li>${c}</li>`).join("")}</ul></div>`:""}</section>`;
  h+=`<section class="panel" id="p-formula">`+l.formulas.map(f=>`<div class="formula"><div class="t">${f.t}</div><div>$$${f.f}$$</div>${f.n?`<div class="n">${f.n}</div>`:''}</div>`).join('')+`</section>`;
  h+=`<section class="panel" id="p-method">`+l.methods.map((m,k)=>`<div class="method"><h3>${m.name}</h3>
    <p><b>Nhận dạng:</b> ${m.recog}</p><p><b>Cách tư duy:</b> ${m.think}</p>
    <b>Các bước thực hiện:</b><ol>${m.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    <div class="sol"><b>Ví dụ giải chi tiết.</b><div>${m.ex.q}</div><details><summary>Xem lời giải</summary><div>${m.ex.sol}</div></details></div>
    <p><b>⚠ Lỗi thường gặp:</b></p><ul>${m.mistakes.map(s=>`<li>${s}</li>`).join('')}</ul>
    <div class="note"><b>💡 Mẹo kiểm tra kết quả:</b> ${m.tip}</div></div>`).join('')+`</section>`;
  h+=`<section class="panel" id="p-example">`+l.examples.map((e,k)=>`<div class="card"><b>Ví dụ ${k+1}.</b> ${e.q}<details><summary>Xem lời giải</summary><div class="sol">${e.sol}</div></details></div>`).join('')+(l.ex2||[]).map((e,k)=>`<div class="card"><span class="badge ext">Ví dụ bổ sung · cần GV xác minh</span> <b>Ví dụ ${l.examples.length+k+1}.</b> ${e.q}<details><summary>Xem lời giải từng bước</summary><div class="sol">${e.sol}</div></details></div>`).join('')+`</section>`;
  const byLv={};qs.forEach(q=>byLv[q.lv]=(byLv[q.lv]||0)+1);
  h+=`<section class="panel" id="p-practice"><div class="card"><p>Bài này có <b>${qs.length}</b> câu: ${Object.keys(LV).filter(k=>byLv[k]).map(k=>tag(k)+byLv[k]).join(' · ')||'—'}.</p>
   <div class="row"><a class="btn" href="#/practice/l:${id}">Làm bài luyện tập (có chấm điểm)</a><a class="btn sec" href="#/practice/c:${l.ch}">Luyện cả chương</a></div>
   <p style="color:var(--mut);font-size:14px">Chế độ <b>Luyện tập</b> cho xem đáp án từng câu; chế độ <b>Kiểm tra</b> chỉ hiện lời giải sau khi nộp bài.</p></div>${selfPractice(qs)}</section>`;
  h+=`<div class="card row"><button class="btn ${S.done[id]?'sec':'ok'}" id="doneBtn">${S.done[id]?'✓ Đã học xong (bấm để bỏ đánh dấu)':'✔ Đánh dấu đã học xong bài này'}</button></div>
   <div class="pn">${prev?`<a class="btn sec" href="#/lesson/${prev.id}">← Bài ${prev.n}</a>`:'<span></span>'}${next?`<a class="btn" href="#/lesson/${next.id}">Bài ${next.n}: ${esc(next.title.slice(0,28))}… →</a>`:'<a class="btn" href="#/practice">Sang luyện tập →</a>'}</div>`;
  return h;
}
function bindLesson(id){
  $$('.tabs button').forEach(b=>b.onclick=()=>{
    $$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
    $$('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.t));
  });
  $('#doneBtn').onclick=()=>{S.done[id]=!S.done[id];if(!S.done[id])delete S.done[id];save();renderSide(id);route();};
}

/* ---------- Luyện tập: cấu hình ---------- */
function vPracticeSetup(pre){
  let h=`<h1>✍️ Luyện tập &amp; kiểm tra</h1><div class="card form"><label for="scope">Phạm vi</label><select id="scope"><option value="all">Tổng hợp – tất cả các bài (${T.questions.length} câu)</option><option value="wrong">Làm lại các câu đã sai (${Object.keys(S.wrong).length} câu)</option>`;
  T.chapters.forEach(c=>{
    h+=`<optgroup label="Chương ${c.n}. ${esc(c.title)}"><option value="c:${c.id}">Cả chương ${c.n}</option>`;
    lessonsOf(c.id).forEach(l=>h+=`<option value="l:${l.id}">Bài ${l.n}. ${esc(l.title.slice(0,50))} (${qOfLesson(l.id).length})</option>`);
    h+='</optgroup>';
  });
  h+=`</select>
  <label>Hoặc chọn nhiều chương (nếu tick, sẽ dùng thay cho ô Phạm vi)</label><div>${T.chapters.map(c=>`<label class="chk"><input type="checkbox" class="chc" value="${c.id}"> Chương ${c.n}</label>`).join('')}</div>
  <label for="kind">Dạng toán <small style="color:var(--mut)">(phân loại tự động theo từ khóa, chờ GV rà soát)</small></label><select id="kind"><option value="">Tất cả các dạng</option>${T.lessons.map(l=>`<optgroup label="Bài ${l.n}. ${esc(l.title.slice(0,40))}">${T.kindsOf(l.id).map(k=>`<option value="${l.id}|${esc(k)}">${esc(k)} (${T.questions.filter(q=>q.lesson===l.id&&q.kind===k).length})</option>`).join('')}</optgroup>`).join('')}</select>
  <label>Mức độ</label><div>${Object.keys(LV).map(k=>`<label class="chk"><input type="checkbox" class="lvc" value="${k}" checked> ${LV[k]}</label>`).join('')}</div>
  <label>Bộ lọc khác</label><div><label class="chk"><input type="checkbox" id="unseen"> Chỉ câu chưa làm lần nào (${T.questions.filter(q=>!S.qs[q.id]).length} câu)</label></div>
  <label for="cnt">Số câu tối đa (0 = tất cả)</label><input id="cnt" type="number" min="0" max="500" value="0">
  <label>Chế độ</label><div><label class="chk"><input type="radio" name="mode" value="practice" checked> Luyện tập (xem đáp án ngay sau mỗi câu)</label><br><label class="chk"><input type="radio" name="mode" value="exam"> Kiểm tra (chỉ hiện lời giải sau khi nộp bài)</label></div>
  <label>Tuỳ chọn</label><div><label class="chk"><input type="checkbox" id="shq" checked> Trộn câu hỏi</label><label class="chk"><input type="checkbox" id="sho" checked> Trộn đáp án (câu trắc nghiệm)</label></div>
  <label for="tm">Đồng hồ làm bài (phút, 0 = không giới hạn)</label><input id="tm" type="number" min="0" max="300" value="0">
  <p id="avail" style="color:var(--mut)"></p><button class="btn" id="go">▶ Bắt đầu làm bài</button></div>
  <div class="card warn">Cách chấm: trắc nghiệm đúng = 1 điểm; đúng/sai tính theo số ý đúng (1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 điểm); trả lời ngắn nhập số (dùng dấu , hoặc .). Điểm quy về thang 10. Câu bỏ trống tính 0 điểm nhưng <b>không</b> bị ghi là câu sai.</div>`;
  return h;
}
function poolFor(o){
  let p=T.questions;
  if(o.chs&&o.chs.length){const ids=o.chs.flatMap(c=>lessonsOf(c).map(l=>l.id));p=p.filter(q=>ids.indexOf(q.lesson)>=0);}
  else if(o.scope==='wrong')p=p.filter(q=>S.wrong[q.id]);
  else if(o.scope.startsWith('c:')){const ids=lessonsOf(o.scope.slice(2)).map(l=>l.id);p=p.filter(q=>ids.indexOf(q.lesson)>=0);}
  else if(o.scope.startsWith('l:'))p=p.filter(q=>q.lesson===o.scope.slice(2));
  if(o.kind){const [l,k]=o.kind.split('|');p=p.filter(q=>q.lesson===l&&q.kind===k);}
  if(o.unseen)p=p.filter(q=>!S.qs[q.id]);
  return p.filter(q=>o.lvs.indexOf(q.lv)>=0);
}
function readSetup(){
  return {scope:$('#scope').value,chs:$$('.chc:checked').map(x=>x.value),kind:$('#kind').value,unseen:$('#unseen').checked,lvs:$$('.lvc:checked').map(x=>x.value)};
}
function bindSetup(pre){
  const sc=$('#scope');if(pre&&[...sc.options].some(o=>o.value===pre))sc.value=pre;
  const upd=()=>{$('#avail').textContent='Số câu phù hợp: '+poolFor(readSetup()).length;};
  $$('#main select,#main input').forEach(x=>x.addEventListener('change',upd));upd();
  $('#go').onclick=()=>{
    const o=readSetup();let p=poolFor(o);
    if(!p.length){toast('Không có câu hỏi phù hợp với lựa chọn.');return;}
    if($('#shq').checked)p=shuffle(p);
    const c=parseInt($('#cnt').value,10)||0;if(c>0)p=p.slice(0,c);
    let label=sc.options[sc.selectedIndex].text.replace(/\s*\(\d+ câu\)$/,'');
    if(o.chs.length)label='Chương '+o.chs.map(c=>CH[c].n).join(', ');
    if(o.kind)label+=' · '+o.kind.split('|')[1];
    if(o.unseen)label+=' · chưa làm';
    startRun({scope:sc.value,label,mode:document.querySelector('input[name=mode]:checked').value,shuffleOpts:$('#sho').checked,minutes:parseInt($('#tm').value,10)||0},p);
  };
}
/* ---------- Làm bài ---------- */
let RUN=null;
const EXTRA={};
function startRun(cfg,qs){
  RUN={cfg,start:Date.now(),items:qs.map(q=>{
    const perm=q.type==='mcq'?(cfg.shuffleOpts?shuffle([0,1,2,3].slice(0,q.o.length)):q.o.map((_,i)=>i)):null;
    return {q,perm,given:q.type==='tf'?[null,null,null,null]:null,checked:false};
  }),deadline:cfg.minutes>0?Date.now()+cfg.minutes*60000:0,done:false};
  location.hash='#/run';
}
function qHead(it,idx,showSt){
  const q=it.q;
  return `<div class="qh"><b>${q.no?esc(q.no):'Câu '+(idx+1)}</b>${tag(q.lv)}<span>${q.type==='mcq'?'Trắc nghiệm':q.type==='tf'?'Đúng/Sai':'Trả lời ngắn'}</span><span>· Nguồn: ${esc(q.src)}</span></div>`;
}
function qBody(it,idx){
  const q=it.q;let h=`<div class="qtext">${q.q}</div>${q.fig?`<div class="qfig">${q.fig}</div>`:''}`;
  if(q.type==='mcq'){
    h+='<div class="opts">'+it.perm.map((oi,k)=>`<label class="opt" data-k="${k}"><input type="radio" name="q${idx}" value="${k}"><span class="l">${LET[k]}.</span><span>${q.o[oi]}</span></label>`).join('')+'</div>';
  }else if(q.type==='tf'){
    h+=q.o.map((s,k)=>`<div class="tfrow" data-k="${k}"><div><b>${'abcd'[k]})</b> ${s}</div><div class="tfbtn"><label><input type="radio" name="q${idx}_${k}" value="1"><span>Đúng</span></label><label><input type="radio" name="q${idx}_${k}" value="0"><span>Sai</span></label></div></div>`).join('');
  }else{
    h+=`<input class="short" type="text" inputmode="decimal" name="q${idx}" placeholder="Nhập đáp số" autocomplete="off">`;
  }
  return h;
}
function vRun(){
  if(!RUN||RUN.done)return `<div class="card">Chưa có bài làm đang mở. <a class="btn" href="#/practice">Tạo bài luyện tập</a></div>`;
  const ex=RUN.cfg.mode==='exam';
  let h=`<div class="runbar"><b>${esc(RUN.cfg.label)}</b><span>${ex?'Chế độ kiểm tra':'Chế độ luyện tập'}</span><span id="ans">Đã làm 0/${RUN.items.length}</span><span class="time" id="clock">00:00</span><button class="btn sm ok" id="submit">Nộp bài</button></div>`;
  RUN.items.forEach((it,i)=>{
    h+=`<div class="card ques" id="Q${i}">${qHead(it,i)}${qBody(it,i)}${ex?'':`<div class="row"><button class="btn sm sec chk-btn" data-i="${i}">Kiểm tra câu này</button></div><div class="fb" id="fb${i}"></div>`}</div>`;
  });
  h+=`<div class="card row"><button class="btn ok" id="submit2">Nộp bài</button><a class="btn sec" href="#/practice" onclick="return confirm('Thoát và bỏ bài đang làm?')">Thoát</a></div>`;
  return h;
}
function readAnswer(it,i){
  const q=it.q;
  if(q.type==='mcq'){const c=document.querySelector(`input[name=q${i}]:checked`);it.given=c?parseInt(c.value,10):null;}
  else if(q.type==='tf'){it.given=[0,1,2,3].map(k=>{const c=document.querySelector(`input[name=q${i}_${k}]:checked`);return c?c.value==='1':null;});}
  else{const e=document.querySelector(`input[name=q${i}]`);it.given=e&&e.value.trim()?e.value.trim():null;}
}
function answered(it){const g=it.given;if(g===null)return false;if(Array.isArray(g))return g.some(x=>x!==null);return true;}
function grade(q,given,perm){
  if(q.type==='mcq'){if(given===null)return {pts:0,ok:false};const ok=perm[given]===q.a;return {pts:ok?1:0,ok};}
  if(q.type==='tf'){const n=q.a.filter((v,k)=>given&&given[k]===v).length;const pts=[0,0.1,0.25,0.5,1][n];return {pts,ok:n===4,n};}
  const v=given===null?null:parseNum(given);const ok=v!==null&&Math.abs(v-q.a)<=(q.tol||0)+1e-9;return {pts:ok?1:0,ok};
}
function correctText(q,perm){
  if(q.type==='mcq'){const k=perm.indexOf(q.a);return `${LET[k]}. ${q.o[q.a]}`;}
  if(q.type==='tf')return q.a.map((v,k)=>'abcd'[k]+') '+(v?'Đúng':'Sai')).join(' · ');
  return String(q.a).replace('.',',');
}
function givenText(q,it){
  const g=it.given;if(g===null||(Array.isArray(g)&&g.every(x=>x===null)))return '<i>Chưa trả lời</i>';
  if(q.type==='mcq')return `${LET[g]}. ${q.o[it.perm[g]]}`;
  if(q.type==='tf')return g.map((v,k)=>'abcd'[k]+') '+(v===null?'–':v?'Đúng':'Sai')).join(' · ');
  return esc(g);
}
T.reviewAll=()=>{try{return JSON.parse(localStorage.getItem('dhc_t11_review')||'{}');}catch(e){return {};}};
T.reviewTag=q=>{const r=T.reviewAll()[q.id];if(r&&r.st==='APPROVED')return '<span class="tag ok">Đã được GV duyệt trên máy này'+(r.by?' ('+esc(r.by)+')':'')+'</span>';if(r&&r.st==='REJECTED')return '<span class="tag ai">GV đánh dấu cần sửa'+(r.note?': '+esc(r.note):'')+'</span>';if(T.verified&&T.verified[q.id])return '<span class="tag ok">Đã kiểm chứng độc lập ('+(T.verified[q.id]==='N'?'tính bằng máy':'giải lại thủ công')+') · chờ GV xác nhận</span>';return '<span class="tag ai">Đáp án do DH CENTER biên soạn · chờ GV duyệt</span>';};function solBlock(q){
  return `<div class="sol"><b>Lời giải.</b> ${q.sol}</div><p><b>Vì sao đúng / lỗi hay gặp:</b> ${q.rev?q.rev:''} <a href="#/lesson/${q.lesson}">Ôn lại: Bài ${LESSON[q.lesson].n}. ${esc(LESSON[q.lesson].title)}</a></p>${T.reviewTag(q)}`;
}
function bindRun(){
  const upd=()=>{if(!RUN||RUN.done||!$('#ans'))return;RUN.items.forEach((it,i)=>readAnswer(it,i));const n=RUN.items.filter(answered).length;$('#ans').textContent=`Đã làm ${n}/${RUN.items.length}`;
    RUN.items.forEach((it,i)=>$$('.opt',$('#Q'+i)).forEach(o=>o.classList.toggle('sel',it.given!==null&&String(it.given)===o.dataset.k)));};
  $('#main').addEventListener('input',upd);$('#main').addEventListener('change',upd);
  $$('.chk-btn').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i,it=RUN.items[i];readAnswer(it,i);
    if(!answered(it)){toast('Hãy chọn/nhập đáp án trước.');return;}
    const g=grade(it.q,it.given,it.perm);it.checked=true;
    const card=$('#Q'+i);
    if(it.q.type==='mcq')$$('.opt',card).forEach(o=>{const k=+o.dataset.k;o.classList.remove('right','wrong');if(it.perm[k]===it.q.a)o.classList.add('right');else if(it.given===k)o.classList.add('wrong');});
    if(it.q.type==='tf')$$('.tfrow',card).forEach(r=>{const k=+r.dataset.k;r.classList.remove('right','wrong');if(it.given[k]!==null)r.classList.add(it.given[k]===it.q.a[k]?'right':'wrong');});
    $('#fb'+i).innerHTML=`<p><span class="verdict ${g.ok?'ok':g.pts>0?'part':'bad'}">${g.ok?'✔ Chính xác':g.pts>0?'◐ Đúng một phần':'✘ Chưa đúng'}</span> Đáp án: <b>${correctText(it.q,it.perm)}</b></p>`+solBlock(it.q);
    typeset($('#fb'+i));
  });
  const tick=()=>{
    if(!RUN||RUN.done||!$('#clock'))return;
    const el=$('#clock');
    if(RUN.deadline){const left=(RUN.deadline-Date.now())/1000;el.textContent='⏳ '+fmtTime(left);el.classList.toggle('low',left<60);if(left<=0){submit(true);return;}}
    else el.textContent='⏱ '+fmtTime((Date.now()-RUN.start)/1000);
  };
  tick();clearInterval(bindRun._t);bindRun._t=setInterval(tick,1000);
  $('#submit').onclick=$('#submit2').onclick=()=>submit(false);
}
function submit(auto){
  if(!RUN||RUN.done)return;
  RUN.items.forEach((it,i)=>{if($('#Q'+i))readAnswer(it,i);});
  const un=RUN.items.filter(it=>!answered(it)).length;
  if(!auto&&un>0&&!confirm(`Còn ${un} câu chưa làm. Vẫn nộp bài?`))return;
  clearInterval(bindRun._t);
  RUN.done=true;
  const items=RUN.items.map(it=>{const g=grade(it.q,it.given,it.perm);return {qid:it.q.id,given:it.given,perm:it.perm,pts:g.pts,ok:g.ok};});
  const total=items.length,sum=items.reduce((a,x)=>a+x.pts,0);
  const rec={id:'r'+Date.now(),ts:Date.now(),mode:RUN.cfg.mode,label:RUN.cfg.label,total,correct:items.filter(x=>x.ok).length,points:Math.round(sum*100)/100,score10:Math.round(sum/total*1000)/100,sec:Math.round((Date.now()-RUN.start)/1000),auto:!!auto,items};
  S.history.unshift(rec);if(S.history.length>100)S.history.length=100;
  if(RUN.cfg.placement)rec.placement=true;
  items.forEach(x=>{
    if(!hasAnswer(x.given))return; /* chưa làm: không tính là sai, không vào thống kê theo câu */
    const q=QUES[x.qid];const e=S.qs[x.qid]||(S.qs[x.qid]={n:0,ok:0});e.n++;if(x.ok)e.ok++;e.ts=rec.ts;e.last=x.ok?1:0;
    if(x.ok)delete S.wrong[x.qid];
    else{const old=S.wrong[x.qid];S.wrong[x.qid]={ts:rec.ts,n:((old&&old.n)||0)+1,err:errKind(q,x.given),reason:(old&&old.reason)||''};}
  });
  save();RUN=null;
  location.hash='#/result/'+rec.id;
}

/* ---------- Kết quả ---------- */
function vResult(id){
  const r=S.history.find(x=>x.id===id);
  if(!r)return '<div class="card">Không tìm thấy kết quả. <a href="#/history">Xem lịch sử</a></div>';
  const wrongs=r.items.filter(x=>!x.ok).map(x=>x.qid);
  let h=`<h1>Kết quả làm bài</h1><div class="card"><div class="score">${r.score10.toFixed(2).replace('.',',')}/10</div>
  <p>${esc(r.label)} · ${r.mode==='exam'?'Kiểm tra':'Luyện tập'} · ${fmtDate(r.ts)} · Thời gian ${fmtTime(r.sec)}${r.auto?' (hết giờ, tự nộp)':''}<br>Đúng hoàn toàn <b>${r.correct}/${r.total}</b> câu · ${r.points} điểm</p>
  <div class="row"><a class="btn" href="#/practice">Làm bài khác</a>${wrongs.length?`<button class="btn bad" id="redo">Làm lại ${wrongs.length} câu sai</button>`:''}<a class="btn sec" href="#/history">Lịch sử</a></div></div>
  <h2>Xem lại từng câu</h2>`;
  r.items.forEach((x,i)=>{
    const q=QUES[x.qid];if(!q){h+=`<div class="card">Câu ${i+1}: không còn trong ngân hàng.</div>`;return;}
    const it={q,perm:x.perm,given:x.given};
    h+=`<div class="card ques"><div class="qh"><b>Câu ${i+1}</b>${tag(q.lv)}<span class="verdict ${x.ok?'ok':x.pts>0?'part':'bad'}">${x.ok?'Đúng':x.pts>0?'Đúng một phần ('+x.pts+' điểm)':'Sai'}</span><span>· Nguồn: ${esc(q.src)}</span></div>
    <div class="qtext">${q.q}</div>`;
    if(q.type==='mcq'){h+='<div class="opts">'+x.perm.map((oi,k)=>`<div class="opt ${oi===q.a?'right':(x.given===k?'wrong':'')}"><span class="l">${LET[k]}.</span><span>${q.o[oi]}</span></div>`).join('')+'</div>';}
    else if(q.type==='tf'){h+=q.o.map((s,k)=>`<div class="tfrow ${x.given&&x.given[k]!==null?(x.given[k]===q.a[k]?'right':'wrong'):'wrong'}"><div><b>${'abcd'[k]})</b> ${s}</div><div>Bạn: <b>${x.given&&x.given[k]!==null?(x.given[k]?'Đúng':'Sai'):'–'}</b> · Đáp án: <b>${q.a[k]?'Đúng':'Sai'}</b></div></div>`).join('');}
    else h+=`<p>Bạn trả lời: <b>${givenText(q,it)}</b></p>`;
    h+=`<p><b>Đáp án đúng:</b> ${correctText(q,x.perm)}</p>${solBlock(q)}</div>`;
  });
  return h;
}
function bindResult(id){
  const b=$('#redo');if(!b)return;
  const r=S.history.find(x=>x.id===id);
  b.onclick=()=>{const qs=r.items.filter(x=>!x.ok).map(x=>QUES[x.qid]).filter(Boolean);startRun({scope:'redo',label:'Làm lại câu sai – '+r.label,mode:'practice',shuffleOpts:true,minutes:0},shuffle(qs));};
}

/* ---------- Lịch sử & câu sai ---------- */
function vHistory(){
  let h='<h1>🕘 Lịch sử làm bài</h1>';
  if(!S.history.length)return h+'<div class="card">Chưa có bài làm nào. <a class="btn" href="#/practice">Làm bài ngay</a></div>';
  h+='<div class="card" style="overflow-x:auto"><table class="hist"><tr><th>Thời gian</th><th>Phạm vi</th><th>Chế độ</th><th>Đúng</th><th>Điểm /10</th><th>Thời lượng</th><th></th></tr>';
  S.history.forEach(r=>{h+=`<tr><td>${fmtDate(r.ts)}</td><td>${esc(r.label)}</td><td>${r.mode==='exam'?'Kiểm tra':'Luyện tập'}</td><td>${r.correct}/${r.total}</td><td><b>${r.score10.toFixed(2).replace('.',',')}</b></td><td>${fmtTime(r.sec)}</td><td><a href="#/result/${r.id}">Xem lại</a></td></tr>`;});
  h+='</table></div><div class="card row"><button class="btn bad sm" id="clr">Xóa toàn bộ lịch sử &amp; tiến độ</button><span style="color:var(--mut);font-size:14px">Dữ liệu chỉ nằm trong trình duyệt này.</span></div>';
  return h;
}
function bindHistory(){const b=$('#clr');if(b)b.onclick=()=>{if(confirm('Xóa toàn bộ lịch sử làm bài, câu sai và tiến độ đã học? Không thể hoàn tác.')){S={done:{},history:[],wrong:{},qs:{},profile:S.profile||{name:''}};save();renderSide('');route();}};}
/* ---------- Giới thiệu / giới hạn ---------- */
function vAbout(){
  const n=T.questions.length,by={mcq:0,tf:0,short:0};T.questions.forEach(q=>by[q.type]++);
  return `<h1>ℹ️ Giới hạn &amp; nguồn tài liệu (v1.3.1)</h1>
  <div class="card"><h3>Dữ liệu học tập lưu ở đâu?</h3><p>Điểm, lịch sử, câu sai, bài đã học được lưu bằng <b>localStorage</b> của trình duyệt trên máy đang dùng. Hệ quả: <b>không đồng bộ</b> giữa điện thoại và máy tính; xóa dữ liệu trình duyệt hoặc dùng chế độ ẩn danh sẽ mất; giáo viên chưa xem được kết quả của học sinh. Phiên bản này không có tài khoản, không có backend.</p></div>
  <div class="card"><h3>Ngân hàng câu hỏi</h3><p>${n} câu (${by.mcq} trắc nghiệm, ${by.tf} đúng/sai, ${by.short} trả lời ngắn) thuộc ${T.lessons.length} bài / ${T.chapters.length} chương. Các câu được chuyển soạn từ các PDF đề cương trong thư mục TOÁN 11; <b>các PDF nguồn không kèm đáp án</b> nên đáp án và lời giải do DH CENTER tự giải, tự kiểm tra lại và đánh dấu <b>“chờ giáo viên duyệt”</b>. Một số câu có hình vẽ trong đề gốc chưa được đưa vào bản này.</p></div>
  <div class="card"><h3>Kiểm kê 4 file PDF nguồn</h3><table class="hist"><tr><th>File</th><th>Số trang</th><th>Tình trạng xử lý</th></tr>
  <tr><td>THPT VĨNH LỘC.pdf</td><td>24</td><td>Đã đọc cả 24 trang và nạp các câu giải được: lượng giác, dãy số, CSC, CSN, giới hạn, hàm liên tục, quan hệ song song, thống kê. Không nạp: câu bị lỗi in/mất dữ kiện (tr.19 Câu 10 bảng bóng đèn có nhóm trùng; tr.19 Câu 12 số lần sự cố; tr.21 Câu 2 mất hàm số; tr.22 Câu 10, 11 có hai nghiệm; tr.22 Câu 15 kết quả cỡ $10^{-15}$; tr.16 Câu 1), câu trùng với đề khác.</td></tr>
  <tr><td>THPT VĨNH LỘC - BỘ 2.pdf</td><td>6</td><td>Đã đọc cả 6 trang (Đề Final 1, 2, 3) và nạp các câu giải được.</td></tr>
  <tr><td>THPT PHƯỚC LONG.pdf</td><td>27</td><td>Đã đọc cả 27 trang (Đề 1–7) và nạp các câu giải được. <b>Không nạp</b> một số câu: câu cần hình vẽ mà đề không đủ dữ kiện bằng chữ (vòng quay Mặt trời Đề 3), câu số liệu in sai/mất dữ liệu (Đề 3 Phần 2 Câu 3; Đề 4 Phần 2 Câu 3 ý d; Đề 7 Phần 2 Câu 3), câu có nhiều đáp án hoặc đơn vị không rõ (Đề 5 Câu 21; Đề 6 Phần 3 Câu 2; Đề 7 Phần 3 Câu 3), câu trùng đã nạp. Một số câu có đáp án gốc không khớp đã được chuyển sang dạng nhập số.</td></tr>
  <tr><td>THPT DƯƠNG VĂN THÌ.pdf</td><td>22</td><td>Đã đọc cả 22 trang (đề 1–5 và các trang bài giải tay của học sinh) và nạp các câu giải được. Dấu khoanh/bài giải tay trong PDF chỉ dùng để đối chiếu, <b>không</b> dùng làm đáp án (một số dấu khoanh sai). Không nạp: câu cần xem hình (đồ thị) hoặc bị mất đề ở mép trang, câu tự luận chứng minh dài (chỉ chuyển thành câu Đúng/Sai).</td></tr></table>
  <p style="color:var(--mut)">Vì vậy đây <b>chưa phải</b> toàn bộ ngân hàng câu hỏi của bộ tài liệu; sẽ bổ sung ở các bản sau.</p></div>
  <div class="card"><h3>Chức năng v1.3.1 và giới hạn</h3><ul><li><b>Đã có (chạy trên trình duyệt):</b> DH Error Book, DH Learning Path (kiểm tra đầu vào, đánh giá theo dữ liệu), DH Student Analytics, luyện theo bài/chương/nhiều chương/mức độ/dạng toán/câu chưa làm/câu sai, xuất–nhập file kết quả, liên kết bài giao.</li><li><b>Chưa có – cần backend (Google Apps Script + Sheets hoặc máy chủ):</b> tài khoản và phân quyền học sinh/giáo viên, giáo viên xem tiến độ tự động, giao bài theo lớp có hạn nộp, đồng bộ nhiều thiết bị. Không có đăng nhập hay bảo mật thật trong bản này.</li><li><b>Dạng toán</b> được phân loại tự động theo từ khóa, chưa được giáo viên rà soát.</li><li>Học liệu bổ sung (kiến thức nền, ký hiệu, điều kiện, ví dụ bổ sung) do DH CENTER biên soạn, cần giáo viên xác minh; đáp án ngân hàng câu hỏi vẫn chờ duyệt.</li><li>Câu có hình vẽ của đề gốc chưa đưa vào; bài đang làm dở sẽ mất nếu tải lại trang.</ul></div>`;
}

/* ---------- Router ---------- */
function route(){
  const hash=location.hash||'#/';
  const p=hash.slice(2).split('/');
  const main=$('#main');let html='',cur='',after=null;
  if(p[0]!=='run'&&RUN&&!RUN.done){clearInterval(bindRun._t);}
  switch(p[0]){
    case '':case undefined:html=vHome();cur='home';break;
    case 'lesson':html=vLesson(p[1]);cur=p[1];after=()=>{if(LESSON[p[1]])bindLesson(p[1]);};break;
    case 'practice':html=vPracticeSetup(p[1]?decodeURIComponent(p.slice(1).join('/')):'');cur='practice';after=()=>bindSetup(p[1]?decodeURIComponent(p.slice(1).join('/')):'');break;
    case 'run':html=vRun();cur='practice';after=()=>{if(RUN&&!RUN.done)bindRun();};break;
    case 'result':html=vResult(p[1]);after=()=>bindResult(p[1]);break;
    case 'history':html=vHistory();after=bindHistory;break;
    case 'about':html=vAbout();break;
    default:if(EXTRA[p[0]]){const v=EXTRA[p[0]](p.slice(1).map(decodeURIComponent));html=v.html;cur=v.cur||'';after=v.after||null;}else html='<div class="card">Không tìm thấy trang. <a href="#/">Về trang chủ</a></div>';
  }
  main.innerHTML=html;renderSide(cur);typeset(main);if(after)after();
  window.scrollTo(0,0);
}
window.__t11run=()=>RUN; /* chỉ phục vụ kiểm thử tự động */
window.addEventListener('hashchange',route);
window.addEventListener('beforeunload',e=>{if(RUN&&!RUN.done&&RUN.items.some(answered)){e.preventDefault();e.returnValue='';}});
window.addEventListener('error',e=>{console.error('DH error',e.message);});
T.app={S:()=>S,setS:x=>{S=x;},save,$,$$,esc,tag,LV,LET,QUES,LESSON,CH,lessonsOf,qOfLesson,fmtTime,fmtDate,startRun,typeset,correctText,solBlock,toast,poolFor,shuffle,REASONS,EXTRA,hasAnswer,renderSide,start:route,route};
})();
