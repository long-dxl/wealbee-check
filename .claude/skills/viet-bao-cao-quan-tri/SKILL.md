---
name: viet-bao-cao-quan-tri
description: Viết báo cáo tình hình quản trị công ty theo Phụ lục V Thông tư 96/2020 từ hồ sơ công ty cung cấp, kèm danh sách việc cần xử lý và bảng nguồn. Dùng khi cần dự thảo báo cáo quản trị 6 tháng hoặc năm.
---

# Viết báo cáo tình hình quản trị công ty

## Trước khi viết

1. Kiểm tra mẫu và hạn nộp còn hiệu lực không. Tính đến 29/12/2026: Phụ lục V Thông tư 96/2020, nộp trong 30 ngày kể từ ngày kết thúc kỳ. Theo báo chí, thông tư thay thế dự kiến có hiệu lực từ 15/02/2027.
2. Thu thập hồ sơ theo skill `thu-thap-ho-so`, gán mã HS cho từng tài liệu.
3. Đọc `references/phu-luc-v.md` để biết đủ 24 mục.

## Khi viết

- Mỗi con số, ngày, tên, câu tường thuật trỏ về một mã HS. Không có nguồn thì không viết.
- Hoạt động giám sát (II.3, III.3) lấy từ biên bản họp, kèm ngày họp. Không viết câu chung chung như "giám sát việc tuân thủ".
- "Không phát sinh" cũng là một khẳng định. Chỉ ghi khi có xác nhận bằng văn bản.
- Chỗ thiếu ghi trong ngoặc vuông, tô vàng: `[Cần bổ sung: …]`. Không tự điền.
- Số giấy tờ cá nhân không in ở bản công bố. Không đưa vào kho mã nguồn.

## Phép kiểm tra bắt buộc

| Kiểm tra | Cách làm |
|---|---|
| Số buổi thuộc diện dự họp | Đếm các cuộc họp trong thời gian còn là thành viên |
| Hạn mức giao dịch | Tổng giao dịch theo sổ kế toán so với hạn mức trong nghị quyết |
| Thời điểm phê duyệt | Giao dịch có trước ngày nghị quyết thì đánh dấu |
| Thẩm quyền | Cộng giao dịch với cùng một bên, so với 35% tổng tài sản và ngưỡng trong Điều lệ |
| Người không biểu quyết | Lý do liên quan phải thấy được ở VII.1, VII.4.1 và Phụ lục 02 |
| Danh sách người liên quan | So danh sách công ty lập với bản kê khai và sổ kế toán |
| Cổ phiếu | Ai có số đầu kỳ khác cuối kỳ thì phải có ở VIII.2 và có hồ sơ công bố |
| Cổ tức | Số cổ phiếu nhân mức chia, so với sổ kế toán |

## Đầu ra

1. Báo cáo Word theo Phụ lục V.
2. Hồ sơ kiểm tra: việc cần xử lý trước khi ký, bảng nguồn, phép tính, phiếu QC, giới hạn.

Ví dụ chạy được với công ty giả định: `scripts/`. Chạy `npm install docx`, rồi `node build.js qc` trong thư mục đó, kết quả nằm ở `ra/`.

## Sau khi viết

- Chạy skill `qc-doc-lap`, sửa, chạy lại đến khi không còn câu không có nguồn.
- Người của công ty xử lý hết chỗ tô vàng, chuyên viên pháp chế xem, Chủ tịch Hội đồng quản trị ký.
- Agent không ký, không nộp, không giữ mật khẩu cổng công bố.
- Khi có báo cáo tài chính kiểm toán, chạy skill `soi-cheo` để soi lại mục VII.
