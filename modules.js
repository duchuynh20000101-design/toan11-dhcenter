/* DH CENTER – Toán 11: DH ERROR BOOK, DH LEARNING PATH, DH STUDENT ANALYTICS, Học sinh–Giáo viên (client-only).
 * Chạy hoàn toàn trên trình duyệt (localStorage). KHÔNG có đăng nhập, KHÔNG có bảo mật thật, KHÔNG đồng bộ máy chủ. */
(function(){
'use strict';
const T=window.T11,A=T.app;if(!A)return;
const {$,$$,esc,tag,LV,QUES,LESSON,CH,lessonsOf,qOfLesson,fmtTime,fmtDate,startRun,typeset,correctText,solBlock,toast,poolFor,shuffle,REASONS,EXTRA}=A;
const S=()=>A.S();
const MIN_N=5; /* số lượt trả lời tối thiểu trên một bài/dạng trước khi đánh giá */
const pc=x=>x==null?'–':Math.round(x*100)+'%';
const typeName=q=>q.type==='mcq'?'Trắc nghiệm':q.type==='tf'?'Đúng/Sai':'Trả lời ngắn';
function agg(fn){let n=0,ok=0,uniq=0;const s=S().qs;for(const id in s){const q=QUES[id];if(!q||!fn(q))continue;n+=s[id].n;ok+=s[id].ok;uniq++;}return {n,ok,uniq,acc:n?ok/n:null};}
function level(a){if(a.n<MIN_N)return {k:'na',t:'Chưa đủ dữ liệu (cần ≥ '+MIN_N+' lượt trả lời)'};return a.acc<0.5?{k:'weak',t:'Yếu'}:a.acc<0.8?{k:'mid',t:'Trung bình'}:{k:'good',t:'Vững'};}
function pill(l){return `<span class="pill ${l.k}">${l.t}</span>`;}
function bar(v){return `<div class="bar sm"><i style="width:${v==null?0:Math.round(v*100)}%"></i></div>`;}
function runSet(qs,label,mode,opt){
  if(!qs.length){toast('Không có câu phù hợp.');return;}
  startRun(Object.assign({scope:'custom',label,mode:mode||'practice',shuffleOpts:true,minutes:0},opt||{}),shuffle(qs));
}
function allLv(){return Object.keys(LV);}
function poolOf(o){return poolFor(Object.assign({scope:'all',chs:[],kind:'',unseen:false,lvs:allLv()},o));}
/* nút hành động chung: data-act */
function bindActs(root){
  $$('[data-act]',root||document).forEach(b=>b.onclick=()=>{
    const a=b.dataset.act,v=b.dataset.v||'';
    if(a==='lesson')poolGo({scope:'l:'+v},'Bài '+LESSON[v].n);
    else if(a==='kind'){const [l,k]=v.split('|');poolGo({scope:'l:'+l,kind:v},'Bài '+LESSON[l].n+' · '+k);}
    else if(a==='unseen')poolGo({scope:'l:'+v,unseen:true},'Bài '+LESSON[v].n+' · chưa làm');
    else if(a==='hard')poolGo({scope:'l:'+v,lvs:['VD','VDC']},'Bài '+LESSON[v].n+' · vận dụng');
    else if(a==='wrongl')runSet(Object.keys(S().wrong).map(i=>QUES[i]).filter(q=>q&&q.lesson===v),'Câu sai · Bài '+LESSON[v].n);
  });
}
function poolGo(o,label){runSet(poolOf(o),label,'practice');}

/* ============ DH ERROR BOOK ============ */
let EB={lesson:'',reason:'',err:''};
EXTRA.errorbook=EXTRA.wrong=function(){
  const w=S().wrong;const ids=Object.keys(w).filter(i=>QUES[i]);
  let h='<h1>📕 DH Error Book – Sổ lỗi sai</h1>';
  if(!ids.length)return {cur:'errorbook',html:h+'<div class="card">Chưa có câu sai nào. Làm bài luyện tập hoặc kiểm tra để hệ thống ghi nhận lỗi sai. <a class="btn" href="#/practice">Làm bài</a></div><div class="card warn">Câu bỏ trống không bị ghi là câu sai. Câu sẽ được gỡ khỏi sổ khi em làm đúng.</div>'};
  const cnt=(f)=>{const m={};ids.forEach(i=>{const k=f(i);m[k]=(m[k]||0)+1;});return m;};
  const byErr=cnt(i=>w[i].err||'Chưa phân loại'),byRea=cnt(i=>w[i].reason||'(em chưa tự phân loại)'),byL=cnt(i=>QUES[i].lesson);
  h+=`<div class="card"><b>${ids.length}</b> câu đang trong sổ. <span class="muted">Phân loại lỗi tự động dựa trên cách em trả lời (không phải đánh giá nguyên nhân). Em có thể tự chọn nguyên nhân cho từng câu.</span>
   <div class="chips"><b>Kiểu sai:</b> ${Object.keys(byErr).map(k=>`<span class="chip">${esc(k)}: ${byErr[k]}</span>`).join('')}</div>
   <div class="chips"><b>Nguyên nhân em chọn:</b> ${Object.keys(byRea).map(k=>`<span class="chip">${esc(k)}: ${byRea[k]}</span>`).join('')}</div></div>`;
  /* đề xuất ôn lại */
  const rec=Object.keys(byL).sort((a,b)=>byL[b]-byL[a]).slice(0,3);
  h+=`<div class="card"><h3 style="margin-top:0">Đề xuất ôn lại (theo số câu sai)</h3>`+rec.map(l=>{
    const ks={};ids.filter(i=>QUES[i].lesson===l).forEach(i=>ks[QUES[i].kind]=(ks[QUES[i].kind]||0)+1);
    const topK=Object.keys(ks).sort((a,b)=>ks[b]-ks[a])[0];
    return `<div class="rec"><b>Bài ${LESSON[l].n}. ${esc(LESSON[l].title)}</b> – ${byL[l]} câu sai, nhiều nhất ở dạng “${esc(topK)}”.<div class="row"><a class="btn sm sec" href="#/lesson/${l}">1. Đọc lại lý thuyết &amp; phương pháp</a><button class="btn sm" data-act="kind" data-v="${l}|${esc(topK)}">2. Luyện dạng này</button><button class="btn sm bad" data-act="wrongl" data-v="${l}">3. Làm lại câu sai của bài</button></div></div>`;}).join('')+`</div>`;
  /* bộ lọc */
  h+=`<div class="card form"><label>Lọc theo bài</label><select id="ebL"><option value="">Tất cả</option>${Object.keys(byL).map(l=>`<option value="${l}" ${EB.lesson===l?'selected':''}>Bài ${LESSON[l].n} (${byL[l]})</option>`).join('')}</select>
   <label>Lọc theo nguyên nhân em chọn</label><select id="ebR"><option value="">Tất cả</option>${['',...REASONS].map(r=>`<option value="${esc(r||'(chưa chọn)')}" ${EB.reason===(r||'(chưa chọn)')?'selected':''}>${esc(r||'(chưa chọn)')}</option>`).slice(0).join('')}</select>
   <div class="row"><button class="btn bad" id="ebGo">Luyện lại các câu đang lọc</button></div></div><div id="ebList"></div>`;
  return {cur:'errorbook',html:h,after:()=>{
    bindActs();
    const draw=()=>{
      EB.lesson=$('#ebL').value;EB.reason=$('#ebR').value;
      const f=ids.filter(i=>(!EB.lesson||QUES[i].lesson===EB.lesson)&&(!EB.reason||(w[i].reason||'(chưa chọn)')===EB.reason));
      $('#ebList').innerHTML=f.map(i=>{const q=QUES[i];return `<div class="card eb"><div class="qh"><b>${esc(q.id)}</b>${tag(q.lv)}<span>${typeName(q)}</span><span class="chip">${esc(q.kind)}</span><span class="chip bad">${esc(w[i].err||'')}</span><span>sai ${w[i].n} lần · ${fmtDate(w[i].ts)}</span></div>
        <div class="qtext">${q.q}</div>
        <div class="row"><label style="margin:0">Nguyên nhân em nghĩ: <select class="ebr" data-id="${i}"><option value="">(chưa chọn)</option>${REASONS.map(r=>`<option ${w[i].reason===r?'selected':''}>${esc(r)}</option>`).join('')}</select></label><a class="btn sm sec" href="#/lesson/${q.lesson}">Ôn: Bài ${LESSON[q.lesson].n}</a></div>
        <details><summary>Xem đáp án &amp; lời giải</summary><p><b>Đáp án:</b> ${correctText(q,[0,1,2,3])}</p>${solBlock(q)}</details></div>`;}).join('')||'<div class="card">Không có câu nào khớp bộ lọc.</div>';
      typeset($('#ebList'));
      $$('.ebr').forEach(s=>s.onchange=()=>{S().wrong[s.dataset.id].reason=s.value;A.save();});
      $('#ebGo').onclick=()=>runSet(f.map(i=>QUES[i]),'Luyện lại sổ lỗi','practice');
    };
    $('#ebL').onchange=draw;$('#ebR').onchange=draw;draw();
  }};
};

/* ============ DH LEARNING PATH ============ */
function placementSet(){
  const out=[];
  T.lessons.forEach(l=>{
    const nb=shuffle(qOfLesson(l.id).filter(q=>q.lv==='NB'||q.lv==='TH'));
    out.push(...nb.slice(0,3));
  });
  return out;
}
EXTRA.path=function(){
  const st=S();
  const rows=T.lessons.map(l=>{const a=agg(q=>q.lesson===l.id);const total=qOfLesson(l.id).length;return {l,a,lv:level(a),total,studied:!!st.done[l.id]};});
  const placed=st.history.filter(r=>r.placement);
  const nData=rows.filter(r=>r.a.n>=MIN_N).length;
  let h=`<h1>🧭 DH Learning Path – Lộ trình học</h1>
  <div class="card"><b>Tiến độ:</b> đã học ${rows.filter(r=>r.studied).length}/${rows.length} bài · có đủ dữ liệu đánh giá ${nData}/${rows.length} bài · bài “Vững” ${rows.filter(r=>r.lv.k==='good').length}.
  <div class="bar" style="margin-top:6px"><i style="width:${Math.round(100*rows.filter(r=>r.studied).length/rows.length)}%"></i></div>
  <p class="muted">Quy tắc đánh giá: một bài chỉ được xếp loại khi em đã trả lời ít nhất ${MIN_N} lượt câu thuộc bài đó. Tỉ lệ đúng &lt; 50% = Yếu; 50–79% = Trung bình; ≥ 80% = Vững. Đây là gợi ý dựa trên các lần làm bài trong trình duyệt này, không phải kết luận năng lực.</p></div>
  <div class="card"><h3 style="margin-top:0">1. Kiểm tra đầu vào</h3><p>${placed.length?`Em đã làm ${placed.length} lần (gần nhất ${fmtDate(placed[0].ts)}: ${placed[0].score10.toFixed(2).replace('.',',')}/10).`:'Chưa làm kiểm tra đầu vào.'} Bài gồm tối đa 3 câu Nhận biết/Thông hiểu cho mỗi bài (khoảng ${placementSet().length} câu) ở chế độ kiểm tra. Mỗi bài chỉ có 3 câu nên <b>chưa đủ</b> để xếp loại; kết quả giúp quyết định nên bắt đầu từ đâu.</p><button class="btn" id="plGo">▶ Làm kiểm tra đầu vào</button></div>
  <div class="card" style="overflow-x:auto"><h3 style="margin-top:0">2. Mức độ nắm vững theo bài</h3><table class="hist"><tr><th>Bài</th><th>Đã học</th><th>Câu đã làm</th><th>Lượt trả lời</th><th>Tỉ lệ đúng</th><th>Đánh giá</th></tr>`+
  rows.map(r=>`<tr><td><a href="#/lesson/${r.l.id}">Bài ${r.l.n}. ${esc(r.l.title.slice(0,40))}</a></td><td>${r.studied?'✓':'–'}</td><td>${r.a.uniq}/${r.total}</td><td>${r.a.n}</td><td>${pc(r.a.acc)}${bar(r.a.acc)}</td><td>${pill(r.lv)}</td></tr>`).join('')+`</table></div>`;
  /* gợi ý */
  const recs=[];
  rows.filter(r=>r.lv.k==='weak').sort((a,b)=>a.a.acc-b.a.acc).forEach(r=>{
    let worst=null;const kinds=T.kindsOf(r.l.id);
    kinds.forEach(k=>{const a=agg(q=>q.lesson===r.l.id&&q.kind===k);if(a.n>=3&&(!worst||a.acc<worst.a.acc))worst={k,a};});
    recs.push({p:1,h:`<b>Ôn lại Bài ${r.l.n}</b> (tỉ lệ đúng ${pc(r.a.acc)}): đọc lại <a href="#/lesson/${r.l.id}">lý thuyết &amp; phương pháp</a>, ${worst?`rồi luyện dạng “${esc(worst.k)}” (đúng ${pc(worst.a.acc)} trên ${worst.a.n} lượt), `:''}sau đó làm lại câu sai.`,acts:[worst?`<button class="btn sm" data-act="kind" data-v="${r.l.id}|${esc(worst.k)}">Luyện dạng yếu nhất</button>`:'',`<button class="btn sm bad" data-act="wrongl" data-v="${r.l.id}">Làm lại câu sai</button>`]});
  });
  rows.filter(r=>r.lv.k==='na'&&!r.studied).forEach(r=>recs.push({p:2,h:`<b>Học Bài ${r.l.n}. ${esc(r.l.title.slice(0,48))}</b> – chưa có đủ dữ liệu; học lý thuyết rồi làm bài luyện tập.`,acts:[`<a class="btn sm sec" href="#/lesson/${r.l.id}">Vào học</a>`,`<button class="btn sm" data-act="lesson" data-v="${r.l.id}">Luyện tập</button>`]}));
  rows.filter(r=>r.lv.k==='na'&&r.studied).forEach(r=>recs.push({p:2,h:`<b>Luyện thêm Bài ${r.l.n}</b> – đã học nhưng mới ${r.a.n} lượt trả lời (cần ≥ ${MIN_N}) để đánh giá.`,acts:[`<button class="btn sm" data-act="lesson" data-v="${r.l.id}">Luyện tập</button>`]}));
  rows.filter(r=>r.lv.k==='mid').forEach(r=>recs.push({p:3,h:`<b>Củng cố Bài ${r.l.n}</b> (${pc(r.a.acc)}): làm thêm câu chưa làm và câu vận dụng.`,acts:[`<button class="btn sm" data-act="unseen" data-v="${r.l.id}">Câu chưa làm</button>`,`<button class="btn sm sec" data-act="hard" data-v="${r.l.id}">Câu vận dụng</button>`]}));
  rows.filter(r=>r.lv.k==='good').forEach(r=>recs.push({p:4,h:`<b>Nâng cao Bài ${r.l.n}</b> (${pc(r.a.acc)}): thử câu Vận dụng / Vận dụng cao.`,acts:[`<button class="btn sm sec" data-act="hard" data-v="${r.l.id}">Câu vận dụng</button>`]}));
  recs.sort((a,b)=>a.p-b.p);
  h+=`<div class="card"><h3 style="margin-top:0">3. Việc nên làm tiếp (theo dữ liệu hiện có)</h3>`+(recs.slice(0,8).map(r=>`<div class="rec">${r.h}<div class="row">${r.acts.join('')}</div></div>`).join('')||'Chưa có gợi ý.')+`</div>`;
  return {cur:'path',html:h,after:()=>{
    bindActs();
    $('#plGo').onclick=()=>runSet(placementSet(),'Kiểm tra đầu vào','exam',{placement:true,minutes:0});
  }};
};

/* ============ DH STUDENT ANALYTICS ============ */
EXTRA.stats=function(){
  const st=S(),H=st.history;
  let h='<h1>📊 DH Student Analytics – Thống kê học tập</h1>';
  if(!H.length)return {cur:'stats',html:h+'<div class="card">Chưa có dữ liệu. Làm ít nhất một bài để xem thống kê. <a class="btn" href="#/practice">Làm bài</a></div>'};
  const all=agg(()=>true);
  const avg=H.reduce((a,r)=>a+r.score10,0)/H.length;
  const secs=H.reduce((a,r)=>a+r.sec,0);
  const answered=H.reduce((a,r)=>a+r.items.filter(x=>A.hasAnswer(x.given)).length,0);
  h+=`<div class="stats card"><div class="stat"><b>${H.length}</b>bài đã nộp</div><div class="stat"><b>${answered}</b>lượt trả lời (trong ${H.length} bài gần nhất)</div><div class="stat"><b>${all.uniq}</b>câu khác nhau đã làm</div><div class="stat"><b>${all.ok}/${all.n}</b>đúng hoàn toàn · ${pc(all.acc)}</div><div class="stat"><b>${avg.toFixed(2).replace('.',',')}</b>điểm TB /10</div><div class="stat"><b>${fmtTime(secs)}</b>tổng thời gian · TB ${answered?Math.round(secs/answered)+' giây/câu':'–'}</div></div>
  <p class="muted">“Đúng hoàn toàn” nghĩa là đúng cả câu (câu Đúng/Sai phải đúng cả 4 ý). Lịch sử chi tiết chỉ giữ 100 bài gần nhất; thống kê theo câu (bảng dưới) được cộng dồn từ trước.</p>`;
  const tbl=(title,rowsArr)=>`<div class="card" style="overflow-x:auto"><h3 style="margin-top:0">${title}</h3><table class="hist"><tr><th></th><th>Câu đã làm</th><th>Lượt</th><th>Đúng</th><th>Tỉ lệ</th><th>Đánh giá</th></tr>${rowsArr.map(r=>`<tr><td>${r.name}</td><td>${r.a.uniq}</td><td>${r.a.n}</td><td>${r.a.ok}</td><td>${pc(r.a.acc)}${bar(r.a.acc)}</td><td>${pill(level(r.a))}</td></tr>`).join('')}</table></div>`;
  h+=tbl('Theo chương',T.chapters.map(c=>{const ids=lessonsOf(c.id).map(l=>l.id);return {name:`Chương ${c.n}. ${esc(c.title)}`,a:agg(q=>ids.indexOf(q.lesson)>=0)};}));
  h+=tbl('Theo bài',T.lessons.map(l=>({name:`Bài ${l.n}. ${esc(l.title.slice(0,42))}`,a:agg(q=>q.lesson===l.id)})));
  h+=tbl('Theo mức độ',Object.keys(LV).map(k=>({name:LV[k],a:agg(q=>q.lv===k)})));
  const kinds=[];T.lessons.forEach(l=>T.kindsOf(l.id).forEach(k=>{const a=agg(q=>q.lesson===l.id&&q.kind===k);if(a.n)kinds.push({name:`B${l.n} · ${esc(k)}`,a});}));
  h+=tbl('Theo dạng toán <small class="muted">(phân loại tự động theo từ khóa)</small>',kinds);
  /* tiến bộ */
  const last=H.slice(0,20).reverse();
  h+=`<div class="card"><h3 style="margin-top:0">Tiến bộ qua các lần làm (tối đa 20 bài gần nhất, cũ → mới)</h3><div class="bars">${last.map(r=>`<div class="col" title="${esc(r.label)} – ${r.score10.toFixed(2)}/10"><i style="height:${Math.max(2,r.score10*10)}%"></i><span>${r.score10.toFixed(1).replace('.',',')}</span></div>`).join('')}</div>`;
  if(H.length>=6){const rr=H.slice(0,10).reverse();const m=Math.floor(rr.length/2);const a1=rr.slice(0,m).reduce((s,r)=>s+r.score10,0)/m,a2=rr.slice(m).reduce((s,r)=>s+r.score10,0)/(rr.length-m);h+=`<p>So sánh nửa đầu và nửa sau của ${rr.length} bài gần nhất: ${a1.toFixed(2).replace('.',',')} → ${a2.toFixed(2).replace('.',',')} (${a2>=a1?'+':''}${(a2-a1).toFixed(2).replace('.',',')}). <span class="muted">Các bài có số câu/độ khó khác nhau nên chỉ mang tính tham khảo.</span></p>`;}
  else h+=`<p class="muted">Cần ít nhất 6 bài đã nộp để so sánh tiến bộ (hiện có ${H.length}).</p>`;
  h+=`</div>`;
  return {cur:'stats',html:h};
};

/* ============ Học sinh – Giáo viên (client-only) ============ */
function b64e(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))));}
function download(name,text,type){const b=new Blob([text],{type:type||'application/json'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove();},500);}
function exportData(){
  const st=S();
  return {app:'DHC-T11',schema:1,version:'1.3.1',exportedAt:Date.now(),name:(st.profile&&st.profile.name)||'',done:st.done,qs:st.qs,wrong:Object.fromEntries(Object.entries(st.wrong).map(([k,v])=>[k,{n:v.n,err:v.err||'',reason:v.reason||''}])),
    history:st.history.map(r=>({id:r.id,ts:r.ts,label:r.label,mode:r.mode,total:r.total,correct:r.correct,score10:r.score10,sec:r.sec,placement:!!r.placement}))};
}
EXTRA.assign=function(a){
  let o=null;try{o=b64d(a[0]||'');}catch(e){}
  if(!o||!Array.isArray(o.q))return {html:'<div class="card">Mã bài giao không hợp lệ. <a href="#/school">Quay lại</a></div>'};
  const qs=o.q.map(i=>QUES[i]).filter(Boolean);
  return {cur:'school',html:`<h1>📨 Bài giáo viên giao</h1><div class="card"><h3 style="margin-top:0">${esc(o.t||'Bài giao')}</h3><p>${qs.length} câu · ${o.m==='exam'?'Chế độ kiểm tra':'Chế độ luyện tập'}${o.min?' · '+o.min+' phút':''}${qs.length<o.q.length?' · <b>'+(o.q.length-qs.length)+' câu không còn trong ngân hàng</b>':''}.</p><p class="muted">Bài này chỉ là danh sách câu hỏi được mã hóa trong liên kết. Hệ thống <b>không</b> tự gửi kết quả cho giáo viên: sau khi làm xong, em xuất file kết quả ở mục “Học sinh – Giáo viên” và gửi cho giáo viên.</p><button class="btn" id="asGo">▶ Bắt đầu làm bài</button></div>`,after:()=>{$('#asGo').onclick=()=>runSet(qs,'Bài giao: '+(o.t||''),o.m==='exam'?'exam':'practice',{minutes:o.min||0});}};
};
EXTRA.school=function(){
  const st=S();
  let h=`<h1>🏫 Gửi kết quả cho giáo viên</h1>
  <div class="card warn">Kết quả học tập chỉ lưu trên trình duyệt của em. Muốn gửi cho giáo viên: nhập tên, bấm <b>Xuất kết quả (.json)</b> rồi gửi tệp đó cho thầy/cô (Zalo, email).</div>
  <div class="card form"><h3 style="margin-top:0">Xuất kết quả</h3><label for="nm">Tên hiển thị (chỉ lưu trong trình duyệt, ghi vào file xuất)</label><input id="nm" type="text" maxlength="60" value="${esc((st.profile&&st.profile.name)||'')}" placeholder="Ví dụ: Nguyễn Văn A – 11A1">
  <div class="row"><button class="btn" id="exJ">⬇ Xuất kết quả (.json)</button><button class="btn sec" id="exC">⬇ Xuất lịch sử (.csv)</button></div></div>
`;
  return {cur:'school',html:h,after:()=>{
    $('#nm').onchange=()=>{S().profile=S().profile||{};S().profile.name=$('#nm').value.trim();A.save();toast('Đã lưu tên.');};
    $('#exJ').onclick=()=>{S().profile=S().profile||{};S().profile.name=$('#nm').value.trim();A.save();download('ket_qua_toan11_'+Date.now()+'.json',JSON.stringify(exportData(),null,1));};
    $('#exC').onclick=()=>{const rows=[['thoi_gian','pham_vi','che_do','tong_cau','dung','diem_10','giay','dau_vao']].concat(S().history.map(r=>[new Date(r.ts).toISOString(),r.label,r.mode,r.total,r.correct,r.score10,r.sec,r.placement?1:0]));download('lich_su_toan11.csv','﻿'+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv');};
  }};
};
/* v1.6.2: trang duyệt đáp án, tổng hợp file học sinh và tạo liên kết bài giao đã chuyển sang công cụ riêng của giáo viên (không công khai). */
EXTRA.review=function(){
  return {cur:'home',html:'<h1>Trang không còn ở đây</h1><div class="card"><p>Trang này dành cho giáo viên và đã được chuyển sang công cụ riêng của giáo viên.</p><p><a class="btn" href="#/">Về trang chủ</a></p></div>'};
};
})();
