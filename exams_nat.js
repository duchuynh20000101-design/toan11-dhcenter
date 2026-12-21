/* v1.6.1 – Chuẩn hóa cấu trúc đề. Nạp SAU exams_f.js.
   - nat: dạng gốc của câu mà đề in (mcq/short). Câu có nat nhưng type:'essay' là câu CHƯA CÓ ĐÁP ÁN ĐỂ CHẤM (chờ GV): vẫn đứng đúng Phần, không tính điểm.
   - struct: cấu trúc đề đối chiếu từ PDF gốc (lớp chữ PDF + đọc ảnh). */
(function(){
const R=String.raw;
const E=id=>{const e=T11.exams.find(x=>x.id===id);if(!e)throw new Error('exams_nat: thiếu '+id);return e;};
const NAT={'dvt4-I-11':'mcq','pl1-I-01':'mcq','pl2-III-09':'short','pl2-III-10':'short','pl3-III-06':'short','pl4-III-06':'short','pl5-III-18':'short','pl6-I-07':'mcq','pl6-I-08':'mcq','pl7-III-03':'short','vl1-I-77':'mcq','vl1-III-02':'short','vl1-III-03':'short','vl1-III-10':'short','vl1-III-11':'short','vl1-III-12':'short','vl1-III-15':'short'};
T11.exams.forEach(e=>e.items.forEach(q=>{if(NAT[q.id])q.nat=NAT[q.id];}));
/* PL Đề 3 – Phần 3 Câu 5 (đề in có 6 câu; trước đây bị bỏ vì không xác định được vị trí điểm C) */
const p3=E('pl-3');
if(!p3.items.some(q=>q.id==='pl3-III-05')){
  const k=p3.items.findIndex(q=>q.id==='pl3-III-06');
  p3.items.splice(k<0?p3.items.length:k,0,{id:'pl3-III-05',no:'Phần 3 – Câu 5',type:'essay',nat:'short',rev:'Chờ GV: đề gốc có hình vòng quay (đã không vẽ lại vì không xác định được vị trí điểm C).',
    q:R`Trong Hình 11, trên vòng quay Mặt trời, $12$ cabin chia vòng quay thành các cung bằng nhau, vị trí cabin mà Bình và Cường ngồi được đánh dấu với điểm $B$ và $C$ trong hình vẽ. Khi vòng quay Mặt trời quay, lúc điểm $B$ cách mặt đất $20\,m$, $\alpha$ là số đo của một góc lượng giác có tia đầu $OA$, tia cuối $OB$, $\alpha\in\left(0;\frac\pi2\right)$ thì điểm $C$ cách mặt đất bao nhiêu mét? Làm tròn kết quả đến hàng phần trăm.<br><i>(Hình trong đề gốc ghi $R=10$ m và $h=13$ m; hình không được vẽ lại vì không xác định chắc vị trí các điểm.)</i>`,
    sol:R`<b>Chưa giải</b>: cần hình gốc để xác định vị trí $C$ so với $B$. Chờ giáo viên cung cấp đáp án.`});
}
/* ghi chú/đối chiếu cấu trúc */
const S12='Phần 1: 12 câu trắc nghiệm · Phần 2: 4 câu đúng/sai · Phần 3: 6 câu trả lời ngắn';
const meta={
 'dvt-1':['Ảnh scan thiếu: chỉ còn một phần Phần I, Phần II–III và Phần IV tự luận.','CHƯA ĐỦ DỮ LIỆU'],
 'dvt-2':['Chỉ có tờ 2 (Phần I Câu 10–12, Phần II–IV).','CHƯA ĐỦ DỮ LIỆU'],
 'dvt-3':['Ảnh scan thiếu Câu 9–12 Phần I.','CHƯA ĐỦ DỮ LIỆU'],
 'dvt-4':['Ảnh scan thiếu Câu 5–10 và Câu 12.','CHƯA ĐỦ DỮ LIỆU'],
 'dvt-5':['Ảnh scan thiếu Phần I từ Câu 6, Phần III–IV.','CHƯA ĐỦ DỮ LIỆU'],
 'pl-1':[S12+' (Phần 3 Câu 4, 5 có dạng đúng/sai theo đúng đề in)','ĐÚNG'],
 'pl-2':[S12+' (Phần II đánh số 4–7, Phần III đánh số 7–12 theo đề in)','ĐÚNG'],
 'pl-3':[S12,'ĐÚNG'],'pl-4':[S12,'ĐÚNG'],'pl-5':[S12+' (đánh số liên tục 1–22)','ĐÚNG'],'pl-6':[S12,'ĐÚNG'],'pl-7':[S12,'ĐÚNG'],
 'vl-1':['Đề tổng hợp theo chuyên đề (không theo form 12/4/6): Phần I trắc nghiệm · Phần II đúng/sai · Phần III trả lời ngắn','ĐÚNG THEO NGUỒN (đề tổng hợp)'],
 'vl-f1':['Phần I: 12 câu trắc nghiệm · Phần II: 4 câu đúng/sai · Phần III: 6 câu trả lời ngắn','ĐÚNG'],
 'vl-f2':['Phần I: 12 câu trắc nghiệm · Phần II: 4 câu đúng/sai · Phần III: 6 câu trả lời ngắn','ĐÚNG'],
 'vl-f3':['Phần I: 12 câu trắc nghiệm · Phần II: 4 câu đúng/sai · Phần III: 6 câu trả lời ngắn','ĐÚNG']
};
Object.keys(meta).forEach(id=>{const e=E(id);e.struct=meta[id][0];e.verdict=meta[id][1];});
E('pl-1').note='Phần 3 gồm 6 câu: 4 câu trả lời ngắn và Câu 4, Câu 5 là dạng đúng/sai theo đúng đề in.';
E('pl-3').missing='Phần 3 Câu 5: đề có hình vòng quay nên chưa có đáp án (chờ GV, không tính điểm). Phần 1 Câu 6 ghi nhầm "cấp số nhân" cho dữ kiện cấp số cộng.';
})();
