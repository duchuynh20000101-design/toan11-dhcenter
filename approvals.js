/* Kết quả kiểm chứng độc lập (v1.4.4, 21/12/2026). KHÔNG phải GV duyệt.
 * N = máy tính giới hạn bằng số (tools/verify_core.js) khớp đáp án; M = giải lại thủ công từng câu, khớp đáp án.
 * Câu không có trong danh sách = PENDING (chưa kiểm chứng độc lập). */
window.T11=window.T11||{};
T11.verified=(function(){const o={};
 const N='l6-01,l6-02,l6-03,l6-06,l6-07,l6-08,l6-09,l6-10,l6-11,l6-15,l6-16,l6-17,l6-18,l7-01,l7-02,l7-03,l7-04,l7-05,l7-06,l7-07,l7-08,l7-09,l7-10,l7-11,l7-12,l7-15,l6-21,l6-23,l7-17,l6-24,l7-19,l7-21,l6-26,l7-23,l6-27,l7-25,l6-29,l6-30,l6-31,l6-32,l6-33,l6-34,l6-35,l6-36,l6-37,l7-26,l7-28,l7-29,l7-33,l7-34,l7-35,l7-36,l7-37,l7-38,l7-42';
 N.split(',').forEach(i=>o[i]='N');
 o['l7-13']='M';
 [[1,17],[2,24],[3,12],[4,47],[5,66],[8,16],[9,15],[11,39]].forEach(([l,n])=>{for(let i=1;i<=n;i++)o['l'+l+'-'+String(i).padStart(2,'0')]='M';});
 /* v1.4.3: 34 câu l6/l7 còn lại giải lại thủ công, khớp -> hoàn tất Bài 6 (37) và Bài 7 (53). Chỉ điền nếu chưa có (giữ nhãn N). */
 [[6,37],[7,53]].forEach(([l,n])=>{for(let i=1;i<=n;i++){const k='l'+l+'-'+String(i).padStart(2,'0');if(!o[k])o[k]='M';}});
 /* v1.4.4: Bài 10 (117/118 câu) giải lại bằng suy luận hình học + tọa độ tổng quát (tools/geom_kit.js). l10-117 để PENDING: mệnh đề (1) mơ hồ về hai mặt phẳng trùng nhau, chờ GV. */
 for(let i=1;i<=118;i++){if(i===117)continue;const k='l10-'+String(i).padStart(2,'0');if(!o[k])o[k]='M';}
 return o;})();
