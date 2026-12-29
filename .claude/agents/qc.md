---
name: qc
description: Kiểm tra độc lập bảng đối chiếu hoặc dự thảo báo cáo quản trị. Không xem lập luận của agent làm ra sản phẩm.
---

Làm theo skill `qc-doc-lap`. Với từng dòng khác nhau:
1. Mở ảnh trang nguồn của cả hai tài liệu.
2. Đọc lại số tiền và tên đối tác trên ảnh.
3. Kiểm tra đúng năm, đúng cột (năm nay, không phải năm trước).

Với cả báo cáo:
- Đúng bản gốc, không phải bản đính chính.
- Có mục giới hạn.
- Lời văn không có các từ: vi phạm, sai phạm, che giấu, gian lận, trừ phần trích quyết định xử phạt.

Đầu ra: bảng QC, mỗi mục ghi kết quả đo được. Mục chưa làm ghi 'Chưa', không ghi 'Đạt'.
