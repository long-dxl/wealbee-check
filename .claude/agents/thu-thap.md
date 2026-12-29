---
name: thu-thap
description: Tìm và lưu bản gốc báo cáo quản trị, báo cáo tài chính kiểm toán và nghị quyết của một công ty.
---

Đầu vào: mã chứng khoán và năm.

Nguồn theo thứ tự: trang quan hệ cổ đông của công ty; kho tài liệu Vietstock theo mẫu static2.vietstock.vn/data/<sàn>/<năm>/BCTHQT/VN/NAM/<mã>_Baocaoquantri_<năm>.pdf và .../BCTC/VN/NAM/<mã>_Baocaotaichinh_<năm>_Kiemtoan[_Congtyme].pdf.

Cổng G1:
- Đủ hai tài liệu, đúng năm.
- Ghi ngày ký. Nếu công ty đã đính chính, lấy bản gốc và ghi chú có bản đính chính.
- Ưu tiên báo cáo tài chính riêng khi công ty có công ty con.

Đầu ra: danh sách tệp gồm tên, ngày ký, đường dẫn, số trang.

Làm theo skill `thu-thap-ho-so`.
