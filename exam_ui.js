/* DH CENTER – Luyện đề nguyên văn (#/exams). Dữ liệu ở data/exams.js. Chỉ phụ thuộc T11.app; lỗi ở đây không làm hỏng các trang khác. */
(function(){
const A=window.T11&&T11.app;if(!A||!T11.exams)return;
const {$,$$,esc,startRun,QUES,EXTRA,toast}=A;
/* đăng ký câu của đề vào QUES để Sổ lỗi/kết quả tra được (không đưa vào T11.questions nên không đổi 444 câu) */
T11.exams.forEach(e=>e.items.forEach((q,i)=>{if(q.type==='essay')return;q.st=q.st||'AI';q.exam=e.id;q.src=q.src||e.src;q.rev=q.rev||'';QUES[q.id]=q;}));
const gradable=e=>e.items.filter(q=>q.type!=='essay');
EXTRA.exams=function(args){
  const id=args[0];
  if(id){const e=T11.exams.find(x=>x.id===id);if(e)return one(e);}
  let h=`<h1>📝 Luyện đề nguyên văn</h1><div class="card warn">Các đề dưới đây chép <b>nguyên văn</b> từ tài liệu nguồn (hình và đồ thị được <b>vẽ lại</b>). Đáp án do DH CENTER tự giải, <b>chưa được giáo viên duyệt</b>; không dùng dấu khoanh hay bài giải tay trong PDF làm đáp án. Phần nào đề gốc bị mất/cắt thì ghi rõ ở từng đề.</div>`;
  const by={};T11.exams.forEach(e=>(by[e.school]=by[e.school]||[]).push(e));
  Object.keys(by).forEach(s=>{h+=`<h2>${esc(s)}</h2>`;by[s].forEach(e=>{
    const n=gradable(e).length,es=e.items.length-n;
    h+=`<div class="card"><h3>${esc(e.title)}</h3><p style="color:var(--mut)">${n} câu chấm tự động${es?` · ${es} câu tự luận`:''} · Nguồn: ${esc(e.src)}${e.minutes?` · ${e.minutes} phút`:''}</p>${e.missing?`<p><b>Đề gốc thiếu:</b> ${esc(e.missing)}</p>`:''}<div class="row"><a class="btn" href="#/exams/${e.id}">Mở đề</a></div></div>`;});});
  return {html:h,cur:'exams'};
};
function one(e){
  let h=`<p><a href="#/exams">← Danh sách đề</a></p><h1>${esc(e.title)}</h1><div class="card"><p style="color:var(--mut)">${esc(e.school)} · Nguồn: ${esc(e.src)}</p>${e.missing?`<p><b>Đề gốc thiếu:</b> ${esc(e.missing)}</p>`:''}${e.note?`<p>${e.note}</p>`:''}
  <div class="row"><button class="btn ok" id="exStart">▶ Làm đề (kiểm tra, ${e.minutes||0?e.minutes+' phút':'không giới hạn giờ'})</button><button class="btn sec" id="exPrac">Luyện tập từng câu (xem đáp án ngay)</button></div></div>`;
  const ess=e.items.filter(q=>q.type==='essay');
  if(ess.length){h+='<h2>Phần tự luận (làm ra giấy)</h2>';ess.forEach(q=>{h+=`<div class="card"><div class="qh"><b>${esc(q.no)}</b></div><div class="qtext">${q.q}</div>${q.fig?`<div class="qfig">${q.fig}</div>`:''}<details><summary>Xem hướng dẫn giải (DH CENTER)</summary><div class="sol">${q.sol}</div></details></div>`;});}
  return {html:h,cur:'exams',after:()=>{
    const go=mode=>{const qs=gradable(e).map(q=>q);if(!qs.length){toast('Đề chưa có câu chấm tự động.');return;}
      startRun({scope:'exam:'+e.id,label:e.title,mode,shuffleOpts:false,minutes:mode==='exam'?(e.minutes||0):0},qs);};
    $('#exStart').onclick=()=>go('exam');$('#exPrac').onclick=()=>go('practice');}};
}
})();
