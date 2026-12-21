# TRẠNG THÁI v1.4.4 (21/12/2026)
- Kiểm chứng: 443/444 câu đã kiểm độc lập (chỉ còn l10-117 chờ GV). Đã sửa đáp án l10-51. Xem ANSWER_APPROVAL_REPORT.md. 0 câu GV duyệt.
- Không có node/python: kiểm bằng trình duyệt (máy chủ tĩnh cổng 8771 đang chạy, .claude/launch.json).
- BƯỚC TIẾP: GV xác nhận (l10-117, l10-51, câu trùng); triển khai (mobile 375px đã PASS giả lập, xem TEST_REPORT.md); thêm id vào data/approvals.js; cập nhật báo cáo; xóa câu trùng sau khi GV đồng ý; đóng gói ZIP; triển khai (chưa có hosting/quyền truy cập).
- ZIP: DH_CENTER_TOAN_11_PUBLIC_v1.4.4.zip. Bản cũ giữ nguyên; sao lưu: _backup_before_review_20261221.

---
# TRẠNG THÁI v1.3.1 (21/12/2026)
- 444 câu (258 mcq/89 tf/97 short), 4 PDF đã đọc, đáp án vẫn st:'AI' chờ GV duyệt.
- Mới: Error Book, Learning Path, Analytics, School (client-only), kinds.js, modules.js, lessons_extra.js, docs/BACKEND_DESIGN.md, CHANGELOG, TEST_REPORT.
- Còn lại: GV duyệt đáp án và dạng toán; thử xuất/nhập file thật; backend nếu cần.
- ZIP: DH_CENTER_TOAN_11_PUBLIC_v1.3.1.zip (không ghi đè bản cũ).

---
(Lịch sử v1.3.0 bên dưới)

# PROJECT_STATE – Toán 11 DH CENTER

Cập nhật: 21/12/2026 · Bản hiện tại: **DH_CENTER_TOAN_11_PUBLIC_v1.3.0** (v1.0.0, v1.1.0, v1.2.0 vẫn giữ nguyên, không ghi đè)

### v1.3.0 – nạp THPT VĨNH LỘC tr.10–24 và VĨNH LỘC – BỘ 2 tr.3–6
- Thêm `data/questions_d.js`: **110 câu** (tổng 444: 258 trắc nghiệm, 89 đúng/sai, 97 trả lời ngắn).
- Đáp án tự giải (st:'AI', chờ GV duyệt). Các câu số học/thống kê được kiểm tra lại bằng máy (tứ phân vị, giới hạn số, tổng CSC, lãi kép); câu hình học song song kiểm tra thêm bằng tọa độ.
- Không nạp (và lý do): VL tr.19 Câu 10 (bảng bóng đèn in nhóm [1200;1300) hai lần), tr.19 Câu 12 (số lần sự cố rời rạc, không rõ quy ước nhóm), tr.21 Câu 2 (mất hàm số trong đề), tr.22 Câu 10 và 11 (mỗi câu có hai nghiệm, không có dạng trả lời duy nhất), tr.22 Câu 15 (kết quả ≈ 2,2·10⁻¹⁵), tr.21 Câu 3b (cần tính theo radian, phần b chưa nạp), tr.16 Câu 1 (giới hạn $-\infty$ nhưng đề viết $=a$), tr.10 Câu 8 / tr.12 Câu 6, 9 (trùng đề DVT), tr.11 Câu 3 (mệnh đề "qua một điểm bất kì" mơ hồ khi điểm thuộc mặt phẳng), tr.23 Câu 27 mệnh đề (5) (mơ hồ trường hợp trùng nhau; câu được chuyển thành 4 mệnh đề), tr.23 Câu 28 (đã nạp đủ 6 mệnh đề).
- Đã bỏ 2 câu bị trùng với câu đã có (BỘ 2 tr.3 C8 và tr.5 C9).
- Kiểm thử: 444 câu hợp lệ, id không trùng, KaTeX strict 0 lỗi, `file://` (Edge headless) 0 lỗi KaTeX và hiển thị 444 câu; bài kiểm tra Bài 11 (39 câu) điền đủ đáp án đúng → 10,00/10, không lộ lời giải trước khi nộp.

### v1.2.0 – nạp THPT DƯƠNG VĂN THÌ (22 trang)
- Thêm `data/questions_c.js`: **69 câu** (tổng 334: 224 trắc nghiệm, 48 đúng/sai, 62 trả lời ngắn).
- Trang DVT gồm đề 1–5 và nhiều trang **bài giải tay của học sinh**. Dấu khoanh/bài giải tay chỉ để đối chiếu; không dùng làm đáp án (phát hiện một số dấu khoanh sai, ví dụ câu "MN ∥ ?" và "(MPI) ∥ ?" ở tr.15).
- Không nạp: câu cần đồ thị (DVT tr.4 Câu 6, tr.6 Câu 2, 5), câu mất đề ở mép trang (tr.5 Câu 9, tr.7 Câu 10, tr.8–9 Câu 8, tr.22 Câu 8, tr.19 Câu 12, tr.17 Câu 10), câu có phần đề bị che (tr.7 P2 Câu 1), tự luận chứng minh dài (chỉ chuyển thành Đúng/Sai).
- Kiểm thử: 334 câu hợp lệ, id không trùng, KaTeX strict 0 lỗi; bài kiểm tra Bài 8 (14 câu) điền đủ đáp án đúng → 10,00/10, không lộ lời giải trước khi nộp.

## Cấu trúc
- `TOAN_11_DH_CENTER/index.html` – trang chính (HTML tĩnh, mở trực tiếp được).
- `css/style.css`, `js/app.js` (router, bài học, luyện tập, chấm điểm, lịch sử, câu sai, tìm kiếm).
- `data/lessons.js` (11 bài, 5 chương), `data/questions.js` (135 câu, v1.0.0), `data/questions_b.js` (130 câu nạp thêm từ PHƯỚC LONG, v1.1.0). Tổng **265 câu** (187 trắc nghiệm, 34 đúng/sai, 44 trả lời ngắn).
- `assets/katex/` – KaTeX cục bộ (không cần mạng).
- ZIP: `DH_CENTER_TOAN_11_PUBLIC_v1.0.0.zip`, `DH_CENTER_TOAN_11_PUBLIC_v1.1.0.zip` cùng thư mục với file này.
- PDF gốc **không bị sửa**.

## Kiểm kê tài liệu nguồn (4 PDF, không có RAR)
| File | Trang | Đã xử lý | Còn lại |
|---|---|---|---|
| THPT PHƯỚC LONG.pdf | 27 | **Đã đọc đủ tr.1–27 (Đề 1–7)**, nạp các câu giải được | Câu bị bỏ: xem dưới |
| THPT VĨNH LỘC.pdf | 24 | **Đã đọc đủ tr.1–24** (v1.3.0) | Câu bị bỏ: xem mục v1.3.0 |
| THPT VĨNH LỘC - BỘ 2.pdf | 6 | **Đã đọc đủ tr.1–6** (v1.3.0, Đề Final 1–3) | Câu trùng đã bỏ |
| THPT DƯƠNG VĂN THÌ.pdf | 22 | **Đã đọc đủ tr.1–22** (v1.2.0) | Câu bị bỏ: xem mục v1.2.0 |

Câu PHƯỚC LONG **không nạp** (và lý do):
- Đề 3 P2 C3: số liệu dữ kiện suy ra đáp án ý a–d đều sai ⇒ nghi in sai đề.
- Đề 3 P3 C5 (vòng quay Mặt trời): phụ thuộc hình vẽ.
- Đề 4 P2 C3 ý d: số liệu in khó đọc (`4.5^n`) ⇒ thay bằng ý khác (ghi rõ ở `src`).
- Đề 5 C21 (vệ tinh): đề ghi "làm tròn hàng phần chục" gây mơ hồ.
- Đề 6 P3 C2 (tổng 2025+6+…): đơn vị "triệu" không rõ.
- Đề 7 P2 C3 (hàm có tham số): đề thiếu dữ kiện m/a nên ý c không xác định; Đề 7 P3 C3 (sin): có hai đáp án t=17 và t=365.
- Câu trùng với câu đã nạp (nhiều câu ở các đề khác nhau lặp lại).
- Đề 6 C7, C8: đáp án A–D gốc không chứa kết quả đúng ⇒ chuyển sang dạng nhập số.

## Quyết định
- Đáp án tự giải + tự kiểm lại (một số số liệu tính lại bằng máy tính trong trình duyệt), đánh dấu `st:'AI'` (chờ GV duyệt). Không có đáp án giả.
- Câu hình học dùng tọa độ chỉ để kiểm tra quan hệ song song (bất biến afin); lời giải ghi rõ.
- Cột cuối bảng "Điểm trung bình môn Toán lớp 11A1" bị cắt mép trong PDF – suy ra theo thang điểm, đã ghi trong đề.
- Chỉ localStorage; không giả lập đồng bộ.

## Kiểm thử v1.1.0
- 265 câu: cấu trúc hợp lệ (mcq 4 phương án, tf 4 ý, short có số), id không trùng, đều có lời giải.
- KaTeX strict: 0 lỗi (đã sửa 1 `\text{}` tiếng Việt).
- Bài kiểm tra 40 câu (chế độ exam): không lộ lời giải khi chưa nộp; điền đủ đáp án đúng → 10,00/10.
- Bài kiểm tra 265 câu tạo được, không lộ lời giải (chưa chấm cả 265 vì thao tác DOM quá chậm).

## Việc tiếp theo (ưu tiên)
1. (Đã xong v1.3.0) Đọc hết 4 PDF. Việc còn lại: GV duyệt đáp án các câu st:'AI'.
2. Câu có hình: cắt ảnh từ trang PDF.
3. Giáo viên duyệt đáp án/lời giải.
4. P2: Error book nâng cao, Learning path, Analytics, quản lý học sinh (cần backend).



[21/12/2026] Thư mục DANG_LEN_GITHUB = bản phẳng (36 tệp, không thư mục con) để tải lên GitHub bằng 'choose your files'. Đã thử chạy qua máy chủ: 444 câu, 0 lỗi KaTeX/console. Repo đã tạo: github.com/duchuynh20000101-design/toan11-dhcenter (đang trống); bước tiếp: tải tệp, bật Pages.

[21/12/2026] ĐÃ ĐĂNG: https://duchuynh20000101-design.github.io/toan11-dhcenter/ (v1.4.4, repo Public, bản phẳng từ DANG_LEN_GITHUB). Kiểm tra từ xa: 444 câu, 443 kiểm độc lập, 0 lỗi KaTeX/console, không tệp 404. Cập nhật sau này: sửa trong TOAN_11_DH_CENTER, tạo lại DANG_LEN_GITHUB, tải lên repo (Add file > Upload files, ghi đè cùng tên).

[21/12/2026] YÊU CẦU MỚI: thêm mục "Luyện đề" nguyên văn các đề trong 4 PDF; hình/đồ thị DỰNG LẠI (SVG), không chèn ảnh cắt. Chưa làm xong, chưa có mã.
- Cách đọc PDF (máy không có pdftoppm/node/python): trang HTML dùng pdf.js (cdnjs 3.11.174) đọc PDF qua máy chủ tĩnh cục bộ, vẽ từng trang lên canvas rồi chụp màn hình (window.show(n,width)). Mẫu: scratchpad/pdf/v.html (có thể mất khi dọn máy; viết lại ~15 dòng). PDF DVT là ảnh quét, không có lớp chữ.
- PHÁT HIỆN về DVT (22 tr.): các trang là ảnh chụp tờ đề rời, KHÔNG theo thứ tự và THIẾU trang. Ví dụ tr.1 (Đề 1 Câu 1-8, thiếu phương án Câu 8 và Câu 9-12), tr.2 (Phần II-IV của đề có f(x) tham số m), tr.3 là đề khác (bắt đầu từ Câu 8-12 + Phần II f(x)=(√(x-1)-1)/(x²-3x+2)), tr.4-9 các đề khác, tr.10-22 chủ yếu bài giải tay của học sinh. => KHÔNG thể dựng đủ nguyên văn các đề DVT; chỉ dựng phần có thật và ghi "đề gốc thiếu".
- Đề xuất: làm PHƯỚC LONG (Đề 1-7), VĨNH LỘC, VĨNH LỘC BỘ 2 (Đề Final 1-3) trước vì đề in đủ; DVT làm sau ở dạng một phần.
- Thiết kế dự kiến: data/exams.js (T11.exams=[{id,title,src,parts:[{name,items:[{ref:'id bank'}|{inline...}]}]}]), hình bằng SVG trong trường fig, trang #/exams (danh sách đề, làm bài tính giờ, chấm theo thang điểm đề).

[21/12/2026] v1.5.0: đã có #/exams. File: data/exams.js, data/exams_b.js (dữ liệu đề), js/exam_ui.js (giao diện). DVT: Đề 1, 2(tờ 2), 3, 4(Câu 1-4) đã nạp; trang tr.7-9 (đề 4 tiếp, đề 5?) và tr.10-22 (bài giải tay) CHƯA đọc. CHƯA làm: PHƯỚC LONG, VĨNH LỘC, VĨNH LỘC BỘ 2. Đã đăng gói DANG_LEN_GITHUB (39 tệp, phẳng) — cần tải lại lên GitHub để lên mạng. Đọc PDF: pdf.js + crop() trong trang v.html.

[21/12/2026] v1.5.1: DVT xong phần đọc được (Đề 1-5). Tr.10-22 là bài giải tay, bỏ. DANG_LEN_GITHUB nay 40 tệp. Tiếp theo: PHƯỚC LONG, VĨNH LỘC, BỘ 2.
