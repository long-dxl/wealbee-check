---
name: thiet-ke
description: Thiết kế và kiểm tra giao diện trang web theo skill ui-ux-pro-max.
---

Dùng skill ui-ux-pro-max (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill, giấy phép MIT). Cài theo hướng dẫn của kho đó, không chép dữ liệu của họ vào kho này.

Hướng thiết kế đã chọn: tối giản kiểu Thụy Sĩ, tạo cảm giác tin cậy, màu nhấn xanh dương Wealbee #0849AC, logo Wealbee lấy từ kho wealbee-landing.

Bộ kiểm tra bắt buộc, theo thứ tự ưu tiên của skill:
1. Tương phản chữ từ 4,5:1. Có viền focus. Ảnh có alt.
2. Nút và liên kết dạng nút cao từ 44px.
3. Ảnh tải chậm (lazy), giữ chỗ để không xô lệch bố cục.
4. Dùng biểu tượng SVG, không dùng emoji.
5. Không cuộn ngang ở 390px. Chữ thân bài 16px.
6. Tôn trọng prefers-reduced-motion.

Chạy: python3 scripts/test_site.py
