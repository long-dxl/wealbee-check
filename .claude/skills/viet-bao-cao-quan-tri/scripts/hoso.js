// Hồ sơ đầu vào của CÔNG TY GIẢ ĐỊNH. Mọi tên người, tên công ty, số liệu đều là minh họa.
const me='Tổng công ty Hạ tầng Mẫu Hải (Công ty cổ phần)', con='Công ty TNHH Vận tải Mẫu Long', chi='Công ty Cổ phần Kho bãi Mẫu Tân', phuc='Công ty TNHH Thương mại Mẫu Phúc';
module.exports={
cty:{ten:'CÔNG TY CỔ PHẦN CẢNG CẠN MẪU VIỆT',diachi:'Số 01 đường Minh Họa, tỉnh Đồng Nai (địa chỉ giả định)',dt:'(0251) 000 0000',email:'congbothongtin@vidu.example',von:300000000000,cp:30000000,ma:'MVT (mã giả định)',mohinh:'Đại hội đồng cổ đông, Hội đồng quản trị, Ban Kiểm soát và Tổng Giám đốc',ktnb:'Đã thực hiện',san:'Sở Giao dịch Chứng khoán Thành phố Hồ Chí Minh',tts:812400000000/* tại 31/12/2025, theo HS-12 */},
hoso:[['HS-01','Điều lệ, giấy chứng nhận đăng ký doanh nghiệp'],['HS-02','Biên bản, nghị quyết Đại hội đồng cổ đông năm 2026'],['HS-03','Biên bản và sổ theo dõi các cuộc họp Hội đồng quản trị'],['HS-04','Sổ nghị quyết Hội đồng quản trị'],['HS-05','Biên bản và sổ theo dõi các cuộc họp Ban Kiểm soát'],['HS-06','Hồ sơ nhân sự quản lý'],['HS-07','Bản kê khai người có liên quan và xác nhận giao dịch của người nội bộ'],['HS-08','Sổ chi tiết giao dịch với bên liên quan năm 2026 (kế toán, chưa kiểm toán)'],['HS-09','Danh sách cổ đông tại 31/12/2025 và 31/12/2026; xác nhận số cổ phiếu của ông Nam, bà Ngọc và người thân tại ngày thôi chức vụ'],['HS-10','Hồ sơ công bố thông tin giao dịch cổ phiếu của người nội bộ'],['HS-11','Hồ sơ đào tạo'],['HS-12','Báo cáo tài chính năm 2025 đã kiểm toán'],['HS-13','Danh sách người có liên quan do công ty lập'],['HS-14','Quyết định số 03/2026/QĐ-HĐTV của Mẫu Long']],
dhdcd:[['01/2026/NQ-ĐHĐCĐ','24/04/2026','Họp thường niên năm 2026. Thông qua báo cáo của Hội đồng quản trị, Ban Kiểm soát; báo cáo tài chính năm 2025 đã kiểm toán; phân phối lợi nhuận năm 2025, chia cổ tức bằng tiền 8% (800 đồng/cổ phiếu); mức thù lao Hội đồng quản trị, Ban Kiểm soát năm 2026 không quá 1.500 triệu đồng; miễn nhiệm ông Nguyễn Hoài Nam và bầu bà Đỗ Thu Hà làm thành viên độc lập Hội đồng quản trị; danh sách đơn vị kiểm toán.'],['02/2026/NQ-ĐHĐCĐ','18/09/2026','Lấy ý kiến cổ đông bằng văn bản. Thông qua sửa đổi Điều lệ về ngành, nghề kinh doanh.']],
hdqt:[ // tên, chức vụ, bổ nhiệm, miễn nhiệm, số buổi thuộc diện dự, số buổi dự, lý do
['Ông Trần Quốc Bình','Chủ tịch, thành viên không điều hành','26/04/2024','',7,7,''],
['Bà Lê Thị Minh Anh','Thành viên, kiêm Tổng Giám đốc','26/04/2024','',7,7,''],
['Ông Phạm Đức Long','Thành viên không điều hành','26/04/2024','',7,7,''],
['Ông Vũ Văn Khải','Thành viên không điều hành','26/04/2024','',7,6,'Đi công tác nước ngoài ngày 29/07/2026'],
['Ông Nguyễn Hoài Nam','Thành viên độc lập','26/04/2024','24/04/2026',2,2,'Thôi là thành viên từ 24/04/2026'],
['Bà Đỗ Thu Hà','Thành viên độc lập','24/04/2026','',5,5,'Là thành viên từ 24/04/2026']],
// Trích biên bản họp HĐQT (HS-03)
giamsat:[['21/01/2026','Nghe Tổng Giám đốc báo cáo kết quả kinh doanh năm 2025'],['27/04/2026','Nghe Tổng Giám đốc báo cáo kết quả kinh doanh quý 1 và dự kiến giao dịch với người có liên quan năm 2026'],['29/07/2026','Nghe Tổng Giám đốc báo cáo kết quả kinh doanh 6 tháng đầu năm và tiến độ thực hiện nghị quyết'],['28/10/2026','Nghe Tổng Giám đốc báo cáo kết quả kinh doanh quý 3; nghe Trưởng Kiểm toán nội bộ báo cáo kết quả kiểm toán quy trình mua hàng']],
tieuban:{ten:'Tiểu ban Nhân sự và Lương thưởng',tv:'bà Đỗ Thu Hà (Trưởng tiểu ban) và ông Phạm Đức Long',hop:'20/07/2026',nd:'xem xét hồ sơ ứng viên Kế toán trưởng'},
hop:['21/01/2026','10/03/2026','27/04/2026','22/06/2026','29/07/2026','28/10/2026','18/12/2026'],
nqhdqt:[
['01/2026/NQ-HĐQT','21/01/2026','Thông qua kết quả kinh doanh năm 2025 và chương trình làm việc năm 2026 của Hội đồng quản trị','100% (5/5)'],
['02/2026/NQ-HĐQT','10/03/2026','Triệu tập họp Đại hội đồng cổ đông thường niên năm 2026, thông qua ngày đăng ký cuối cùng và tài liệu họp','100% (5/5)'],
['03/2026/NQ-HĐQT','27/04/2026','Phân công nhiệm vụ thành viên Hội đồng quản trị; kiện toàn Tiểu ban Nhân sự và Lương thưởng','100% (5/5)'],
['04/2026/NQ-HĐQT','27/04/2026','Thông qua hạn mức giao dịch với người có liên quan cho cả năm 2026 (Tổng công ty Hạ tầng Mẫu Hải: mua dịch vụ 50 tỷ đồng, bán dịch vụ 20 tỷ đồng; Vận tải Mẫu Long: mua dịch vụ 30 tỷ đồng; Kho bãi Mẫu Tân: bán dịch vụ 6 tỷ đồng)','100% số thành viên có quyền biểu quyết (3/3). Ông Bình và ông Khải không biểu quyết do có liên quan'],
['05/2026/NQ-HĐQT','22/06/2026','Chọn đơn vị kiểm toán báo cáo tài chính năm 2026; chốt ngày đăng ký cuối cùng chia cổ tức năm 2025 bằng tiền; thông qua việc lấy ý kiến cổ đông bằng văn bản về sửa đổi Điều lệ','100% (5/5)'],
['06/2026/NQ-HĐQT','29/07/2026','Miễn nhiệm bà Trịnh Thị Ngọc, bổ nhiệm ông Lý Minh Châu giữ chức Kế toán trưởng từ 01/08/2026','100% số thành viên dự họp (4/4)'],
['07/2026/NQ-HĐQT','28/10/2026','Thông qua hạn mức vay vốn lưu động tại ngân hàng cho năm 2027','100% (5/5)'],
['08/2026/NQ-HĐQT','18/12/2026','Thông qua kế hoạch kinh doanh và kế hoạch kiểm toán nội bộ năm 2027','100% (5/5)']],
bks:[['Bà Hoàng Thị Lan','Trưởng ban','26/04/2024','Cử nhân kế toán kiểm toán',4,4,''],['Ông Bùi Anh Tuấn','Thành viên','26/04/2024','Cử nhân luật',4,3,'Nghỉ ốm ngày 20/07/2026'],['Bà Ngô Thị Mai','Thành viên','26/04/2024','Thạc sĩ tài chính',4,4,'']],
// Trích biên bản họp BKS (HS-05); mọi vấn đề đều được 100% thành viên dự họp thông qua
giamsatbks:[['15/01/2026','Thông qua kế hoạch hoạt động năm 2026 của Ban Kiểm soát'],['06/04/2026','Thẩm định báo cáo tài chính năm 2025 đã kiểm toán, thông qua báo cáo trình Đại hội đồng cổ đông thường niên'],['20/07/2026','Xem xét báo cáo tài chính quý 2/2026 và việc công bố thông tin 6 tháng đầu năm'],['20/10/2026','Xem xét việc thực hiện nghị quyết Đại hội đồng cổ đông; kiến nghị Ban Tổng Giám đốc theo dõi hạn mức giao dịch với người có liên quan theo từng quý']],
phoihopbks:'Trưởng Ban Kiểm soát dự 5 trên 7 cuộc họp Hội đồng quản trị trong năm theo giấy mời. Kiến nghị của Ban Kiểm soát ngày 20/10/2026 đã được gửi Hội đồng quản trị và Tổng Giám đốc.',
hopbks:['15/01/2026','06/04/2026','20/07/2026','20/10/2026'],
bdh:[['Bà Lê Thị Minh Anh, Tổng Giám đốc','12/08/1978','Thạc sĩ quản trị kinh doanh','Bổ nhiệm 02/05/2024'],['Ông Đặng Văn Hùng, Phó Tổng Giám đốc','03/11/1980','Kỹ sư giao thông vận tải','Bổ nhiệm 15/05/2023']],
ktt:[['Bà Trịnh Thị Ngọc','20/02/1975','Cử nhân kế toán, chứng chỉ kế toán trưởng','Bổ nhiệm 01/06/2019, miễn nhiệm 01/08/2026'],['Ông Lý Minh Châu','09/09/1986','Thạc sĩ kế toán, chứng chỉ kế toán trưởng','Bổ nhiệm 01/08/2026']],
daotao:['Bà Đỗ Thu Hà: khóa quản trị công ty dành cho thành viên Hội đồng quản trị, tháng 6/2026.','Bà Lê Thị Minh Anh, ông Lý Minh Châu và bà Phan Thu Trang: khóa cập nhật quy định công bố thông tin, tháng 11/2026.'],
// Bên liên quan là tổ chức: tên, quan hệ, từ ngày, đến ngày, lý do, có trong danh sách công ty lập không
tochuc:[[me,'Công ty mẹ, sở hữu 51,00%. Ông Trần Quốc Bình là thành viên Hội đồng quản trị, ông Vũ Văn Khải là Phó Tổng Giám đốc của tổ chức này','18/06/2015','','',1],[con,'Công ty con, Công ty sở hữu 65%. Ông Đặng Văn Hùng là Chủ tịch Hội đồng thành viên','10/10/2018','','',1],[chi,'Công ty cùng công ty mẹ','22/03/2017','','',1],[phuc,'Bà Nguyễn Thị Kim Oanh (vợ ông Đặng Văn Hùng, Phó Tổng Giám đốc) là Giám đốc','15/05/2023','','',0]],
// stt, bên, quan hệ, nội dung, số tiền, căn cứ, hạn mức
gd:[[me,'Công ty mẹ','Mua dịch vụ thuê hạ tầng cảng cạn',46820500000,'04/2026/NQ-HĐQT ngày 27/04/2026',50000000000],
[me,'Công ty mẹ','Bán dịch vụ lưu kho',18346250000,'04/2026/NQ-HĐQT ngày 27/04/2026',20000000000],
[me,'Công ty mẹ','Trả cổ tức năm 2025 bằng tiền',12240000000,'01/2026/NQ-ĐHĐCĐ ngày 24/04/2026',null],
[con,'Công ty con','Mua dịch vụ vận tải',32418700000,'04/2026/NQ-HĐQT ngày 27/04/2026',30000000000],
[con,'Công ty con','Nhận lợi nhuận được chia năm 2025',3250000000,'03/2026/QĐ-HĐTV ngày 25/03/2026 của công ty con',null],
[chi,'Công ty cùng công ty mẹ','Bán dịch vụ bốc xếp',5127400000,'04/2026/NQ-HĐQT ngày 27/04/2026',6000000000],
[phuc,'Người có liên quan của người nội bộ','Mua vật tư, văn phòng phẩm',742600000,null,null]],
thulao:[['Thù lao Hội đồng quản trị, Ban Kiểm soát',1464000000],['Tiền lương, thưởng Tổng Giám đốc, Phó Tổng Giám đốc, Kế toán trưởng',4920000000]],
// người nội bộ: tên, chức vụ, cp đầu, cp cuối, lý do, [người liên quan: tên, quan hệ, đầu, cuối, lý do, giấy tờ]
noibo:[
['Trần Quốc Bình','Chủ tịch Hội đồng quản trị',120000,120000,'',[['Phạm Thị Thu','Vợ',0,0,'',1],['Trần Quốc An','Con',0,0,'',1],[me,'Tổ chức ông Bình là thành viên Hội đồng quản trị',15300000,15300000,'',1]]],
['Lê Thị Minh Anh','Thành viên Hội đồng quản trị, Tổng Giám đốc',85000,105000,'Mua 20.000',[['Hoàng Văn Sơn','Chồng',0,0,'',1],['Lê Văn Thành','Bố đẻ',0,0,'',1]]],
['Phạm Đức Long','Thành viên Hội đồng quản trị',0,0,'',[['Vũ Thị Hạnh','Vợ',0,0,'',1]]],
['Vũ Văn Khải','Thành viên Hội đồng quản trị',0,0,'',[['Đinh Thị Loan','Vợ',0,0,'',1],[me,'Tổ chức ông Khải làm Phó Tổng Giám đốc',15300000,15300000,'',1],['Vũ Đình Khoa','Con',0,0,'',0]]],
['Đỗ Thu Hà','Thành viên độc lập, từ 24/04/2026',0,0,'',[['Đỗ Mạnh Cường','Anh ruột',0,0,'',0]]],
['Nguyễn Hoài Nam','Thành viên độc lập, đến 24/04/2026',10000,10000,'',[['Mai Thị Dung','Vợ',0,0,'',1]]],
['Hoàng Thị Lan','Trưởng Ban Kiểm soát',2000,2000,'',[['Lương Văn Phú','Chồng',0,0,'',1]]],
['Bùi Anh Tuấn','Thành viên Ban Kiểm soát',0,0,'',[['Cao Thị Yến','Vợ',0,0,'',1]]],
['Ngô Thị Mai','Thành viên Ban Kiểm soát',0,0,'',[['Ngô Văn Lộc','Bố đẻ',0,0,'',1]]],
['Đặng Văn Hùng','Phó Tổng Giám đốc',42000,30000,'Bán 12.000',[['Nguyễn Thị Kim Oanh','Vợ',5000,0,'Bán 5.000',1],['Đặng Gia Huy','Con',0,0,'',1],[con,'Tổ chức ông Hùng làm Chủ tịch Hội đồng thành viên',0,0,'',1],[phuc,'Tổ chức bà Oanh làm Giám đốc',0,0,'',0]]],
['Trịnh Thị Ngọc','Kế toán trưởng, đến 01/08/2026',3000,3000,'',[['Tạ Văn Hiếu','Chồng',0,0,'',1]]],
['Lý Minh Châu','Kế toán trưởng, từ 01/08/2026',0,0,'',[['Hà Thị Phương','Vợ',0,0,'',1]]],
['Tô Văn Nghĩa','Trưởng Kiểm toán nội bộ',0,0,'',[['Chu Thị Hiền','Vợ',0,0,'',1]]],
['Phan Thu Trang','Người phụ trách quản trị công ty, Thư ký công ty, người được ủy quyền công bố thông tin',1500,1500,'',[['Phan Văn Quý','Bố đẻ',0,0,'',1]]]],
// Thời gian phát sinh theo sổ chi tiết HS-08, cùng thứ tự với gd
tg:['01/2026 đến 12/2026','01/2026 đến 12/2026','15/07/2026','01/2026 đến 12/2026','10/04/2026','02/2026 đến 12/2026','03/2026 đến 11/2026'],
batdau:{'Đặng Văn Hùng':'15/05/2023','Trịnh Thị Ngọc':'01/06/2019','Lý Minh Châu':'01/08/2026','Tô Văn Nghĩa':'01/03/2022','Phan Thu Trang':'05/01/2021'},
// Bản xác nhận của người nội bộ (HS-07), gồm giao dịch với công ty con và lợi ích khác
xacnhan:{congtycon:'Tất cả người nội bộ xác nhận bản thân và người thân là cá nhân không có giao dịch với công ty con',loiich:'Không có giao dịch khác'},
cbtt:['Lê Thị Minh Anh','Đặng Văn Hùng'], // hồ sơ HS-10 có đủ đăng ký và kết quả giao dịch
};
