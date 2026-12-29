const fs=require('fs'),D=require('docx'),H=require('./hoso.js');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,AlignmentType,HeadingLevel,ShadingType,Header,Footer,PageNumber,BorderStyle,PageOrientation,VerticalAlign,LevelFormat}=D;
const F='Times New Roman',N=v=>v.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),P2=(a,b)=>(a/b*100).toFixed(2).replace('.',',')+'%',tr=v=>(v/1e6).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d)(?=,|\d*,))/g,'.');
const trieu=v=>{const[a,b]=(v/1e6).toFixed(2).split('.');return N(a)+','+b};
// [[...]] trong chuỗi = chỗ cần công ty xác nhận, tô vàng
const runs=(s,o={})=>String(s).split(/(\[\[.*?\]\])/).filter(x=>x!=='').map(x=>x.startsWith('[[')?new TextRun({text:'['+x.slice(2,-2)+']',font:F,size:o.size||24,bold:true,shading:{type:ShadingType.CLEAR,fill:'FFF2A8',color:'auto'}}):new TextRun({text:x,font:F,size:o.size||24,bold:o.bold,italics:o.it}));
const p=(s,o={})=>new Paragraph({children:runs(s,o),alignment:o.al||AlignmentType.JUSTIFIED,spacing:{before:o.b||0,after:o.a==null?100:o.a,line:276},keepNext:o.kn});
const h=(s,l=1)=>new Paragraph({heading:l==1?HeadingLevel.HEADING_1:HeadingLevel.HEADING_2,children:[new TextRun({text:s})]});
const li=s=>new Paragraph({numbering:{reference:'b',level:0},children:runs(s),spacing:{after:60,line:276}});
const bd={style:BorderStyle.SINGLE,size:4,color:'555555'},B={top:bd,bottom:bd,left:bd,right:bd},nb={style:BorderStyle.NONE,size:0,color:'FFFFFF'},NB={top:nb,bottom:nb,left:nb,right:nb};
function T(head,rows,w,o={}){const sz=o.size||20,al=o.al||[];const W=w.reduce((a,b)=>a+b,0);
 const c=(s,i,hd,fill)=>new TableCell({borders:B,width:{size:w[i],type:WidthType.DXA},margins:{top:50,bottom:50,left:60,right:60},verticalAlign:hd?VerticalAlign.CENTER:VerticalAlign.TOP,shading:hd||fill?{type:ShadingType.CLEAR,fill:hd?'E8EDF5':fill,color:'auto'}:undefined,children:[new Paragraph({alignment:hd?AlignmentType.CENTER:(al[i]=='r'?AlignmentType.RIGHT:al[i]=='c'?AlignmentType.CENTER:AlignmentType.LEFT),children:runs(s===''||s==null?'':s,{size:sz,bold:hd||o.boldRow&&o.boldRow(s)})})]});
 return new Table({width:{size:W,type:WidthType.DXA},columnWidths:w,rows:[new TableRow({tableHeader:true,cantSplit:true,children:head.map((s,i)=>c(s,i,true))}),...rows.map(r=>new TableRow({cantSplit:true,children:r.map((s,i)=>c(s,i))}))]});}
const gap=()=>new Paragraph({children:[],spacing:{after:80}});
const style={default:{document:{run:{font:F,size:24}},heading1:{run:{font:F,size:26,bold:true,color:'000000'},paragraph:{spacing:{before:260,after:120},keepNext:true}},heading2:{run:{font:F,size:24,bold:true,color:'000000'},paragraph:{spacing:{before:160,after:80},keepNext:true}}}};
const numbering={config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'-',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:425,hanging:283}}}}]}]};
const hf=t=>({headers:{default:new Header({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:t,font:F,size:18,bold:true,color:'A4251D'})]})]})},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'Trang ',font:F,size:18}),new TextRun({children:[PageNumber.CURRENT],font:F,size:18}),new TextRun({text:'/',font:F,size:18}),new TextRun({children:[PageNumber.TOTAL_PAGES],font:F,size:18})]})]})}});
const M={top:1134,bottom:1134,left:1417,right:1134},A4={width:11906,height:16838};
const PT={page:{size:A4,margin:M}},LS={page:{size:{...A4,orientation:PageOrientation.LANDSCAPE},margin:{top:1000,bottom:1000,left:1000,right:1000}}};
const X='BẢN MẪU · CÔNG TY GIẢ ĐỊNH · SỐ LIỆU MINH HỌA · KHÔNG DÙNG ĐỂ CÔNG BỐ';
const C=H.cty,cw=s=>new TableCell({borders:NB,width:{size:4677,type:WidthType.DXA},children:s});
const ce=(s,o={})=>p(s,{al:AlignmentType.CENTER,a:20,...o});
const nghi=H.hdqt,sum=H.gd;
const truoc=g=>g[4]&&g[4].startsWith('04/2026/NQ-HĐQT');const thieuNQ=g=>g[4]==null, vuot=g=>g[5]&&g[3]>g[5];
const s1=[
 ce('Phụ lục V',{bold:true}),ce('(Ban hành kèm theo Thông tư số 96/2020/TT-BTC ngày 16 tháng 11 năm 2020 của Bộ trưởng Bộ Tài chính)',{it:true,size:20,a:160}),
 new Table({width:{size:9354,type:WidthType.DXA},columnWidths:[4677,4677],borders:{...NB,insideHorizontal:nb,insideVertical:nb},rows:[new TableRow({children:[cw([ce(C.ten,{bold:true,size:22}),ce('Số: ……/2027/BC-HĐQT',{size:22,b:60})]),cw([ce('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',{bold:true,size:21}),ce('Độc lập - Tự do - Hạnh phúc',{bold:true,size:22}),ce('Đồng Nai, ngày …… tháng 01 năm 2027',{it:true,size:22,b:60})])]})]}),
 ce('BÁO CÁO',{bold:true,size:30,b:240}),ce('Tình hình quản trị công ty',{bold:true,size:28}),ce('(Năm 2026)',{bold:true,a:160}),
 p('Kính gửi: Ủy ban Chứng khoán Nhà nước; '+C.san+'.',{a:140}),
 li('Tên công ty: '+C.ten),li('Địa chỉ trụ sở chính: '+C.diachi),li(`Điện thoại: ${C.dt}. Email: ${C.email}`),li(`Vốn điều lệ: ${N(C.von)} đồng`),li('Mã chứng khoán: '+C.ma),li('Mô hình quản trị công ty: '+C.mohinh),li('Về việc thực hiện chức năng kiểm toán nội bộ: '+C.ktnb),
 h('I. Hoạt động của Đại hội đồng cổ đông'),p('Các cuộc họp và nghị quyết của Đại hội đồng cổ đông, gồm cả nghị quyết được thông qua dưới hình thức lấy ý kiến bằng văn bản:'),
 T(['STT','Số nghị quyết','Ngày','Nội dung'],H.dhdcd.map((r,i)=>[i+1+'',...r]),[600,2000,1350,5404],{al:['c']}),
 h('II. Hội đồng quản trị (báo cáo năm)'),h('1. Thông tin về thành viên Hội đồng quản trị',2),
 T(['STT','Thành viên','Chức vụ','Ngày bổ nhiệm','Ngày miễn nhiệm'],nghi.map((r,i)=>[i+1+'',r[0],r[1],r[2],r[3]]),[600,2500,3254,1500,1500],{al:['c','','','c','c']}),
 h('2. Các cuộc họp Hội đồng quản trị',2),p(`Trong năm 2026, Hội đồng quản trị họp ${H.hop.length} lần, vào các ngày ${H.hop.join(', ')}.`),
 T(['STT','Thành viên','Số buổi họp tham dự','Tỷ lệ tham dự','Lý do không tham dự'],nghi.map((r,i)=>[i+1+'',r[0],`${r[5]}/${r[4]}`,P2(r[5],r[4]),r[6]]),[600,2500,1600,1400,3254],{al:['c','','c','c']}),
 h('3. Hoạt động giám sát của Hội đồng quản trị đối với Ban Tổng Giám đốc',2),
 ...H.giamsat.map(g=>li(`Ngày ${g[0]}: ${g[1]}.`)),li('Ngày 18/12/2026: thông qua kế hoạch kiểm toán nội bộ năm 2027 tại Nghị quyết số 08/2026/NQ-HĐQT.'),
 h('4. Hoạt động của các tiểu ban thuộc Hội đồng quản trị',2),p(`${H.tieuban.ten} được kiện toàn ngày 27/04/2026, gồm ${H.tieuban.tv}. Trong năm, Tiểu ban họp 01 lần ngày ${H.tieuban.hop} để ${H.tieuban.nd}.`),
 h('5. Các nghị quyết, quyết định của Hội đồng quản trị',2),T(['STT','Số nghị quyết','Ngày','Nội dung','Tỷ lệ thông qua'],H.nqhdqt.map((r,i)=>[i+1+'',...r]),[600,1750,1300,3704,2000],{al:['c']}),
 h('III. Ban Kiểm soát (báo cáo năm)'),h('1. Thông tin về thành viên Ban Kiểm soát',2),T(['STT','Thành viên','Chức vụ','Ngày bắt đầu là thành viên','Trình độ chuyên môn'],H.bks.map((r,i)=>[i+1+'',r[0],r[1],r[2],r[3]]),[600,2500,1500,1900,2854],{al:['c','','','c']}),
 h('2. Các cuộc họp của Ban Kiểm soát',2),p(`Trong năm 2026, Ban Kiểm soát họp ${H.hopbks.length} lần, vào các ngày ${H.hopbks.join(', ')}.`),
 T(['STT','Thành viên','Số buổi họp tham dự','Tỷ lệ tham dự','Tỷ lệ biểu quyết','Lý do không tham dự'],H.bks.map((r,i)=>[i+1+'',r[0],`${r[5]}/${r[4]}`,P2(r[5],r[4]),'100%',r[6]]),[600,2100,1400,1250,1700,2304],{al:['c','','c','c','c']}),
 h('3. Hoạt động giám sát của Ban Kiểm soát đối với Hội đồng quản trị, Ban Tổng Giám đốc và cổ đông',2),...H.giamsatbks.map(g=>li(`Ngày ${g[0]}: ${g[1]}.`)),
 h('4. Sự phối hợp giữa Ban Kiểm soát với Hội đồng quản trị, Ban Tổng Giám đốc và cán bộ quản lý khác',2),p(H.phoihopbks),
 h('5. Hoạt động khác của Ban Kiểm soát',2),p('[[Cần Ban Kiểm soát xác nhận có hay không]]'),
 h('IV. Ban điều hành'),T(['STT','Thành viên Ban điều hành','Ngày sinh','Trình độ chuyên môn','Ngày bổ nhiệm, miễn nhiệm'],H.bdh.map((r,i)=>[i+1+'',...r]),[600,3000,1300,2454,2000],{al:['c','','c']}),
 h('V. Kế toán trưởng'),T(['Họ và tên','Ngày sinh','Trình độ chuyên môn nghiệp vụ','Ngày bổ nhiệm, miễn nhiệm'],H.ktt,[2300,1300,3154,2600],{al:['','c']}),
 h('VI. Đào tạo về quản trị công ty'),p('Các khóa đào tạo về quản trị công ty mà thành viên Hội đồng quản trị, thành viên Ban Kiểm soát, Tổng Giám đốc, cán bộ quản lý khác và Thư ký công ty đã tham gia trong năm:'),...H.daotao.map(li),
];
const s2=[
 h('VII. Danh sách về người có liên quan của công ty và giao dịch của người có liên quan của công ty với chính công ty (báo cáo năm)'),
 h('1. Danh sách về người có liên quan của công ty',2),p('Người có liên quan là tổ chức được nêu trong bảng dưới đây. Người có liên quan là cá nhân được nêu tại Phụ lục 01 đính kèm.'),
 T(['STT','Tên tổ chức','Tài khoản giao dịch chứng khoán','Chức vụ tại công ty','Số Giấy NSH, ngày cấp, nơi cấp','Địa chỉ','Bắt đầu là người có liên quan','Không còn là người có liên quan','Lý do','Mối quan hệ với công ty'],H.tochuc.map((r,i)=>[i+1+'',r[0],'','',r[5]?'Có trong hồ sơ, không in ở bản mẫu':'[[Cần bổ sung]]',r[5]?'Có trong hồ sơ, không in ở bản mẫu':'[[Cần bổ sung]]',r[5]?r[2]:'[[Cần ngày bà Oanh làm Giám đốc]]',r[3],r[4],r[1]+(r[5]?'':'. [[Chưa có trong danh sách công ty lập, bổ sung từ bản kê khai của ông Hùng]]')]),[580,2420,1150,950,1750,1750,1250,1250,700,2938].map(x=>Math.round(x*0.99)),{size:18,al:['c','','','','','','c','c']}),
 p('Ghi chú: số Giấy NSH là số căn cước/hộ chiếu đối với cá nhân, hoặc số giấy chứng nhận đăng ký doanh nghiệp, giấy phép hoạt động hay giấy tờ pháp lý tương đương đối với tổ chức.',{it:true,size:20,b:60}),
 h('2. Giao dịch giữa công ty với người có liên quan của công ty; hoặc giữa công ty với cổ đông lớn, người nội bộ, người có liên quan của người nội bộ',2),
 p('Đơn vị tính: triệu đồng. Giá trị lấy theo sổ kế toán năm 2026, chưa kiểm toán.',{it:true}),
 T(['STT','Tên tổ chức, cá nhân','Mối quan hệ với công ty','Số Giấy NSH và địa chỉ','Thời điểm giao dịch','Số nghị quyết, quyết định thông qua','Nội dung, số lượng','Tổng giá trị giao dịch','Ghi chú'],
  [...H.gd.map((g,i)=>[i+1+'',g[0],g[1],'Như mục VII.1',H.tg[i],thieuNQ(g)?'[[Chưa có nghị quyết trong hồ sơ]]':g[4],g[2],trieu(g[3]),vuot(g)?`[[Vượt hạn mức ${N(g[5]/1e9)} tỷ đồng: ${trieu(g[3]-g[5])}. Cần nghị quyết cho phần vượt]]`+(truoc(g)?' [[Có giao dịch trước ngày 27/04/2026]]':''):truoc(g)?'[[Có giao dịch trước ngày 27/04/2026. Cần căn cứ cho giai đoạn này]]':'']),
   ...H.thulao.map((t,i)=>[H.gd.length+1+i+'','Người nội bộ của công ty','Người nội bộ','Phụ lục 02','Năm 2026',i?'[[Cần bổ sung số quyết định về tiền lương]]':'01/2026/NQ-ĐHĐCĐ ngày 24/04/2026',t[0],trieu(t[1]),''])],[500,2350,1500,1200,1500,1950,1950,1300,2340],{size:18,al:['c','','','','','','','r']}),
 h('3. Giao dịch giữa người nội bộ công ty, người có liên quan của người nội bộ với công ty con, công ty do công ty nắm quyền kiểm soát',2),p('Người nội bộ và người thân là cá nhân: không phát sinh, theo bản xác nhận của người nội bộ. Tổ chức có liên quan của người nội bộ (Tổng công ty Hạ tầng Mẫu Hải, Công ty TNHH Thương mại Mẫu Phúc): [[Cần đối chiếu với sổ kế toán của Công ty TNHH Vận tải Mẫu Long, hồ sơ chưa có]]'),
 h('4. Giao dịch giữa công ty với các đối tượng khác',2),
 p('4.1. Giao dịch giữa công ty với công ty mà thành viên Hội đồng quản trị, thành viên Ban Kiểm soát, Tổng Giám đốc và người quản lý khác đã và đang là thành viên sáng lập hoặc thành viên Hội đồng quản trị, Giám đốc (Tổng Giám đốc) điều hành trong thời gian ba (03) năm trở lại đây: Tổng công ty Hạ tầng Mẫu Hải (ông Trần Quốc Bình là thành viên Hội đồng quản trị, ông Vũ Văn Khải là Phó Tổng Giám đốc), chi tiết tại mục VII.2, số thứ tự 1 đến 3; Công ty TNHH Vận tải Mẫu Long (ông Đặng Văn Hùng là Chủ tịch Hội đồng thành viên), chi tiết tại mục VII.2, số thứ tự 4 và 5. [[Cần người nội bộ xác nhận thêm chức vụ đã thôi giữ trong 3 năm gần đây, bản kê khai chưa có cột này]]'),
 p(`4.2. Giao dịch giữa công ty với công ty mà người có liên quan của thành viên Hội đồng quản trị, thành viên Ban Kiểm soát, Tổng Giám đốc và người quản lý khác là thành viên Hội đồng quản trị, Giám đốc (Tổng Giám đốc) điều hành: Công ty TNHH Thương mại Mẫu Phúc, do bà Nguyễn Thị Kim Oanh (vợ ông Đặng Văn Hùng, Phó Tổng Giám đốc) làm Giám đốc. Chi tiết tại mục VII.2, số thứ tự 7.`),
 p('4.3. Các giao dịch khác của công ty (nếu có) có thể mang lại lợi ích vật chất hoặc phi vật chất đối với thành viên Hội đồng quản trị, thành viên Ban Kiểm soát, Tổng Giám đốc và người quản lý khác: Không phát sinh, theo bản xác nhận của người nội bộ.'),
 h('VIII. Giao dịch cổ phiếu của người nội bộ và người có liên quan của người nội bộ (báo cáo năm)'),
 h('1. Danh sách người nội bộ và người có liên quan của người nội bộ',2),p('Chi tiết tại Phụ lục 02 đính kèm.'),
 h('2. Giao dịch của người nội bộ và người có liên quan đối với cổ phiếu của công ty',2),
 T(['STT','Người thực hiện giao dịch','Quan hệ với người nội bộ','Số cổ phiếu đầu kỳ','Tỷ lệ đầu kỳ','Số cổ phiếu cuối kỳ','Tỷ lệ cuối kỳ','Lý do tăng, giảm'],
  H.noibo.flatMap(n=>[[n[0],n[1],n[2],n[3],n[4]],...n[5].map(r=>[r[0],`${r[1]} của ${n[0]}`,r[2],r[3],r[4]])]).filter(r=>r[2]!==r[3]).map((r,i)=>[i+1+'',r[0],r[1],N(r[2]),P2(r[2],C.cp),N(r[3]),P2(r[3],C.cp),r[4]+' cổ phiếu'+(H.cbtt.includes(r[0])?'':'. [[Chưa thấy hồ sơ công bố thông tin giao dịch]]')]),[580,2520,3000,1500,1200,1500,1200,3090],{al:['c','','','r','r','r','r']}),
 h('IX. Các vấn đề cần lưu ý khác'),p('Số liệu giao dịch với người có liên quan tại mục VII.2 lấy từ sổ kế toán năm 2026, chưa kiểm toán.'),
 p('[[Các điểm còn mở, xử lý xong thì xóa đoạn này: (1) giao dịch với Mẫu Long vượt hạn mức; (2) giao dịch với Mẫu Phúc chưa có nghị quyết; (3) giao dịch trước ngày 27/04/2026 chưa có căn cứ phê duyệt; (4) chưa thấy hồ sơ công bố giao dịch cổ phiếu của bà Nguyễn Thị Kim Oanh. Danh sách đầy đủ ở mục 2 Hồ sơ kiểm tra]]'),
 new Table({width:{size:14590,type:WidthType.DXA},columnWidths:[7295,7295],rows:[new TableRow({cantSplit:true,children:[
  new TableCell({borders:NB,width:{size:7295,type:WidthType.DXA},children:[p('Nơi nhận:',{bold:true,size:22,a:20,b:200}),p('- Như trên;',{size:22,a:20}),p('- Lưu: VT, Thư ký công ty.',{size:22})]}),
  new TableCell({borders:NB,width:{size:7295,type:WidthType.DXA},children:[ce('CHỦ TỊCH HỘI ĐỒNG QUẢN TRỊ',{bold:true,b:200}),ce('(Ký, ghi rõ họ tên và đóng dấu)',{it:true,a:300}),ce('[[Chưa ký. Bản mẫu không có giá trị công bố]]')]})]})]}),
];
let k=0;const pl1=[],pl2=[];
H.noibo.forEach((n,i)=>{const [bd0,kt]=[/từ (\S+)/.exec(n[1]),/đến (\S+)/.exec(n[1])];
 const hd=H.hdqt.find(x=>x[0].includes(n[0])),bk=H.bks.find(x=>x[0].includes(n[0]));const st=(hd&&hd[2])||(bk&&bk[2])||H.batdau[n[0]]||'[[Cần bổ sung]]';
 pl1.push([`${i+1}`,n[0],n[1],'Có trong hồ sơ, không in',st,kt?kt[1]:'',kt?'Miễn nhiệm':'','Người nội bộ']);
 n[5].filter(r=>!H.tochuc.some(t=>t[0]===r[0])).forEach((r,j)=>pl1.push([`${i+1}.${j+1}`,r[0],'',r[5]?'Có trong hồ sơ, không in':'[[Cần bổ sung]]',st,kt?kt[1]:'',kt?'Theo người nội bộ':'',`${r[1]} của ${n[0]}`]));
 pl2.push([`${i+1}`,n[0],'',n[1],'Có trong hồ sơ, không in',N(n[3]),P2(n[3],C.cp),'']);
 n[5].forEach((r,j)=>pl2.push([`${i+1}.${j+1}`,r[0],'',`${r[1]}${/Tổ chức/.test(r[1])?'':' của '+n[0]}`,r[5]?'Có trong hồ sơ, không in':'[[Cần bổ sung]]',N(r[3]),P2(r[3],C.cp),/ông Bình là/.test(r[1])?'[[Cần tên người đại diện vốn và số cổ phần từng người]]':/ông Khải làm/.test(r[1])?'Trùng dòng 1.3':'']));});
const s3=[ce('PHỤ LỤC 01',{bold:true}),ce('Danh sách người có liên quan của công ty là cá nhân',{bold:true,a:120}),T(['STT','Họ và tên','Chức vụ tại công ty','Số Giấy NSH, ngày cấp, nơi cấp, địa chỉ','Bắt đầu là người có liên quan','Không còn là người có liên quan','Lý do','Mối quan hệ với công ty'],pl1,[600,2300,3300,2100,1500,1500,1290,2000],{size:18,al:['c','','','','c','c']}),p('Ngày bắt đầu của người thân lấy theo ngày người nội bộ nhận chức vụ. [[Cần từng người nội bộ ký xác nhận đã kê khai đủ người có liên quan theo Luật Chứng khoán, gồm bố mẹ, bố mẹ vợ hoặc chồng, con, anh chị em ruột]]',{size:20,b:80})];
const s4=[ce('PHỤ LỤC 02',{bold:true}),ce('Danh sách người nội bộ và người có liên quan của người nội bộ',{bold:true,a:120}),T(['STT','Họ và tên','Tài khoản giao dịch chứng khoán','Chức vụ hoặc quan hệ','Số Giấy NSH, ngày cấp, nơi cấp, địa chỉ','Số cổ phiếu cuối kỳ','Tỷ lệ cuối kỳ','Ghi chú'],pl2,[600,2700,1400,3300,2000,1400,1150,2040],{size:18,al:['c','','','','','r','r']}),p('Số cổ phiếu cuối kỳ tại ngày 31/12/2026, trên tổng số 30.000.000 cổ phiếu. Với người thôi là người nội bộ trong năm, số liệu tại ngày thôi chức vụ. Cột tài khoản giao dịch chứng khoán để trống ở bản mẫu.',{it:true,size:20,b:80})];
const doc=(secs,t)=>new Document({creator:'Wealbee Check',title:t,styles:style,numbering,sections:secs});
const w=(d,f)=>Packer.toBuffer(d).then(b=>fs.writeFileSync(f,b));
fs.mkdirSync('ra',{recursive:true});
w(doc([{properties:PT,...hf(X),children:s1},{properties:LS,...hf(X),children:s2},{properties:LS,...hf(X),children:s3},{properties:LS,...hf(X),children:s4}],'Báo cáo tình hình quản trị công ty năm 2026 (bản mẫu)'),'ra/bao-cao-quan-tri-mau-2026.docx');
module.exports={p,h,li,T,ce,hf,PT,LS,doc,w,N,trieu,H,gap};
if(process.argv[2]=='qc') require('./phieu.js');
