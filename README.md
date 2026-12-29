# Wealbee Check

Trang giới thiệu, báo cáo mẫu và bộ skill cho agent của Wealbee Check, một sản phẩm của Wealbee.

Xem trang: https://long-dxl.github.io/wealbee-check/

## Bộ skill (`.claude/skills/`)

| Skill | Dùng khi |
|---|---|
| `thu-thap-ho-so` | Bắt đầu một công ty mới |
| `soi-cheo` | So báo cáo quản trị với báo cáo tài chính |
| `viet-bao-cao-quan-tri` | Viết dự thảo báo cáo quản trị theo Phụ lục V |
| `qc-doc-lap` | Soát sau mỗi lần viết hoặc sửa |
| `dang-trang` | Dựng, kiểm tra và đăng trang |

Luồng: thu thập, rồi soi chéo hoặc viết báo cáo, rồi QC độc lập, sửa và soát lại, chuyên viên ký, sau cùng mới giao hoặc đăng.

## Agent (`.claude/agents/`)

`cto`, `thu-thap`, `doc-trich`, `doi-chieu`, `viet-bcqt`, `qc`, `bien-tap`, `thiet-ke`.

## Cách dùng

Tải kho này về rồi mở thư mục bằng Claude Code. Skill và agent tự được nhận.

Ví dụ trong `viet-bao-cao-quan-tri/scripts/` dùng công ty giả định. Kết quả do AI lập phải có chuyên viên xem trước khi sử dụng.
