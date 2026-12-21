/* DH CENTER – Luyện đề nguyên văn (#/exams). Dữ liệu ở data/exams.js. Chỉ phụ thuộc T11.app; lỗi ở đây không làm hỏng các trang khác. */
(function(){
const A=window.T11&&T11.app;if(!A||!T11.exams)return;
const {$,$$,esc,startRun,QUES,EXTRA,toast}=A;
/* đăng ký câu của đề vào QUES để Sổ lỗi/kết quả tra được (không đưa vào T11.questions nên không đổi 444 câu) */
T11.exams.forEach(e=>e.items.forEach((q,i)=>{if(q.type==='essay')return;q.st=q.st||'AI';q.exam=e.id;q.src=q.src||e.src;q.rev=q.rev||'';QUES[q.id]=q;}));
const gradable=e=>e.items.filter(q=>q.type!=='essay');
const isPend=q=>q.type==='essay'&&!!q.nat;
const partOf=q=>{const m=(q.no||'').match(/Phần\s*(IV|III|II|I|1|2|3|4)\b/);return m?({'1':'I','2':'II','3':'III','4':'IV'}[m[1]]||m[1]):'?';};
function structCard(e){
  const P={};e.items.forEach(q=>{const p=partOf(q),k=q.nat||q.type;(P[p]=P[p]||{mcq:0,tf:0,short:0,essay:0,pend:0,ok:0});P[p][k]=(P[p][k]||0)+1;if(isPend(q))P[p].pend++;else if(q.type!=='essay')P[p].ok++;});
  const lab={mcq:'trắc nghiệm',tf:'đúng/sai',short:'trả lời ngắn',essay:'tự luận'};
  const rows=['I','II','III','IV','?'].filter(p=>P[p]).map(p=>{const o=P[p];const t=['mcq','tf','short','essay'].filter(k=>o[k]).map(k=>o[k]+' câu '+lab[k]+(k==='tf'?' ('+o[k]*4+' ý)':'')).join(' · ');return `<tr><td><b>${p==='?'?'Khác':'Phần '+p}</b></td><td>${t}</td><td>${o.ok} chấm tự động${o.pend?' · '+o.pend+' chờ GV':''}</td></tr>`;}).join('');
  return `<h3>Cấu trúc đề</h3>${e.struct?`<p><b>Đề gốc (PDF):</b> ${esc(e.struct)}${e.verdict?` — <b>${esc(e.verdict)}</b>`:''}</p>`:''}<table class="dt"><tr><th>Phần</th><th>Số câu trên website</th><th>Chấm điểm</th></tr>${rows}</table>`;
}
EXTRA.exams=function(args){
  const id=args[0];
  if(id){const e=T11.exams.find(x=>x.id===id);if(e)return one(e);}
  let h=`<h1>📝 Luyện đề nguyên văn</h1><div class="card warn">Các đề dưới đây chép <b>nguyên văn</b> từ tài liệu nguồn (hình và đồ thị được <b>vẽ lại</b>). Đáp án do DH CENTER tự giải, <b>chưa được giáo viên duyệt</b>; không dùng dấu khoanh hay bài giải tay trong PDF làm đáp án. Phần nào đề gốc bị mất/cắt thì ghi rõ ở từng đề.</div>`;
  const by={};T11.exams.forEach(e=>(by[e.school]=by[e.school]||[]).push(e));
  Object.keys(by).forEach(s=>{h+=`<h2>${esc(s)}</h2>`;by[s].forEach(e=>{
    const n=gradable(e).length,pd=e.items.filter(isPend).length,es=e.items.length-n-pd;
    h+=`<div class="card"><h3>${esc(e.title)}</h3><p style="color:var(--mut)">${e.items.length} câu: ${n} chấm tự động${pd?` · ${pd} chờ GV (không tính điểm)`:''}${es?` · ${es} tự luận`:''} · Nguồn: ${esc(e.src)}${e.minutes?` · ${e.minutes} phút`:''}</p>${e.missing?`<p><b>Đề gốc thiếu:</b> ${esc(e.missing)}</p>`:''}<div class="row"><a class="btn" href="#/exams/${e.id}">Mở đề</a></div></div>`;});});
  return {html:h,cur:'exams'};
};
function one(e){
  let h=`<p><a href="#/exams">← Danh sách đề</a></p><h1>${esc(e.title)}</h1><div class="card"><p style="color:var(--mut)">${esc(e.school)} · Nguồn: ${esc(e.src)}</p>${e.missing?`<p><b>Đề gốc thiếu:</b> ${esc(e.missing)}</p>`:''}${e.note?`<p>${e.note}</p>`:''}
  <div class="row"><button class="btn ok" id="exStart">▶ Làm đề (kiểm tra, ${e.minutes||0?e.minutes+' phút':'không giới hạn giờ'})</button><button class="btn sec" id="exPrac">Luyện tập từng câu (xem đáp án ngay)</button></div></div>`;
  h=h.replace('<div class="row">',`${structCard(e)}<div class="row">`);
  const card=(q,tag)=>`<div class="card"><div class="qh"><b>${esc(q.no)}</b> <span style="color:var(--mut)">${tag}</span></div><div class="qtext">${q.q}</div>${q.fig?`<div class="qfig">${q.fig}</div>`:''}${q.rev?`<p style="color:var(--mut)"><i>${esc(q.rev)}</i></p>`:''}<details><summary>Xem hướng dẫn giải (DH CENTER)</summary><div class="sol">${q.sol}</div></details></div>`;
  const pend=e.items.filter(isPend),ess=e.items.filter(q=>q.type==='essay'&&!q.nat);
  if(pend.length){h+='<h2>Câu chờ giáo viên xác nhận đáp án (không tính điểm)</h2><p style="color:var(--mut)">Các câu này vẫn thuộc đúng phần của đề gốc nhưng chưa có đáp án đủ chắc để chấm tự động.</p>';pend.forEach(q=>{h+=card(q,'('+({mcq:'trắc nghiệm',short:'trả lời ngắn'}[q.nat]||q.nat)+' – chờ GV)');});}
  if(ess.length){h+='<h2>Phần tự luận (làm ra giấy)</h2>';ess.forEach(q=>{h+=card(q,'(tự luận)');});}
  return {html:h,cur:'exams',after:()=>{
    const go=mode=>{const qs=gradable(e).map(q=>q);if(!qs.length){toast('Đề chưa có câu chấm tự động.');return;}
      startRun({scope:'exam:'+e.id,label:e.title,mode,shuffleOpts:false,minutes:mode==='exam'?(e.minutes||0):0},qs);};
    $('#exStart').onclick=()=>go('exam');$('#exPrac').onclick=()=>go('practice');}};
}
})();
