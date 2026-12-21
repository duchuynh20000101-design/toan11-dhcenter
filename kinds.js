/* DH CENTER – Phân loại "dạng toán" cho từng câu hỏi.
 * LƯU Ý: đây là phân loại TỰ ĐỘNG theo từ khóa/biểu thức trong đề (không phải nhãn do giáo viên gắn);
 * có thể sai ở một số câu biên. Dùng để lọc luyện tập và thống kê theo dạng. Chờ GV rà soát. */
window.T11 = window.T11 || {};
(function(){
const K={
 l1:[['Công thức cộng (a±b)',/\(a\s*[+-]\s*b\)|[a-z]\s*[+-]\s*b\)|\\alpha\s*[+-]\s*\\beta|công thức cộng/],
     ['Công thức nhân đôi, hạ bậc',/2a|2\\alpha|2x\)|nhân đôi|hạ bậc/],
     ['Tính giá trị, rút gọn biểu thức',/./]],
 l2:[['Bài toán thực tế (dao động, sóng, chu kỳ)',/dao động|sóng|li độ|thời điểm|giây|giờ có|ngày thứ|ánh sáng/],
     ['Phương trình tan, cot',/\\tan|\\cot/],
     ['Phương trình sin',/\\sin/],
     ['Phương trình cos',/./]],
 l3:[['Dãy số cho bằng công thức truy hồi',/u_\{?n\s*\+\s*1\}?|c_\{n\+1\}/],
     ['Tính tăng, giảm, bị chặn',/tăng|giảm|bị chặn/],
     ['Số hạng tổng quát, liệt kê số hạng',/./]],
 l4:[['Bài toán thực tế (ghế, giá, doanh thu…)',/ghế|khoan|cây|sản phẩm|doanh thu|hàng|tầng|ngày|giá/],
     ['Nhận dạng cấp số cộng',/là một cấp số cộng|là cấp số cộng|không phải|hữu hạn|công sai của cấp số cộng bằng|có công sai|d=/],
     ['Tổng S_n của cấp số cộng',/tổng|S_/],
     ['Tìm u₁, d, số hạng thứ n',/./]],
 l5:[['Bài toán thực tế (lãi kép, tăng trưởng, phân rã)',/lãi|%|vi khuẩn|dân số|polonium|phóng xạ|nhân đôi|chu kì|chu kỳ|doanh thu|giá ngôi/],
     ['Nhận dạng cấp số nhân',/là một cấp số nhân|không phải là cấp số nhân|là cấp số nhân|bốn góc/],
     ['Tổng S_n của cấp số nhân',/tổng|S_/],
     ['Tìm u₁, q, số hạng thứ n',/./]],
 l6:[['Có căn thức (nhân liên hợp)',/\\sqrt/],
     ['Có lũy thừa a^n (chia cho cơ số lớn nhất)',/\^n|\^\{n|\^\{\d?n/],
     ['Phân thức đa thức (so sánh bậc)',/\\frac|\\dfrac/],
     ['Giới hạn cơ bản',/./]],
 l7:[['Giới hạn một bên',/\^\{?[+-]\}?/],
     ['Giới hạn tại vô cực',/x\\to\s*[+-]?\\infty/],
     ['Dạng 0/0 có căn (nhân liên hợp)',/\\sqrt/],
     ['Dạng 0/0 phân thức (phân tích nhân tử)',/\\frac|\\dfrac/],
     ['Thay trực tiếp, tìm tham số',/./]],
 l8:[['Hàm nhiều công thức, tìm tham số',/cases|tham số|\bm\b|\bk\b/],
     ['Xét tính liên tục tại điểm / trên khoảng',/./]],
 l9:[['Giao tuyến, giao điểm',/giao tuyến|giao điểm/],
     ['Xác định mặt phẳng, vị trí tương đối',/./]],
 l10:[['Giao tuyến',/giao tuyến/],
     ['Tỉ số, thiết diện, đếm số lượng',/tỉ số|thiết diện|bao nhiêu/],
     ['Hai mặt phẳng song song',/\)\s*\\parallel\s*\(|mặt phẳng[^.]*song song với mặt phẳng/],
     ['Đường thẳng song song mặt phẳng',/\\parallel\s*\(|song song với[^.]*mặt phẳng|song song với \$\(/],
     ['Hai đường thẳng song song, mệnh đề lý thuyết',/./]],
 l11:[['Độ phân tán (phương sai, độ lệch chuẩn, khoảng tứ phân vị)',/phương sai|độ lệch|khoảng biến thiên|khoảng tứ phân vị|Delta_Q/],
     ['Tứ phân vị',/tứ phân vị|Q_/],
     ['Số trung bình, trung vị, mốt',/./]]
};
T11.kindsOf=function(lessonId){return (K[lessonId]||[]).map(x=>x[0]);};
T11.kindOf=function(q){
  const rules=K[q.lesson]||[];
  const text=q.q+' '+(q.o||[]).join(' ');
  for(const r of rules){if(r[1].test(text))return r[0];}
  return 'Khác';
};
})();
