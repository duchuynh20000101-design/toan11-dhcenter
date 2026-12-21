# ANSWER APPROVAL REPORT – Toán 11 DH CENTER (21/12/2026, v1.4.4)

Không có node/python/SymPy trên máy này; kiểm chứng chạy trong trình duyệt (JS) và giải lại thủ công. Không có câu nào được giáo viên duyệt.

## Kết quả (444 câu)
| Trạng thái | Số câu | Căn cứ |
|---|---|---|
| APPROVED – kiểm chứng độc lập (chờ GV xác nhận) | **443** | 55 giới hạn tính bằng số (`tools/verify_core.js`) khớp đáp án; 271 câu giải lại thủ công/tính lại độc lập (Bài 1: 17, 2: 24, 3: 12, 4: 47, 5: 66, 6+7: 35 câu còn lại, 8: 16, 9: 15, 11: 39 [thống kê ghép nhóm tính lại bằng chương trình riêng], Bài 10: 117 [suy luận hình học + tọa độ tổng quát bằng `tools/geom_kit.js`], + l7-13) |
| PENDING | **1** | l10-117 (xem dưới) |
| NEEDS_REVISION | 1 (đã sửa) | **l10-51**: khóa cũ tính K sai vị trí (đề ghi AK=2SK, khóa cũ dùng SK=2AK). Đã sửa khóa [T,T,F,T] -> [T,F,T,T] và lời giải; xác nhận bằng tọa độ. Cần GV đối chiếu đề gốc (PHƯỚC LONG tr.26) |
| NEEDS_TEACHER_CONFIRMATION | 2 nhóm | xem dưới |

Cấu trúc 444 câu: 0 lỗi (id duy nhất, mcq 4 phương án khác nhau, tf 4 ý, short có số, đều có lời giải).

## Theo bài (đã kiểm / tổng)
l1 17/17 · l2 24/24 · l3 12/12 · l4 47/47 · l5 66/66 · l6 37/37 · l7 53/53 · l8 16/16 · l9 15/15 · l10 117/118 · l11 39/39

## Cần giáo viên quyết định
1. Câu trùng nội dung: **l5-03 ≡ l5-25**; **l5-02 ≡ l5-49**; **l9-14 ≡ l10-59** (nên xóa một câu mỗi cặp).
2. Câu đã nạp có nghi vấn nguồn (xem PROJECT_STATE.md: Đề 6 C7, C8 đổi sang nhập số; cột bảng bị cắt mép; câu hình học dùng tọa độ chỉ kiểm quan hệ song song) – GV xác nhận đề gốc.
3. **l10-117**: mệnh đề (1) "hai mặt phẳng cùng song song với mặt phẳng thứ ba thì song song" mơ hồ (có thể trùng nhau); khóa hiện tại = 1 câu đúng, nếu GV coi (1) đúng thì đáp án là 2. Chưa duyệt.`n4. (đã xong) Các câu l6/l7 công cụ không đọc được đã được giải lại thủ công, khớp hết.

## Chưa làm / bước tiếp theo
Không còn câu cần rà. Việc còn lại: GV xác nhận (mục trên), kiểm thử mobile/trình duyệt khác, triển khai. Mỗi câu kiểm xong thêm id vào `data/approvals.js` (N = máy, M = thủ công).

5. Đáp án đúng nhưng phụ thuộc cách hiểu đề, GV nên xác nhận: l4-25 (số gạch kim tự tháp), l5-28 (bungee: 100 m rơi đầu + 10 lần lên/xuống), l5-22 (hai công bội q=1 và q=1/3).
