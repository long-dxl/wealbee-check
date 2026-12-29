---
name: soi-cheo
description: Soi chéo giao dịch với người liên quan giữa báo cáo quản trị và báo cáo tài chính kiểm toán của một công ty đại chúng Việt Nam. Dùng khi được giao một mã chứng khoán và một năm.
---

# Soi chéo một công ty

1. Thu thập hồ sơ theo skill `thu-thap-ho-so`.
2. Đọc hết mục VII báo cáo quản trị, đến tận mục 4.3 và các phụ lục. Ghi nguyên văn nếu công ty ghi "không" hoặc "không phát sinh".
3. Đọc báo cáo tài chính ở **mọi** thuyết minh có bên liên quan, không chỉ thuyết minh cuối:
   - bên liên quan (thường ở phần "Những thông tin khác")
   - doanh thu với bên liên quan
   - đầu tư tài chính, phần "Giao dịch với công ty con"
   - vay, phải thu, phải trả với bên liên quan
4. Đọc trên ảnh trang. Bản chữ do máy nhận dạng chỉ dùng để tìm trang.
5. So danh sách người liên quan với danh sách cổ đông lớn trong báo cáo thường niên năm trước và năm soi. Cổ đông giữ trên 10% vốn mà không có tên thì thêm một dòng `thieu`. Ghi ngày tính tỷ lệ. Chụp cả phần tổ chức của phụ lục, từ dòng đầu đến dòng cuối.
6. Lập bảng tên (đầy đủ, viết tắt), quy đổi về đồng, nối từng giao dịch. Sai số làm tròn chấp nhận: 0,01 triệu đồng.
7. Gắn nhãn: `khop`, `lech`, `thieu` (có ở báo cáo tài chính, không có ở báo cáo quản trị), `can` (cần người xem), `chua` (chưa soi).
8. Gắn ảnh trang nguồn của **cả hai** tài liệu cho mỗi dòng. Với dòng `thieu`, ảnh phải cho thấy toàn bộ mục VII, đến khi sang mục VIII.
9. Cộng lại từng mục và cả bảng, so với dòng tổng in trong tài liệu. Lệch tổng nghĩa là đọc sai hoặc sót dòng. Dòng gộp nhóm ("công ty con khác") thì cộng các dòng tương ứng bên kia rồi mới so.
10. Đọc ngược: mỗi giao dịch trong thuyết minh đã có dòng trong bảng chưa.
11. Chạy skill `qc-doc-lap`.

## Mẫu khác nhau đã gặp

- Báo cáo quản trị ghi "không", báo cáo tài chính có giao dịch.
- Số tiền khác nhau cho cùng một đối tác.
- Chỉ ghi cổ tức với công ty con, thiếu mua và bán dịch vụ.
- Thiếu đối tác hoặc cổ đông lớn trong danh sách người liên quan.

## Lời văn

- Chỉ viết "hai tài liệu khác nhau". Không viết công ty vi phạm.
- Khoản góp vốn có thể là mua cổ phiếu từ bên thứ ba. Chưa rõ người bán thì gắn `can`, không gắn `thieu`.
- Quan hệ chưa rõ thì ghi cần chuyên viên xác định, không ghi "phải bổ sung".
- Không có trang nguồn thì không có dòng.
- Không kết luận được thì ghi "chưa kết luận" và lý do.
