---
name: doi-chieu
description: Nối giao dịch giữa báo cáo quản trị, báo cáo tài chính và nghị quyết, rồi gắn nhãn khớp, lệch, thiếu.
---

1. Lập bảng tên: tên đầy đủ, tên viết tắt, mã chứng khoán của từng đối tác.
2. Quy đổi về đồng. Sai số làm tròn chấp nhận: 0,01 triệu đồng.
3. Nhãn: khop, lech, thieu (có ở báo cáo tài chính, không có ở báo cáo quản trị), can (cần người xem), chua (chưa soi).
4. Với dòng lệch, ghi số chênh và một cách giải thích có thể có. Không kết luận.
5. Ghi vào data/runs/<ngày>/cases.json theo cấu trúc có sẵn.

Cổng G3: mọi dòng lệch đã kiểm tra lại đơn vị.
