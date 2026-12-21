/* DH CENTER – Toán 11 HK1 – Ngân hàng câu hỏi bổ sung (v1.1.0): nạp thêm từ PDF nguồn.
 * Quy ước như questions.js. Đáp án do DH CENTER tự giải, st:'AI' (chờ GV duyệt). */
window.T11 = window.T11 || {};
(function(){const R=String.raw;
function A(lesson,lv,src,list){list.forEach(x=>{
  const q=Object.assign({lesson,lv,src,type:'mcq',st:'AI'},x);
  q.id=lesson+'-'+String(T11.questions.filter(z=>z.lesson===lesson).length+1).padStart(2,'0');
  T11.questions.push(q);});}

/* ===== PHƯỚC LONG – Đề 1 (tr.2–5) ===== */
A('l10','TH','PL tr.2',[
{q:R`Cho tứ diện $ABCD$, gọi $E,F$ lần lượt là trung điểm của $AB$, $CD$; $G$ là trọng tâm tam giác $BCD$. Giao điểm của đường thẳng $EG$ và mặt phẳng $(ACD)$ là`,o:[R`Giao điểm của đường thẳng $EG$ và $AF$`,R`Điểm $F$`,R`Giao điểm của đường thẳng $EG$ và $CD$`,R`Giao điểm của đường thẳng $EG$ và $AC$`],a:0,
 sol:R`$G$ nằm trên trung tuyến $BF$ nên $EG\subset(ABF)$. Mà $(ABF)\cap(ACD)=AF$. Vậy $EG\cap(ACD)=EG\cap AF$.`,rev:'Chọn mặt phẳng phụ $(ABF)$ chứa $EG$.'},
{q:R`Cho hình chóp tứ giác $S.ABCD$. Gọi $M,N$ lần lượt là trung điểm của $SA$ và $SC$. Mệnh đề nào sau đây đúng?`,o:[R`$MN\parallel(SAB)$`,R`$MN\parallel(SBC)$`,R`$MN\parallel(SBD)$`,R`$MN\parallel(ABCD)$`],a:3,
 sol:R`$MN$ là đường trung bình của tam giác $SAC$ nên $MN\parallel AC$, mà $AC\subset(ABCD)$ và $MN\not\subset(ABCD)$ ⇒ $MN\parallel(ABCD)$.`,rev:'Đường trung bình + đường song song mặt phẳng.'},
{q:R`Cho hình chóp tứ giác $S.ABCD$. Gọi $I,J,K$ lần lượt là trọng tâm các tam giác $ABC$, $SBC$ và $SAC$. Khẳng định nào <b>đúng</b>?`,o:[R`$(IJK)\parallel(SAB)$`,R`$(IJK)\parallel(SAC)$`,R`$(IJK)\parallel(SDC)$`,R`$(IJK)\parallel(SBC)$`],a:0,lv:'VD',
 sol:R`Gọi $N,M$ là trung điểm $BC,AC$. $\frac{NI}{NA}=\frac{NJ}{NS}=\frac13$ ⇒ $IJ\parallel AS$; $\frac{MI}{MB}=\frac{MK}{MS}=\frac13$ ⇒ $IK\parallel BS$. Hai đường cắt nhau $IJ,IK$ cùng song song $(SAB)$ ⇒ $(IJK)\parallel(SAB)$.`,rev:'Định lý Thalès đảo + hai mặt phẳng song song.'}
]);
A('l10','TH','PL tr.2–3',[
{type:'tf',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $H,I,K$ lần lượt là trung điểm của $SA,SB,SC$. Gọi $M$ là giao điểm của $AI$ và $KD$; $N$ là giao điểm của $DH$ và $CI$. Khi đó:`,o:[R`$SM\parallel HI$.`,R`$HI\parallel(ABCD)$.`,R`$(HIK)\parallel(ABCD)$.`,R`$MN$ cắt $(HIK)$ tại giao điểm của $MN$ và $HI$.`],a:[true,true,true,false],src:'PL tr.3',
 sol:R`$M\in(SAB)\cap(SCD)$ nên $SM\parallel AB$; mà $HI\parallel AB$ ⇒ a) đúng. b) $HI\parallel AB\subset(ABCD)$ ⇒ đúng. c) $HI\parallel AB$, $IK\parallel BC$ ⇒ $(HIK)\parallel(ABCD)$ đúng. d) Tương tự $SN\parallel AD$ nên $M,N$ nằm trong mặt phẳng qua $S$ song song $(ABCD)$, song song với $(HIK)$ ⇒ $MN\parallel(HIK)$, không cắt ⇒ sai.`,rev:'Giao tuyến của hai mặt phẳng chứa hai đường song song.'}
]);
A('l7','TH','PL tr.3',[
{type:'tf',lv:'VD',q:R`Cho $f(x)=\dfrac{\sqrt{x+1}-2}{x^2-3x}$ và $g(x)=\dfrac{-x^2+x+2}{2x^2+5x+3}$. Các mệnh đề sau đúng hay sai?`,o:[R`$\lim_{x\to0}g(x)=-\frac12$.`,R`$\lim_{x\to-1}f(x)=\frac12$.`,R`$\lim_{x\to-1}g(x)=3$.`,R`$\lim_{x\to3}f(x)=\frac1{12}$.`],a:[false,false,true,true],
 sol:R`a) $g(0)=\frac23$ ⇒ sai. b) $f(-1)=\frac{0-2}{1+3}=-\frac12$ ⇒ sai. c) $-x^2+x+2=-(x-2)(x+1)$, $2x^2+5x+3=(2x+3)(x+1)$ ⇒ $g\to\frac{-(x-2)}{2x+3}\to3$ đúng. d) $\sqrt{x+1}-2=\frac{x-3}{\sqrt{x+1}+2}$ ⇒ $f=\frac1{x(\sqrt{x+1}+2)}\to\frac1{12}$ đúng.`,rev:'Nhân liên hợp và phân tích nhân tử.'}
]);
A('l11','TH','PL tr.3',[
{type:'tf',lv:'TH',q:R`Điện lượng (nghìn mAh) của pin: $[0{,}9;0{,}95):10$, $[0{,}95;1{,}0):20$, $[1{,}0;1{,}05):35$, $[1{,}05;1{,}1):15$, $[1{,}1;1{,}15):5$.`,o:[R`Số trung bình là $1{,}016$.`,R`Mốt là $M_o=1{,}02$.`,R`Tứ phân vị thứ nhất $Q_1=0{,}98$.`,R`Trung vị là $Q_2=1{,}5$.`],a:[true,true,true,false],
 sol:R`$n=85$. a) $\bar x=\frac{0{,}925\cdot10+0{,}975\cdot20+1{,}025\cdot35+1{,}075\cdot15+1{,}125\cdot5}{85}=\frac{86{,}375}{85}\approx1{,}016$ ✓. b) $M_o=1+\frac{35-20}{(35-20)+(35-15)}\cdot0{,}05\approx1{,}02$ ✓. c) $\frac n4=21{,}25$, nhóm $[0{,}95;1)$, $C=10$: $Q_1=0{,}95+\frac{11{,}25}{20}\cdot0{,}05\approx0{,}98$ ✓. d) $\frac n2=42{,}5$, nhóm $[1;1{,}05)$, $C=30$: $Q_2=1+\frac{12{,}5}{35}\cdot0{,}05\approx1{,}02$ (không thể là $1{,}5$, vì $1{,}5$ nằm ngoài mọi nhóm) ✗.`,rev:'Trung vị luôn nằm trong khoảng dữ liệu.'}
]);
A('l5','TH','PL tr.3',[
{type:'tf',lv:'VD',q:R`Cho cấp số nhân $(u_n)$ thỏa mãn $\begin{cases}u_4=\frac2{27}\\u_3=243u_8\end{cases}$. Khi đó:`,o:[R`Số hạng $u_1=2$.`,R`$\lim(u_1-u_n)=2$.`,R`Số $\frac2{6561}$ là số hạng thứ $8$ của cấp số nhân.`,R`Tổng chín số hạng đầu của cấp số nhân là số lớn hơn $3$.`],a:[true,true,false,false],
 sol:R`$u_8=u_3q^5\Rightarrow243q^5=1\Rightarrow q=\frac13$. $u_4=u_1q^3\Rightarrow u_1=\frac2{27}\cdot27=2$ ✓. $u_n\to0$ nên $\lim(u_1-u_n)=2$ ✓. $u_8=2\cdot3^{-7}=\frac2{2187}$ (còn $\frac2{6561}=u_9$) ✗. $S_9=\frac{2(1-3^{-9})}{2/3}=3(1-3^{-9})<3$ ✗.`,rev:'$u_n=u_1q^{n-1}$ và tổng CSN.'},
{type:'tf',lv:'VD',q:R`Anh Bình tích góp tiền mua ô tô giá $1{,}259$ tỉ đồng. <b>Đợt 1:</b> tháng sau tích góp nhiều hơn tháng trước $2$ triệu, đến tháng thứ $10$ góp $21$ triệu; hết đợt 1 có tất cả $624$ triệu. <b>Đợt 2:</b> tháng đầu $5$ triệu, mỗi tháng sau gấp đôi tháng trước.`,o:[R`Đợt 1 là cấp số cộng với $d=2$ triệu và $u_1=3$ triệu.`,R`Anh Bình tích lũy hết đợt 1 trong $25$ tháng.`,R`Đợt 2 là cấp số nhân với $q=2$ và $u_1=5$ triệu.`,R`Để đủ tiền mua ô tô thì anh Bình tích góp ít nhất $31$ tháng.`],a:[true,false,true,true],
 sol:R`a) $u_{10}=u_1+9\cdot2=21\Rightarrow u_1=3$ ✓. b) $S_n=\frac{n[6+2(n-1)]}2=n(n+2)=624\Rightarrow n=24$ (không phải 25) ✗. c) ✓. d) Còn thiếu $1259-624=635$ triệu: $5\cdot\frac{2^m-1}{2-1}\ge635\Rightarrow2^m\ge128\Rightarrow m\ge7$. Tổng $24+7=31$ tháng ✓.`,rev:'Phối hợp CSC và CSN.'},
{type:'short',lv:'VD',q:R`Một công ty tuyển chuyên gia với mức lương năm đầu là $240$ triệu đồng và cam kết tăng $5\%$ lương mỗi năm so với năm liền trước. Tính tổng số lương chuyên gia nhận được sau $10$ năm (làm tròn đến triệu đồng).`,a:3019,tol:0.5,
 sol:R`CSN $u_1=240$, $q=1{,}05$: $S_{10}=240\cdot\frac{1{,}05^{10}-1}{0{,}05}\approx240\cdot12{,}5779\approx3018{,}7\approx3019$ (triệu đồng).`,rev:'Tổng CSN.'},
{type:'short',lv:'VD',q:R`Để trang hoàng, chuột Mickey tô màu xám các hình vuông nhỏ đánh số $1,2,3,\dots$ trong tấm bìa hình vuông cạnh $1$; cạnh hình vuông kế tiếp bằng một nửa cạnh hình vuông trước (hình vuông đầu cạnh $\frac12$). Tính tổng diện tích phải tô màu (nếu quy trình kéo dài vô hạn). Nhập đáp số là số thập phân làm tròn đến hàng phần nghìn.`,a:0.333,tol:0.001,src:'PL tr.4',
 sol:R`Diện tích các hình vuông: $\frac14,\frac1{16},\frac1{64},\dots$ là CSN lùi vô hạn với $u_1=\frac14$, $q=\frac14$. $S=\frac{1/4}{1-1/4}=\frac13\approx0{,}333$.`,rev:'Tổng CSN lùi vô hạn.'}
]);
A('l11','TH','PL tr.4',[
{type:'short',lv:'TH',q:R`Đo chiều cao (cm) của $48$ học sinh lớp 11A: $[150;155):2$, $[155;160):7$, $[160;165):11$, $[165;170):8$, $[170;175):15$, $[175;180):3$, $[180;185):2$. Tính trung vị của mẫu số liệu (làm tròn đến hàng phần mười).`,a:167.5,tol:0.05,
 sol:R`$\frac n2=24$. Tích lũy: $2,9,20,28,\dots$ Nhóm $[165;170)$, $C=20$, $n_m=8$: $M_e=165+\frac{24-20}8\cdot5=167{,}5$.`,rev:'Tìm nhóm chứa trung vị.'}
]);
A('l4','VD','PL tr.4',[
{type:'short',lv:'VD',q:R`Số hạng thứ hai, số hạng đầu và số hạng thứ ba của một cấp số cộng với công sai khác $0$ theo thứ tự đó lập thành một cấp số nhân với công bội $q$. Tìm $q$.`,a:-2,tol:0,
 sol:R`Đặt CSC $u_1=a$, công sai $d\ne0$. Ba số $a+d,\ a,\ a+2d$ lập CSN ⇒ $a^2=(a+d)(a+2d)\Rightarrow d(3a+2d)=0\Rightarrow a=-\frac{2d}3$. Khi đó $q=\frac{a}{a+d}=\frac{-2d/3}{d/3}=-2$.`,rev:'Tính chất $b^2=ac$ của CSN.'}
]);

/* ===== PHƯỚC LONG – Đề 2 (tr.6–9) ===== */
A('l5','NB','PL tr.6',[
{q:R`Dãy số cho bởi công thức nào dưới đây <b>không</b> phải là cấp số nhân?`,o:[R`$u_n=\frac{3^n}2$`,R`$u_n=\frac2{5^n}$`,R`$u_n=(-1)^n$`,R`$u_n=3n+2$`],a:3,
 sol:R`$u_n=3n+2$ có hiệu liên tiếp bằng $3$ không đổi ⇒ là cấp số cộng, không phải CSN. Ba dãy còn lại có tỉ số liên tiếp không đổi ($\frac32,\frac15,-1$).`,rev:'Xét tỉ số $\\frac{u_{n+1}}{u_n}$.'},
{q:R`Tính tổng $S=1+\frac14+\frac1{4^2}+\cdots+\frac1{4^n}+\cdots$`,o:[R`$\frac14$`,R`$\frac43$`,R`$\frac53$`,R`$\frac13$`],a:1,lv:'TH',
 sol:R`CSN lùi vô hạn $u_1=1$, $q=\frac14$: $S=\frac1{1-1/4}=\frac43$.`,rev:'$S=\\frac{u_1}{1-q}$.'},
{q:R`Xác định $x$ dương để $2x-3;\ x;\ 2x+3$ lập thành cấp số nhân.`,o:[R`$x=\sqrt3$`,R`$x=\pm\sqrt3$`,R`Không có giá trị nào của $x$`,R`$x=3$`],a:0,lv:'TH',
 sol:R`$x^2=(2x-3)(2x+3)=4x^2-9\Rightarrow3x^2=9\Rightarrow x=\pm\sqrt3$; lấy $x>0$: $x=\sqrt3$ (các số $2\sqrt3-3,\sqrt3,2\sqrt3+3$ đều khác $0$).`,rev:'$b^2=ac$ và điều kiện $x>0$.'},
{q:R`Cho cấp số nhân $(u_n)$ có $u_1=-3$, $u_2=-12$. Tổng của $13$ số hạng đầu tiên là`,o:[R`$S_{13}=4^{13}-1$`,R`$S_{13}=1-4^{12}$`,R`$S_{13}=1-4^{13}$`,R`$S_{13}=4^{12}-1$`],a:2,
 sol:R`$q=4$. $S_{13}=-3\cdot\frac{4^{13}-1}{3}=-(4^{13}-1)=1-4^{13}$.`,rev:'$S_n=u_1\\frac{q^n-1}{q-1}$.'}
]);
A('l10','NB','PL tr.6',[
{q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M,N,I$ lần lượt là trung điểm của $SA,SD$ và $AB$. Khẳng định nào sau đây <b>SAI</b>?`,o:[R`$MN\parallel BC$`,R`$MI\parallel NO$`,R`$MO\parallel SC$`,R`$NI\parallel CD$`],a:3,lv:'TH',
 sol:R`$MN\parallel AD\parallel BC$ ✓; $MI\parallel SB$ và $NO\parallel SB$ ⇒ $MI\parallel NO$ ✓; $MO\parallel SC$ ✓. $NI$ không song song $CD$ (vì $N$ không nằm trong mặt phẳng đáy) ⇒ sai.`,rev:'Đường trung bình trong các tam giác.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $M,I$ lần lượt là trung điểm của $SA$, $BC$; điểm $G$ nằm giữa $S$ và $I$ sao cho $\frac{SG}{SI}=\frac35$. Giao điểm của đường thẳng $MG$ với mặt phẳng $(ABCD)$ là`,o:[R`giao điểm của $MG$ và $AI$`,R`giao điểm của $MG$ và $BC$`,R`giao điểm của $MG$ và $CD$`,R`giao điểm của $MG$ và $AB$`],a:0,lv:'TH',
 sol:R`$MG\subset(SAI)$ và $(SAI)\cap(ABCD)=AI$ ⇒ giao điểm là $MG\cap AI$.`,rev:'Mặt phẳng phụ $(SAI)$.'},
{q:R`Cho hình chóp $S.ABCD$. Gọi $M,N$ lần lượt là trọng tâm tam giác $SAB$ và $SCD$. Khi đó $MN$ song song với mặt phẳng`,o:[R`$(SAC)$`,R`$(SBD)$`,R`$(SAB)$`,R`$(ABCD)$`],a:3,lv:'VD',
 sol:R`Gọi $P,Q$ là trung điểm $AB,CD$. $\frac{SM}{SP}=\frac{SN}{SQ}=\frac23$ ⇒ $MN\parallel PQ$, mà $PQ\subset(ABCD)$ ⇒ $MN\parallel(ABCD)$.`,rev:'Trọng tâm chia trung tuyến theo tỉ số $2:1$.'},
{q:R`Cho hình hộp $ABCD.A'B'C'D'$. Mệnh đề nào sau đây <b>đúng</b>?`,o:[R`$(AB'D')\parallel(A'BD)$`,R`$(AB'D')\parallel(C'BD)$`,R`$(DA'C')\parallel(ACB)$`,R`$(AB'D')\parallel(BCD)$`],a:1,lv:'VD',
 sol:R`$AB'\parallel DC'$ và $AD'\parallel BC'$ (các cặp cạnh song song trong hai mặt phẳng, cắt nhau) ⇒ $(AB'D')\parallel(C'BD)$. Các phương án còn lại: $(AB'D')$ cắt $(A'BD)$ tại $A$-... và $(BCD)$ là mặt đáy bị cắt bởi $(AB'D')$ ($A$ chung), còn $(ACB)$ chính là mặt đáy.`,rev:'Hai mặt phẳng song song trong hình hộp.'},
{type:'tf',lv:'VD',q:R`Cho hàm số $f(x)=\begin{cases}\dfrac{2-\sqrt{x+5}}{x+1}&x>-1\\\dfrac{x^2+2x}{x^2+3x+2}&x\le-1\end{cases}$`,o:[R`$\lim_{x\to3}f(x)=\frac{1+\sqrt2}2$.`,R`$\lim_{x\to-3}f(x)=\frac32$.`,R`$\lim_{x\to-1^-}f(x)=+\infty$.`,R`$\lim_{x\to-1^+}f(x)=\frac{-1}4$.`],a:[false,true,true,true],src:'PL tr.7',
 sol:R`a) $f(3)=\frac{2-\sqrt8}{4}=\frac{1-\sqrt2}2$ ⇒ sai. b) $f(-3)=\frac{9-6}{9-9+2}=\frac32$ ✓. c) $x\le-1$: $f=\frac{x(x+2)}{(x+1)(x+2)}=\frac x{x+1}$; khi $x\to-1^-$, tử $\to-1$, mẫu $\to0^-$ ⇒ $+\infty$ ✓. d) $f=\frac{4-(x+5)}{(x+1)(2+\sqrt{x+5})}=\frac{-1}{2+\sqrt{x+5}}\to-\frac14$ ✓.`,rev:'Giới hạn một bên của hàm nhiều công thức.'}
]);
A('l6','NB','PL tr.6',[
{q:R`Cho $A=\lim_{x\to1}\dfrac{x^2+x-2}{x-1}$. Kết quả của giới hạn trên là`,o:[R`$3$`,R`$2$`,R`$1$`,R`$-2$`],a:0,
 sol:R`$\frac{(x-1)(x+2)}{x-1}=x+2\to3$.`,rev:'Phân tích nhân tử.'}
]);
A('l11','TH','PL tr.6–9',[
{q:R`Số bưu phẩm gửi đến một cơ quan mỗi ngày trong tháng 6/2022: $[20;24]:4$, $[25;29]:6$, $[30;34]:10$, $[35;39]:6$, $[40;44]:4$. Số trung bình của mẫu số liệu là`,o:[R`$30$`,R`$31$`,R`$29$`,R`$32$`],a:3,
 sol:R`Giá trị đại diện $22,27,32,37,42$; $n=30$. $\bar x=\frac{88+162+320+222+168}{30}=\frac{960}{30}=32$.`,rev:'Công thức số trung bình ghép nhóm.'},
{q:R`Bảng huyết áp tối đa: $[90;110):6$, $[110;130):27$, $[130;150):32$, $[150;170):48$, $[170;190):35$, $[190;210):22$. Mốt của mẫu số liệu (làm tròn đến hàng phần trăm) là`,o:[R`$M_o\approx177{,}35$`,R`$M_o\approx176{,}03$`,R`$M_o\approx158{,}97$`,R`$M_o\approx161{,}03$`],a:3,lv:'TH',
 sol:R`Nhóm mốt $[150;170)$ (tần số $48$). $M_o=150+\frac{48-32}{(48-32)+(48-35)}\cdot20=150+\frac{16}{29}\cdot20\approx161{,}03$.`,rev:'Công thức mốt.'},
{type:'tf',lv:'TH',q:R`Độ dài quãng đường (km) bác tài xế lái mỗi ngày: $[50;100):5$, $[100;150):10$, $[150;200):9$, $[200;250):4$, $[250;300):2$.`,o:[R`Khoảng biến thiên của mẫu số liệu là $250$ km.`,R`Khoảng tứ phân vị của mẫu số liệu gần bằng $79{,}17$.`,R`Số trung bình của mẫu số liệu là $145$.`,R`Mốt của mẫu số liệu là $\approx107{,}21$.`],a:[true,true,false,false],src:'PL tr.8',
 sol:R`$n=30$. a) $300-50=250$ ✓. b) $Q_1$: $7{,}5$ → nhóm $[100;150)$, $C=5$: $100+\frac{2{,}5}{10}\cdot50=112{,}5$; $Q_3$: $22{,}5$ → nhóm $[150;200)$, $C=15$: $150+\frac{7{,}5}9\cdot50\approx191{,}67$; $\Delta_Q\approx79{,}17$ ✓. c) $\bar x=\frac{75\cdot5+125\cdot10+175\cdot9+225\cdot4+275\cdot2}{30}=\frac{4650}{30}=155\ne145$ ✗. d) $M_o=100+\frac{10-5}{(10-5)+(10-9)}\cdot50\approx141{,}67$ ✗.`,rev:'Khoảng biến thiên, tứ phân vị, mốt.'},
{type:'short',lv:'TH',q:R`Số khách (nghìn người): $[100;300):3$, $[300;500):7$, $[500;700):15$, $[700;900):10$, $[900;1100):5$. Tính số trung vị (làm tròn đến hàng phần mười).`,a:633.3,tol:0.1,src:'PL tr.8',
 sol:R`$n=40$, $\frac n2=20$. Tích lũy $3,10,25$ ⇒ nhóm $[500;700)$, $C=10$, $n_m=15$: $M_e=500+\frac{20-10}{15}\cdot200\approx633{,}3$.`,rev:'Trung vị ghép nhóm.'}
]);
A('l4','TH','PL tr.8',[
{type:'tf',lv:'VD',q:R`Cho cấp số cộng $(u_n)$ có $\begin{cases}u_1+u_5=2\\u_2+u_6=4\end{cases}$. Các mệnh đề sau đúng hay sai?`,o:[R`Số hạng đầu $u_1=-3$ và công sai $d=2$.`,R`$97$ là số hạng thứ $100$ của cấp số cộng.`,R`Tổng của $20$ số hạng đầu là $370$.`,R`$\lim\dfrac{u_n}{u_n+2}=\frac12$.`],a:[false,false,false,false],
 sol:R`Hệ: $2u_1+4d=2$ và $2u_1+6d=4$ ⇒ $d=1$, $u_1=-1$. a) sai. b) $u_{100}=-1+99=98\ne97$ ✗. c) $S_{20}=\frac{20(-2+19)}2=170\ne370$ ✗. d) $u_n=n-2$, $\lim\frac{n-2}{n}=1\ne\frac12$ ✗.`,rev:'Giải hệ theo $u_1$ và $d$.'},
{type:'short',lv:'VD',q:R`Một doanh nghiệp đề xuất hai phương án trả lương trong 3 năm. <b>PA1:</b> năm đầu $120$ triệu, mỗi năm sau tăng $18$ triệu. <b>PA2:</b> quý đầu $24$ triệu, mỗi quý sau tăng $1{,}8$ triệu. Tổng lương PA1 hơn PA2 bao nhiêu triệu đồng?`,a:7.2,tol:0.01,src:'PL tr.8–9',
 sol:R`PA1: CSC $u_1=120,d=18$, 3 năm: $120+138+156=414$. PA2: 12 quý, $S_{12}=\frac{12[2\cdot24+11\cdot1{,}8]}2=6\cdot67{,}8=406{,}8$. Chênh lệch $414-406{,}8=7{,}2$ triệu ⇒ PA1 có lợi hơn.`,rev:'Tổng CSC.'}
]);
A('l5','VD','PL tr.8–9',[
{type:'short',lv:'VDC',q:R`Cho ba số thực $x,y,z$ với $x\ne0$. Biết $x,2y,3z$ theo thứ tự lập thành cấp số cộng; $x,y,z$ theo thứ tự lập thành cấp số nhân và có hai công bội $q_1,q_2$ thỏa điều kiện. Tính $q_1+q_2$ (làm tròn đến hàng phần trăm).`,a:1.33,tol:0.01,
 sol:R`Đặt $y=qx$, $z=q^2x$. CSC: $x+3z=4y\Rightarrow1+3q^2=4q\Rightarrow3q^2-4q+1=0\Rightarrow q=1$ hoặc $q=\frac13$. $q_1+q_2=\frac43\approx1{,}33$.`,rev:'Biểu diễn theo $q$ rồi giải phương trình.'},
{type:'short',lv:'VDC',q:R`Cho hình vuông $H_1$ cạnh $a=2$. Chia mỗi cạnh thành bốn phần bằng nhau, nối các điểm chia thích hợp được hình vuông $H_2$, lặp lại với $H_2$ được $H_3$, … Tổng diện tích các hình vuông $H_1,H_2,\dots$ là phân số tối giản $\frac ab$. Tính $a+b$.`,a:35,tol:0,src:'PL tr.9',
 sol:R`Cạnh $H_2$ là cạnh huyền của tam giác vuông có hai cạnh góc vuông $\frac a4$ và $\frac{3a}4$: $\sqrt{\frac{a^2}{16}+\frac{9a^2}{16}}=\frac{a\sqrt{10}}4$. Diện tích $H_2=\frac{10}{16}$ diện tích $H_1$ ⇒ tỉ số $\frac58$. $s_1=4$ ⇒ $S=\frac4{1-5/8}=\frac{32}3$ ⇒ $a+b=35$.`,rev:'Tổng CSN lùi vô hạn.'}
]);
A('l6','TH','PL tr.9',[
{type:'short',lv:'NB',q:R`Từ độ cao $100$ m người ta thả một quả bóng cao su; sau mỗi lần chạm đất bóng nảy lên độ cao bằng $\frac14$ độ cao trước đó. Gọi $h_n$ là độ cao ở lần nảy thứ $n$ ($h_n=100\cdot(\frac14)^n$). Tính $\lim h_n$ (m).`,a:0,tol:0,
 sol:R`$h_n=100\cdot(\frac14)^n$ với $|q|=\frac14<1$ ⇒ $\lim h_n=0$. Ý nghĩa: bóng nảy ngày càng thấp, cuối cùng gần như nằm yên trên mặt đất.`,rev:'$\\lim q^n=0$ khi $|q|<1$.'}
]);
/* ===== PHƯỚC LONG – Đề 3 (tr.10–14) ===== */
A('l4','NB','PL tr.10',[
{q:R`Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát $u_n$ sau, dãy số nào là một cấp số cộng?`,o:[R`$-2;3;8;13;18;23;28$`,R`$1;3;9;27;81$`,R`$1;2;4;8;16;32$`,R`$1;4;7;10;14;17$`],a:0,
 sol:R`Dãy A có hiệu hai số liên tiếp luôn bằng $5$ ⇒ là cấp số cộng. B, C là cấp số nhân; D có hiệu $3,3,3,4,3$ không đổi ⇒ không phải.`,rev:'Kiểm tra hiệu liên tiếp.'},
{q:R`Cho cấp số cộng $(u_n)$ có $u_1=-3$ và $d=-2$. Tổng $10$ số hạng đầu tiên của cấp số cộng là`,o:[R`$S_{10}=-511$`,R`$S_{10}=-120$`,R`$S_{10}=-352$`,R`$S_{10}=-214$`],a:1,
 sol:R`$S_{10}=\frac{10[2(-3)+9(-2)]}2=5\cdot(-24)=-120$.`,rev:'$S_n=\\frac{n[2u_1+(n-1)d]}2$.'}
]);
A('l5','NB','PL tr.10',[
{q:R`Tính tổng $S=1-\frac23+\frac49-\frac8{27}+\frac{16}{81}-\cdots+(-1)^{n-1}\frac{2^{n-1}}{3^{n-1}}+\cdots$`,o:[R`$S=\frac35$`,R`$S=-\frac35$`,R`$S=2$`,R`$S=\frac53$`],a:0,lv:'TH',
 sol:R`CSN lùi vô hạn $u_1=1$, $q=-\frac23$: $S=\frac1{1+2/3}=\frac35$.`,rev:'$S=\\frac{u_1}{1-q}$.'},
{q:R`Tìm $x$ để ba số $1+x;\ 9+x;\ 33+x$ theo thứ tự đó lập thành một cấp số nhân.`,o:[R`$x=1$`,R`$x=3$`,R`$x=7$`,R`$x=3;\ x=7$`],a:1,lv:'TH',
 sol:R`$(9+x)^2=(1+x)(33+x)\Rightarrow81+18x=33+34x\Rightarrow16x=48\Rightarrow x=3$. Ba số $4;12;36$ thỏa mãn.`,rev:'$b^2=ac$.'}
]);
A('l6','NB','PL tr.10',[
{q:R`Tìm giới hạn $\lim\dfrac{3n^2-n+1}{n^2-4n+3}$.`,o:[R`$+\infty$`,R`$3$`,R`$\frac13$`,R`$0$`],a:1,
 sol:R`Chia tử và mẫu cho $n^2$: $\frac{3-\frac1n+\frac1{n^2}}{1-\frac4n+\frac3{n^2}}\to3$.`,rev:'Chia cho lũy thừa bậc cao nhất.'}
]);
A('l7','NB','PL tr.10',[
{q:R`Tìm giới hạn $\lim_{x\to3}\dfrac{x^2-2x-3}{x^2-4x+3}$.`,o:[R`$+\infty$`,R`$2$`,R`$3$`,R`$1$`],a:1,
 sol:R`$\frac{(x-3)(x+1)}{(x-3)(x-1)}=\frac{x+1}{x-1}\to\frac42=2$.`,rev:'Phân tích nhân tử.'}
]);
A('l10','NB','PL tr.10–11',[
{q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. $I,J$ lần lượt là trung điểm $SA,SC$. Đường thẳng $IJ$ song song với đường thẳng nào?`,o:[R`$AC$`,R`$BC$`,R`$SO$`,R`$BD$`],a:0,
 sol:R`$IJ$ là đường trung bình của tam giác $SAC$ nên $IJ\parallel AC$.`,rev:'Đường trung bình.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $M$ là trung điểm của $SA$. Giao điểm của đường thẳng $SB$ và mặt phẳng $(CMD)$ là`,o:[R`Không có giao điểm`,R`Giao điểm của $SB$ và $MC$`,R`Giao điểm của $SB$ và $MD$`,R`Trung điểm của đoạn thẳng $SB$`],a:3,lv:'TH',
 sol:R`$CD\parallel AB$ nên $(CMD)\cap(SAB)$ là đường thẳng qua $M$ song song $AB$; đường này cắt $SB$ tại trung điểm của $SB$ (đường trung bình của tam giác $SAB$).`,rev:'Giao tuyến song song với hai đường song song.'},
{q:R`Cho hình chóp $S.ABCD$, đáy là hình bình hành. $O=AC\cap BD$, $M$ là trung điểm $SC$. Khẳng định nào đúng?`,o:[R`$OM\parallel(ABCD)$`,R`$OM\parallel(SBD)$`,R`$OM\parallel(SAC)$`,R`$OM\parallel(SAD)$`],a:3,lv:'TH',
 sol:R`$OM$ là đường trung bình của tam giác $SAC$ nên $OM\parallel SA$, $SA\subset(SAD)$, $OM\not\subset(SAD)$ ⇒ $OM\parallel(SAD)$. ($OM\subset(SAC)$; $OM$ cắt $(ABCD)$ tại $O$ và cắt $(SBD)$ tại $O$.)`,rev:'Tìm đường thẳng song song nằm trong mặt phẳng.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. $M,N,P$ lần lượt là trung điểm của $SA,SD,AB$. Khẳng định nào đúng?`,o:[R`$(MON)\parallel(OPM)$`,R`$(SBD)\parallel(MNP)$`,R`$(PON)\parallel(MNP)$`,R`$(MON)\parallel(SBC)$`],a:3,lv:'VD',
 sol:R`$OM\parallel SC$ và $ON\parallel SB$ (đường trung bình) nên hai đường cắt nhau $OM,ON$ của $(MON)$ song song với $(SBC)$ ⇒ $(MON)\parallel(SBC)$. Các phương án còn lại có hai mặt phẳng chung điểm ($M$, $O$ hoặc $P$...) nên không song song.`,rev:'Hai đường cắt nhau song song với mặt phẳng kia.'}
]);
A('l11','TH','PL tr.11',[
{q:R`Thời gian chạy bộ trong một ngày của học sinh khối 11: $[0;20):5$, $[20;40):9$, $[40;60):12$, $[60;80):10$, $[80;100):6$. Thời gian chạy bộ trung bình gần nhất với kết quả nào?`,o:[R`$52$ phút`,R`$50$ phút`,R`$53{,}2$ phút`,R`$51{,}4$ phút`],a:3,
 sol:R`$n=42$. $\bar x=\frac{10\cdot5+30\cdot9+50\cdot12+70\cdot10+90\cdot6}{42}=\frac{2160}{42}\approx51{,}4$.`,rev:'Số trung bình ghép nhóm.'},
{q:R`Điểm giữa kỳ 1 của $50$ học sinh lớp 11A: $[0;2):5$, $[2;4):7$, $[4;6):13$, $[6;8):18$, $[8;10]:7$. Tìm mốt (làm tròn đến hàng phần trăm).`,o:[R`$6$`,R`$6{,}25$`,R`$6{,}56$`,R`$6{,}63$`],a:3,
 sol:R`Nhóm mốt $[6;8)$ (tần số $18$): $M_o=6+\frac{18-13}{(18-13)+(18-7)}\cdot2=6+\frac5{16}\cdot2=6{,}625\approx6{,}63$.`,rev:'Công thức mốt.'}
]);
A('l7','VD','PL tr.12',[
{type:'tf',lv:'VD',q:R`Cho $f(x)=\begin{cases}\dfrac{x^2-5x-6}{2x^2-x-3}&x\le0\\[2mm]\dfrac{\sqrt{3x+1}-2}{x-1}&x>0\end{cases}$. Các mệnh đề sau đúng hay sai?`,o:[R`$\lim_{x\to-2}f(x)=3$.`,R`$\lim_{x\to0}f(x)=2$.`,R`$\lim_{x\to-1}f(x)=\frac75$.`,R`$\lim_{x\to1}f(x)=\frac34$.`],a:[false,false,true,true],
 sol:R`Với $x\le0$: $f=\frac{(x-6)(x+1)}{(2x-3)(x+1)}=\frac{x-6}{2x-3}$. a) $x\to-2$: $\frac{-8}{-7}=\frac87\ne3$ ✗. b) $f(0^-)=\frac{-6}{-3}=2$ nhưng $f(0^+)=\frac{1-2}{0-1}=1$; hai giới hạn một bên khác nhau nên không tồn tại $\lim_{x\to0}f(x)$ ✗. c) $\frac{-7}{-5}=\frac75$ ✓. d) $\sqrt{3x+1}-2=\frac{3(x-1)}{\sqrt{3x+1}+2}$ ⇒ $\to\frac34$ ✓.`,rev:'Hàm nhiều công thức: xét giới hạn một bên.'}
]);
A('l11','TH','PL tr.12',[
{type:'tf',lv:'TH',q:R`Điểm trung bình môn Toán lớp 11A1: $[6{,}5;7):1$, $[7;7{,}5):5$, $[7{,}5;8):7$, $[8;8{,}5):9$, $[8{,}5;9):11$, $[9;9{,}5):5$, $[9{,}5;10):2$ (cột cuối bản gốc bị cắt mép, suy ra theo thang điểm).`,o:[R`Số trung bình là $8{,}2$ (làm tròn đến hàng phần mười).`,R`Mốt là $\frac{69}8$.`,R`Tứ phân vị thứ ba là $\frac{195}{20}$.`,R`Trung vị là $\frac{74}9$.`],a:[false,true,false,false],src:'PL tr.12',
 sol:R`$n=40$. a) $\bar x=\frac{333{,}5}{40}\approx8{,}34\to8{,}3\ne8{,}2$ ✗. b) $M_o=8{,}5+\frac{11-9}{(11-9)+(11-5)}\cdot0{,}5=8{,}625=\frac{69}8$ ✓. c) $Q_3$: $30$, nhóm $[8{,}5;9)$: $8{,}5+\frac{30-22}{11}\cdot0{,}5\approx8{,}86\ne9{,}75$ ✗. d) $M_e$: $20$, nhóm $[8;8{,}5)$: $8+\frac{20-13}{9}\cdot0{,}5\approx8{,}39\ne\frac{74}9\approx8{,}22$ ✗.`,rev:'Tìm nhóm chứa phần tử thứ $n/2$, $3n/4$.'}
]);
A('l10','VD','PL tr.12',[
{type:'tf',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang, $AD\parallel BC$, $AD=2BC$, $AC\cap BD=O$. $M,N,P,Q$ lần lượt là trung điểm của $SA,SD,AB,AD$; $G$ là trọng tâm tam giác $SCD$.`,o:[R`$BM\parallel CN$.`,R`$OG\parallel(SBD)$.`,R`$(MPQ)\parallel(SBD)$.`,R`Gọi $E=CN\cap(SBQ)$. Khi đó $E\in SB$.`],a:[true,false,true,false],
 sol:R`a) $MN\parallel AD$, $MN=\frac12AD=BC$ ⇒ $BCNM$ là hình bình hành ⇒ $BM\parallel CN$ ✓. b) $O\in BD\subset(SBD)$ nên $OG$ không thể song song với $(SBD)$ (chỉ cắt hoặc nằm trong), mà $G\notin(SBD)$ ⇒ ✗. c) $PQ\parallel BD$, $MP\parallel SB$ ⇒ $(MPQ)\parallel(SBD)$ ✓. d) Nếu $E\in SB$ thì $CN$ và $SB$ cắt nhau, cùng với $CN\parallel BM$ suy ra $C\in(SAB)$ — vô lý ⇒ ✗.`,rev:'Tứ giác hình bình hành và mặt phẳng song song.'}
]);
A('l11','TH','PL tr.13',[
{type:'short',lv:'TH',q:R`Khảo sát $300$ khách hàng về mức giá nhà (triệu đồng/$m^2$): $[10;14):55$, $[14;18):78$, $[18;22):110$, $[22;26):45$, $[26;30):12$. Tìm trung vị (làm tròn đến hàng phần mười).`,a:18.6,tol:0.05,
 sol:R`$\frac n2=150$. Tích lũy $55,133,243$ ⇒ nhóm $[18;22)$: $18+\frac{150-133}{110}\cdot4\approx18{,}6$.`,rev:'Trung vị ghép nhóm.'}
]);
A('l5','VD','PL tr.13–14',[
{type:'short',lv:'VD',q:R`Cho cấp số nhân $(u_n)$ thỏa $\begin{cases}u_2-u_3+u_5=7\\u_3-u_4+u_6=21\end{cases}$. Tính $u_1$ (làm tròn đến hàng phần trăm).`,a:0.09,tol:0.005,src:'PL tr.13',
 sol:R`Phương trình sau $=q\times$ phương trình đầu ⇒ $q=3$. Thay vào: $u_2-u_3+u_5=u_1q(1-q+q^3)=u_1\cdot3\cdot(1-3+27)=75u_1=7\Rightarrow u_1=\frac7{75}\approx0{,}09$.`,rev:'Đặt $u_1q$ làm nhân tử chung.'},
{type:'short',lv:'VD',q:R`Một người xếp những khúc gỗ như nhau thành $10$ hàng; mỗi hàng nằm liền phía trên ít hơn hàng dưới $1$ khúc, hàng trên cùng có $1$ khúc. Hỏi có tổng cộng bao nhiêu khúc gỗ?`,a:55,tol:0,
 sol:R`CSC $u_1=1$, $d=1$, $n=10$: $S_{10}=\frac{10(1+10)}2=55$.`,rev:'Tổng CSC.'},
{type:'short',lv:'VD',q:R`Người nhảy bungee từ cây cầu, dây dài $100$ m. Sau mỗi lần rơi xuống, người nhảy được kéo lên một quãng bằng $75\%$ so với lần rơi trước và lại rơi xuống đúng quãng đó. Tính tổng quãng đường đi được sau $10$ lần kéo lên và rơi xuống (làm tròn đến mét).`,a:666,tol:0.5,src:'PL tr.13',
 sol:R`Quãng đi lên: $75,\ 75\cdot0{,}75,\dots$ (CSN $u_1=75,q=0{,}75$, $10$ số hạng), tổng $75\cdot\frac{1-0{,}75^{10}}{0{,}25}\approx283{,}1$. Tổng quãng = lần rơi đầu $100$ + $2\times283{,}1\approx666$ m.`,rev:'Mỗi đoạn kéo lên đều tương ứng một đoạn rơi xuống.'}
]);
A('l5','VD','PL tr.14',[
{type:'short',lv:'VD',q:R`Từ hình vuông cạnh $a$, chia mỗi cạnh thành ba phần bằng nhau và nối các điểm chia thích hợp để có hình vuông mới; tiếp tục vô hạn. $S_n$ là diện tích hình vuông tạo ở bước $n$. Tính $S=S_1+S_2+\cdots$ khi $a=3$.`,a:11.25,tol:0.01,src:'PL tr.13–14',
 sol:R`Cạnh hình vuông mới: $\sqrt{(\frac a3)^2+(\frac{2a}3)^2}=\frac{a\sqrt5}3$, diện tích gấp $\frac59$ lần. $S_1=\frac59a^2$, $q=\frac59$ ⇒ $S=\frac{5a^2/9}{4/9}=\frac{5a^2}4$. Với $a=3$: $S=\frac{45}4=11{,}25$.`,rev:'CSN lùi vô hạn.'}
]);
/* ===== PHƯỚC LONG – Đề 4 (tr.14–17) ===== */
A('l5','NB','PL tr.14',[
{q:R`Dãy số nào sau đây <b>không</b> phải là cấp số nhân?`,o:[R`$1;-2;4;-8;16$`,R`$1;2;4;8;16$`,R`$1;-3;9;-27;54$`,R`$1;-1;1;-1;1$`],a:2,
 sol:R`Ở dãy C, tỉ số $-3,-3,-3$ rồi $\frac{54}{-27}=-2$ ⇒ không đổi sai ⇒ không phải CSN (số hạng cuối đúng phải là $81$).`,rev:'Kiểm tra tỉ số liên tiếp.'},
{q:R`Tính tổng $S=\sqrt2\left(1+\frac12+\frac14+\frac18+\cdots+\frac1{2^n}+\cdots\right)$.`,o:[R`$\sqrt2+1$`,R`$2$`,R`$2\sqrt2$`,R`$\frac12$`],a:2,
 sol:R`Tổng trong ngoặc: $\frac1{1-1/2}=2$ ⇒ $S=2\sqrt2$.`,rev:'CSN lùi vô hạn.'},
{q:R`Tìm $a$ để ba số $1+2a;\ 2a^2-1;\ -2a$ theo thứ tự lập thành một cấp số cộng.`,o:[R`$a\in\varnothing$`,R`$a=\pm\frac{\sqrt3}4$`,R`$a=\pm3$`,R`$a=\pm\frac{\sqrt3}2$`],a:3,lv:'TH',
 sol:R`$2(2a^2-1)=(1+2a)+(-2a)=1\Rightarrow2a^2-1=\frac12\Rightarrow a^2=\frac34\Rightarrow a=\pm\frac{\sqrt3}2$.`,rev:'Tính chất CSC $2b=a+c$.'},
{q:R`Cho cấp số nhân $(u_n)$ có $u_1=-3$ và $q=-2$. Tổng $10$ số hạng đầu là`,o:[R`$S_{10}=-511$`,R`$S_{10}=1023$`,R`$S_{10}=1025$`,R`$S_{10}=-1025$`],a:1,
 sol:R`$S_{10}=-3\cdot\frac{1-(-2)^{10}}{1-(-2)}=-3\cdot\frac{1-1024}3=1023$.`,rev:'$S_n=u_1\\frac{1-q^n}{1-q}$.'}
]);
A('l6','NB','PL tr.14',[
{q:R`Tính giới hạn $L=\lim\dfrac{n^2-3n^3}{2n^3+5n-2}$.`,o:[R`$-\frac32$`,R`$\frac15$`,R`$\frac12$`,R`$0$`],a:0,
 sol:R`Chia tử và mẫu cho $n^3$: $\frac{\frac1n-3}{2+\frac5{n^2}-\frac2{n^3}}\to-\frac32$.`,rev:'Chia cho $n^3$.'}
]);
A('l7','TH','PL tr.14',[
{q:R`Tìm giới hạn $\lim_{x\to2}\dfrac{x^4-5x^2+4}{x^3-8}$.`,o:[R`$\frac12$`,R`$\frac34$`,R`$-\frac16$`,R`$1$`],a:3,lv:'TH',
 sol:R`Tử $=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2)$; mẫu $=(x-2)(x^2+2x+4)$. Giới hạn $=\frac{(x-1)(x+1)(x+2)}{x^2+2x+4}\to\frac{1\cdot3\cdot4}{12}=1$.`,rev:'Phân tích nhân tử, khử $x-2$.'}
]);
A('l10','NB','PL tr.14–15',[
{q:R`Cho tứ diện $ABCD$. $I,J$ lần lượt là trọng tâm các tam giác $ABD$ và $ABC$. Đường thẳng $IJ$ song song với đường nào?`,o:[R`$AB$`,R`$CD$`,R`$BC$`,R`$AD$`],a:1,lv:'TH',
 sol:R`Gọi $M$ là trung điểm $AB$: $\frac{MI}{MD}=\frac{MJ}{MC}=\frac13$ ⇒ $IJ\parallel CD$.`,rev:'Định lý Thalès đảo.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $G$ là trọng tâm tam giác $SAB$. Giao điểm của $SB$ với $(GCD)$ là`,o:[R`giao điểm của $SB$ và $GD$`,R`giao điểm của $SB$ và $GC$`,R`giao điểm của $SB$ và $CD$`,R`giao điểm của $SB$ và $Gx$ với $Gx\parallel AB$`],a:3,lv:'TH',
 sol:R`$CD\parallel AB$ nên $(GCD)\cap(SAB)$ là đường qua $G$ song song $AB$. Giao điểm cần tìm là giao của $SB$ với đường thẳng $Gx\parallel AB$.`,rev:'Giao tuyến song song hai đường song song.'},
{q:R`Cho hình chóp tứ giác $S.ABCD$. $M,N$ lần lượt là trung điểm của $SA$ và $SC$. Khẳng định nào đúng?`,o:[R`$MN\parallel(SAC)$`,R`$MN\parallel(SBD)$`,R`$MN\parallel(ABCD)$`,R`$MN\parallel(SBC)$`],a:2,
 sol:R`$MN\parallel AC\subset(ABCD)$ nên $MN\parallel(ABCD)$ ($MN\subset(SAC)$ nên A sai).`,rev:'Đường trung bình.'},
{q:R`Cho hình hộp $ABCD.A'B'C'D'$. Mệnh đề nào sau đây <b>sai</b>?`,o:[R`$(ABB'A')\parallel(CDD'C')$`,R`$(BDA')\parallel(D'B'C)$`,R`$(BA'D')\parallel(ADC)$`,R`$(ACD')\parallel(A'C'B)$`],a:2,lv:'TH',
 sol:R`$(BA'D')$ và $(ADC)=(ABCD)$ có điểm chung $B$ nên không song song ⇒ C sai. Các phương án A, B ($BD\parallel B'D'$, $BA'\parallel CD'$), D ($AC\parallel A'C'$, $CD'\parallel BA'$) đều đúng.`,rev:'Hai mặt phẳng có điểm chung không song song.'}
]);
A('l11','TH','PL tr.15',[
{q:R`Thời gian xem tivi (giờ) tuần trước của một số học sinh: $[0;5):8$, $[5;10):16$, $[10;15):4$, $[15;20):2$, $[20;25):2$. Thời gian trung bình là`,o:[R`$5{,}5$`,R`$6{,}5$`,R`$9$`,R`$8{,}43$`],a:3,
 sol:R`$n=32$. $\bar x=\frac{2{,}5\cdot8+7{,}5\cdot16+12{,}5\cdot4+17{,}5\cdot2+22{,}5\cdot2}{32}=\frac{270}{32}=8{,}4375$ — gần nhất với phương án D ($8{,}43$ theo đề gốc).`,rev:'Số trung bình ghép nhóm.'},
{q:R`Chiều cao của $50$ học sinh lớp 11A: $[145;150):7$, $[150;155):14$, $[155;160):10$, $[160;165):10$, $[165;170):9$. Mốt của mẫu số liệu ghép nhóm là`,o:[R`$14$`,R`$150$`,R`$153{,}18$`,R`$155$`],a:2,
 sol:R`Nhóm mốt $[150;155)$: $M_o=150+\frac{14-7}{(14-7)+(14-10)}\cdot5=150+\frac7{11}\cdot5\approx153{,}18$.`,rev:'Công thức mốt.'}
]);
A('l7','VD','PL tr.15',[
{type:'tf',lv:'VD',q:R`Cho $f(x)=\dfrac{x^2-1}{x^2+x-2}$ và $g(x)=\begin{cases}\dfrac{x+\sqrt{x+2}}{x+1}&x>-1\\2x-1&x\le-1\end{cases}$.`,o:[R`$\lim_{x\to3}\dfrac{x-3}{2-x}=0$.`,R`$\lim_{x\to-1}g(x)=-3$.`,R`$\lim_{x\to0}\dfrac{\sqrt{x+4}-2}{x}=\frac14$.`,R`$\lim_{x\to1}f(x)=\frac23$.`],a:[true,false,true,true],
 sol:R`a) tử $\to0$, mẫu $\to-1$ ⇒ $0$ ✓. b) $g(-1^-)=-3$ nhưng với $x>-1$ đặt $t=\sqrt{x+2}$: $\frac{t^2+t-2}{t^2-1}=\frac{t+2}{t+1}\to\frac32$ ⇒ hai giới hạn một bên khác nhau, không tồn tại ✗. c) $\frac{x}{x(\sqrt{x+4}+2)}\to\frac14$ ✓. d) $\frac{(x-1)(x+1)}{(x-1)(x+2)}=\frac{x+1}{x+2}\to\frac23$ ✓.`,rev:'Giới hạn một bên và nhân liên hợp.'}
]);
A('l11','TH','PL tr.15',[
{type:'tf',lv:'TH',q:R`Chiều cao (cm) của $100$ học sinh khối 11: $[150;152):5$, $[152;154):18$, $[154;156):40$, $[156;158):26$, $[158;160):8$, $[160;162):3$.`,o:[R`Chiều cao trung bình là $155$.`,R`Mốt là $155{,}2$.`,R`Tứ phân vị thứ ba là $156{,}9$.`,R`Trung vị là $155{,}35$.`],a:[false,true,true,true],
 sol:R`a) $\bar x=\frac{15546}{100}=155{,}46\ne155$ ✗. b) $M_o=154+\frac{40-18}{22+14}\cdot2\approx155{,}2$ ✓. c) $Q_3$: vị trí $75$, nhóm $[156;158)$: $156+\frac{75-63}{26}\cdot2\approx156{,}9$ ✓. d) $M_e$: $50$, nhóm $[154;156)$: $154+\frac{50-23}{40}\cdot2=155{,}35$ ✓.`,rev:'Tính từng đặc trưng.'}
]);
A('l5','VD','PL tr.15–16',[
{type:'tf',lv:'VD',q:R`Cho cấp số nhân $(u_n)$ biết $u_1+u_5=51$ và $u_2+u_6=102$.`,o:[R`Công bội $q=3$.`,R`Số $12288$ là số hạng thứ $12$.`,R`Tổng $8$ số hạng đầu là $765$.`,R`$u_n=3\cdot2^{n-1}$.`],a:[false,false,true,true],src:'PL tr.15–16 (ý d gốc có số liệu khó đọc nên được thay bằng ý khác do DH CENTER biên tập)',
 sol:R`$q=\frac{u_2+u_6}{u_1+u_5}=2$, $u_1(1+16)=51\Rightarrow u_1=3$. a) ✗. b) $3\cdot2^{n-1}=12288\Rightarrow2^{n-1}=4096\Rightarrow n=13$ ✗. c) $S_8=3\cdot\frac{2^8-1}{1}=765$ ✓. d) ✓.`,rev:'Chia hai phương trình để tìm $q$.'}
]);
A('l10','VD','PL tr.16',[
{type:'tf',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật tâm $O$. $G$ là trọng tâm tam giác $SAD$, $E\in DC$ sao cho $DC=3DE$, $I$ là trung điểm $AD$, $K=BD\cap IE$.`,o:[R`$IE\parallel AC$.`,R`$GE\parallel(SBC)$.`,R`$(GOE)\parallel(SBC)$.`,R`$GE\cap(SBD)=H$ với $H=GE\cap SK$.`],a:[false,true,false,true],
 sol:R`Dùng hệ tọa độ kiểm chứng ($A(0,0,0)$, $B(3,0,0)$, $C(3,1,0)$, $D(0,1,0)$, $S(0,0,2)$, vì các quan hệ song song là bất biến afin): $E(1,1,0)$, $I(0,\frac12,0)$. a) $\overrightarrow{IE}=(1,\frac12,0)$ không cùng phương $\overrightarrow{AC}=(3,1,0)$ ✗. b) $G(0,\frac13,\frac23)$, $\overrightarrow{GE}=(1,\frac23,-\frac23)$; pháp tuyến $(SBC)$ là $(2,0,3)$, tích vô hướng $=0$ và $G\notin(SBC)$ ⇒ ✓. c) $\overrightarrow{OE}=(-\frac12,\frac12,0)$ không vuông góc pháp tuyến ⇒ ✗. d) $G,E,S,K,I$ cùng nằm trong $(SIE)$; $(SIE)\cap(SBD)=SK$ nên giao điểm của $GE$ với $(SBD)$ chính là $GE\cap SK$ ✓.`,rev:'Có thể dùng tọa độ để kiểm tra các quan hệ song song.'}
]);
A('l11','TH','PL tr.16',[
{type:'short',lv:'TH',q:R`Số giờ mượn sách thư viện của học sinh khối 11: $[0;4):54$, $[4;8):78$, $[8;12):120$, $[12;16):45$, $[16;20):12$. Tính số trung vị của mẫu số liệu.`,a:8.75,tol:0.01,
 sol:R`$n=309$, $\frac n2=154{,}5$. Tích lũy $54,132,252$ ⇒ nhóm $[8;12)$: $8+\frac{154{,}5-132}{120}\cdot4=8{,}75$.`,rev:'Trung vị ghép nhóm.'}
]);
A('l5','VD','PL tr.16',[
{type:'short',lv:'TH',q:R`Cho cấp số nhân có $20$ số hạng, số hạng đầu là $2$ và số hạng thứ $20$ là $-2^{20}$. Tìm công bội.`,a:-2,tol:0,
 sol:R`$u_{20}=u_1q^{19}\Rightarrow q^{19}=-2^{19}\Rightarrow q=-2$.`,rev:'$u_n=u_1q^{n-1}$.'},
{type:'short',lv:'VD',q:R`Dân số một thành phố năm $2022$ khoảng $2{,}1$ triệu người, tốc độ tăng trung bình mỗi năm $0{,}75\%$. Dự đoán dân số năm $2032$ (triệu người, làm tròn đến hàng phần trăm).`,a:2.26,tol:0.005,
 sol:R`CSN: $u_{n}=2{,}1\cdot(1{,}0075)^{n}$, sau $10$ năm: $2{,}1\cdot1{,}0075^{10}\approx2{,}26$ triệu người.`,rev:'Lãi kép / tăng trưởng theo tỉ lệ cố định.'}
]);
A('l4','TH','PL tr.16',[
{type:'short',lv:'TH',q:R`Giá một chiếc ô tô lúc mới mua là $680$ triệu đồng. Sau mỗi năm sử dụng, giá giảm $55$ triệu đồng. Sau $5$ năm sử dụng giá chiếc xe là bao nhiêu triệu đồng?`,a:405,tol:0,
 sol:R`CSC công sai $-55$: $680-5\cdot55=405$.`,rev:'$u_n=u_1+nd$.'}
]);
A('l1','TH','PL tr.16',[
{type:'short',lv:'TH',q:R`Độ sâu $h(m)$ của nước ở một cảng biển lúc $t$ (giờ) được tính xấp xỉ bởi $h(t)=0{,}8\cos(0{,}5t)+4$. Tính độ sâu lúc $t=2$ (mét, làm tròn đến hàng phần trăm; góc tính bằng radian).`,a:4.43,tol:0.005,
 sol:R`$h(2)=0{,}8\cos1+4\approx0{,}8\cdot0{,}5403+4\approx4{,}43$ m.`,rev:'Bấm máy ở chế độ radian.'}
]);
A('l5','VD','PL tr.16',[
{type:'short',lv:'VD',q:R`Từ hình vuông cạnh $1$, người ta nối các trung điểm của các cạnh để tạo hình vuông mới, rồi lặp lại vô hạn. Tính tổng diện tích của tất cả các hình vuông được tạo thành (không kể hình vuông ban đầu).`,a:1,tol:0,
 sol:R`Diện tích các hình vuông mới: $\frac12,\frac14,\frac18,\dots$ là CSN lùi vô hạn $u_1=\frac12$, $q=\frac12$ ⇒ $S=\frac{1/2}{1/2}=1$.`,rev:'Diện tích giảm một nửa mỗi bước.'}
]);
/* ===== PHƯỚC LONG – Đề 5 (tr.17–20) ===== */
A('l4','NB','PL tr.17',[
{q:R`Trong các dãy số sau, dãy số nào là một cấp số cộng?`,o:[R`$1;-2;-4;-6;-8$`,R`$1;-3;-6;-9;-12$`,R`$1;-3;-7;-11;-15$`,R`$1;-3;-5;-7;-9$`],a:2,
 sol:R`Dãy C có hiệu hai số liên tiếp luôn bằng $-4$. Các dãy khác có hiệu không đổi sai.`,rev:'Hiệu liên tiếp.'}
]);
A('l10','NB','PL tr.17–18',[
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $M,N,P,Q$ lần lượt là trung điểm của $SA,SB,SC,SD$. Đường thẳng nào <b>không</b> song song với $NP$?`,o:[R`$BD$`,R`$MQ$`,R`$BC$`,R`$AD$`],a:0,
 sol:R`$NP\parallel BC$ (đường trung bình); $MQ\parallel AD$ và $AD\parallel BC$ nên $MQ\parallel NP$; $AD\parallel BC\parallel NP$. $BD$ cắt $BC$ tại $B$ nên $BD$ không song song $NP$.`,rev:'Đường trung bình và tính bắc cầu.'},
{q:R`Cho hình chóp $S.ABCD$. $O=AC\cap BD$, $M\in SC$ ($M\ne S,C$). $K=AM\cap SO$. Giao điểm của $SD$ và $(ABM)$ là`,o:[R`giao điểm của $SD$ và $AB$`,R`giao điểm của $SD$ và $AM$`,R`giao điểm của $SD$ và $BK$`,R`giao điểm của $SD$ và $BM$`],a:2,lv:'TH',
 sol:R`$K\in SO\subset(SBD)$ và $K\in AM\subset(ABM)$; $B$ chung ⇒ $(ABM)\cap(SBD)=BK$. Vậy $SD\cap(ABM)=SD\cap BK$.`,rev:'Tìm giao tuyến với mặt phẳng chứa $SD$.'},
{q:R`Cho tứ diện $ABCD$. $E,F$ lần lượt là trung điểm của $AB$ và $AC$. Khi đó`,o:[R`$EF\parallel(BCD)$`,R`$EF$ cắt $(BCD)$`,R`$EF\parallel(ABD)$`,R`$EF\parallel(ABC)$`],a:0,
 sol:R`$EF\parallel BC\subset(BCD)$ và $EF\not\subset(BCD)$ ⇒ $EF\parallel(BCD)$.`,rev:'Đường trung bình.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. $M,N$ lần lượt là trung điểm của $SA,SD$. Mặt phẳng $(OMN)$ song song với mặt phẳng nào?`,o:[R`$(SBC)$`,R`$(SCD)$`,R`$(ABCD)$`,R`$(SAB)$`],a:0,lv:'TH',
 sol:R`$OM\parallel SC$, $ON\parallel SB$ ($O$ là trung điểm $AC$, $BD$) ⇒ $(OMN)\parallel(SBC)$.`,rev:'Hai đường cắt nhau song song.'}
]);
A('l6','NB','PL tr.17',[
{q:R`Dãy số nào sau đây có giới hạn bằng $0$?`,o:[R`$u_n=\frac{n^2-2}{5n+3n^2}$`,R`$u_n=\frac{n^2-2n}{5n+3n^2}$`,R`$u_n=\frac{1-2n}{5n+3n^2}$`,R`$u_n=\frac{1-2n^2}{5n+3n^2}$`],a:2,
 sol:R`Chỉ dãy C có bậc tử ($1$) nhỏ hơn bậc mẫu ($2$) ⇒ giới hạn $0$. Các dãy còn lại có giới hạn $\frac13,\frac13,-\frac23$.`,rev:'So sánh bậc tử và mẫu.'}
]);
A('l5','NB','PL tr.17',[
{q:R`Cho cấp số nhân lùi vô hạn $(u_n)$ với $u_n=\dfrac2{3^n}$. Tổng vô hạn của cấp số nhân này bằng`,o:[R`$1$`,R`$6$`,R`$3$`,R`$2$`],a:0,lv:'TH',
 sol:R`$u_1=\frac23$, $q=\frac13$ ⇒ $S=\frac{2/3}{1-1/3}=1$.`,rev:'$S=\\frac{u_1}{1-q}$.'},
{q:R`Tập hợp các giá trị $x$ thỏa mãn $x,\ 2x,\ x+3$ theo thứ tự lập thành một cấp số nhân là`,o:[R`$\{0;1\}$`,R`$\varnothing$`,R`$\{1\}$`,R`$\{0\}$`],a:2,lv:'TH',
 sol:R`$(2x)^2=x(x+3)\Rightarrow3x^2-3x=0\Rightarrow x=0$ hoặc $x=1$. $x=0$ cho $0,0,3$ không là cấp số nhân (số hạng đầu bằng $0$ nên không tồn tại công bội); $x=1$ cho $1,2,4$ ✓.`,rev:'Loại nghiệm làm các số hạng bằng $0$.'},
{q:R`Cho $(u_n)$ là cấp số nhân có $u_1=16$, $q=-\frac34$. Giá trị $S_5$ bằng`,o:[R`$2$`,R`$\frac{181}{16}$`,R`$\frac{35}{16}$`,R`$121$`],a:1,lv:'TH',
 sol:R`$S_5=16\cdot\frac{1-(-3/4)^5}{1+3/4}=16\cdot\frac{1+243/1024}{7/4}=\frac{181}{16}$.`,rev:'$S_n=u_1\\frac{1-q^n}{1-q}$.'}
]);
A('l7','NB','PL tr.17',[
{q:R`Tính $\lim_{x\to3}\dfrac{x^2-9}{x-3}$.`,o:[R`$3$`,R`$6$`,R`$+\infty$`,R`$-3$`],a:1,
 sol:R`$\frac{(x-3)(x+3)}{x-3}=x+3\to6$.`,rev:'Phân tích nhân tử.'}
]);
A('l11','TH','PL tr.18',[
{q:R`Doanh thu bán hàng (triệu đồng) trong $20$ ngày: $[5;7):2$, $[7;9):7$, $[9;11):7$, $[11;13):3$, $[13;15):1$. Số trung bình thuộc khoảng nào?`,o:[R`$[7;9)$`,R`$[9;11)$`,R`$[11;13)$`,R`$[13;15)$`],a:1,
 sol:R`$\bar x=\frac{6\cdot2+8\cdot7+10\cdot7+12\cdot3+14\cdot1}{20}=\frac{188}{20}=9{,}4\in[9;11)$.`,rev:'Số trung bình ghép nhóm.'},
{q:R`Thời gian tập thể dục của học sinh khối 11: $[0;20):5$, $[20;40):9$, $[40;60):12$, $[60;80):10$, $[80;100):6$. Mốt của mẫu số liệu là`,o:[R`$42$`,R`$52$`,R`$53$`,R`$54$`],a:1,
 sol:R`Nhóm mốt $[40;60)$: $M_o=40+\frac{12-9}{(12-9)+(12-10)}\cdot20=40+\frac35\cdot20=52$.`,rev:'Công thức mốt.'}
]);
A('l7','VD','PL tr.19',[
{type:'tf',lv:'VD',q:R`Cho $f(x)=\begin{cases}\dfrac{\sqrt{1+2x}-1}{x}&x>0\\3x+m+1&x\le0\end{cases}$ ($m$ là tham số) và $g(x)=\dfrac{x^2-9}{x+3}$.`,o:[R`$\lim_{x\to1}f(x)=\sqrt3-1$.`,R`$\lim_{x\to0^+}f(x)=1$.`,R`Với $m=1$ thì $\lim_{x\to0}f(x)=1$.`,R`$\lim_{x\to-3}g(x)=1$.`],a:[true,true,false,false],
 sol:R`a) $f(1)=\sqrt3-1$ ✓. b) $\frac{2x}{x(\sqrt{1+2x}+1)}\to1$ ✓. c) $m=1$: $f(0^-)=3\cdot0+1+1=2\ne f(0^+)=1$ ⇒ không có giới hạn ✗. d) $g=x-3\to-6$ ✗.`,rev:'Giới hạn một bên.'}
]);
A('l11','TH','PL tr.19',[
{type:'tf',lv:'TH',q:R`Khi đo mắt cho học sinh khối 11: $[0{,}25;0{,}75):25$, $[0{,}75;1{,}25):32$, $[1{,}25;1{,}75):14$, $[1{,}75;2{,}25):12$, $[2{,}25;2{,}75):4$.`,o:[R`Giá trị trung bình là $1{,}16$ (làm tròn đến hàng phần trăm).`,R`Mốt là $0{,}89$.`,R`Tứ phân vị thứ nhất là $0{,}69$.`,R`Trung vị là $1{,}04$.`],a:[false,true,true,true],
 sol:R`$n=87$. a) $\bar x=\frac{99{,}5}{87}\approx1{,}14\ne1{,}16$ ✗. b) $M_o=0{,}75+\frac{32-25}{7+18}\cdot0{,}5=0{,}89$ ✓. c) $Q_1$: $21{,}75$, nhóm đầu: $0{,}25+\frac{21{,}75}{25}\cdot0{,}5=0{,}685\approx0{,}69$ ✓. d) $M_e$: $43{,}5$, nhóm $[0{,}75;1{,}25)$: $0{,}75+\frac{43{,}5-25}{32}\cdot0{,}5\approx1{,}04$ ✓.`,rev:'Xác định nhóm chứa phần tử cần tìm.'}
]);
A('l4','VD','PL tr.19',[
{type:'tf',lv:'TH',q:R`Cho cấp số cộng $(u_n)$ có số hạng tổng quát $u_n=3n-2$.`,o:[R`Số hạng đầu $u_1=1$.`,R`Số $313$ là số hạng thứ $100$.`,R`Tổng $20$ số hạng đầu là $S_{20}=590$.`,R`$\lim\dfrac{2u_n-1}{1-2n}=-3$.`],a:[true,false,true,true],
 sol:R`a) $u_1=1$ ✓. b) $3n-2=313\Rightarrow n=105$ ✗ ($u_{100}=298$). c) $S_{20}=\frac{20(1+58)}2=590$ ✓. d) $\frac{6n-5}{1-2n}\to-3$ ✓.`,rev:'$d=3$, $u_1=1$.'}
]);
A('l10','VD','PL tr.19',[
{type:'tf',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $H,I,K$ lần lượt là trung điểm của $SA,SB,SC$.`,o:[R`$HK\parallel AC$.`,R`$HI\parallel(ABCD)$.`,R`$(HIK)\parallel(ABCD)$.`,R`Gọi $M$ là giao điểm của $AI$ và $(SCD)$. Khi đó $AI$ cắt $SC$ tại $M$.`],a:[true,true,true,false],
 sol:R`a) $HK$ là đường trung bình tam giác $SAC$ ✓. b) $HI\parallel AB$ ✓. c) $HI\parallel AB$, $IK\parallel BC$ ⇒ ✓. d) $(SAB)\cap(SCD)$ là đường qua $S$ song song $AB$; $M=AI\cap$ đường đó, $M\ne S$ không nằm trên $SC$ ⇒ ✗.`,rev:'Giao tuyến của hai mặt phẳng chứa hai đường song song.'}
]);
A('l11','TH','PL tr.19',[
{type:'short',lv:'TH',q:R`Thời gian đi từ nhà đến trường của $56$ học sinh: $[9{,}5;12{,}5):3$, $[12{,}5;15{,}5):12$, $[15{,}5;18{,}5):15$, $[18{,}5;21{,}5):24$, $[21{,}5;24{,}5):2$. Tính trung vị (làm tròn đến hàng phần mười).`,a:18.1,tol:0.05,
 sol:R`$\frac n2=28$. Tích lũy $3,15,30$ ⇒ nhóm $[15{,}5;18{,}5)$: $15{,}5+\frac{28-15}{15}\cdot3=18{,}1$.`,rev:'Trung vị ghép nhóm.'}
]);
A('l5','VD','PL tr.20',[
{type:'short',lv:'VD',q:R`Cho cấp số nhân $(u_n)$ thỏa $\begin{cases}u_1+u_2+u_3=13\\u_4-u_1=26\end{cases}$. Tìm công bội $q$.`,a:3,tol:0,
 sol:R`$u_4-u_1=u_1(q^3-1)=u_1(q-1)(1+q+q^2)=26$ và $u_1(1+q+q^2)=13$ ⇒ $q-1=2\Rightarrow q=3$, $u_1=1$.`,rev:'Chia hai phương trình.'},
{type:'short',lv:'VD',q:R`Trong một hồ sen, số lá sen ngày hôm sau gấp $3$ lần ngày hôm trước. Ngày đầu có $1$ lá sen; đến ngày thứ $n$ hồ có $4\,782\,969$ lá sen. Tính $n$.`,a:15,tol:0,
 sol:R`$3^{n-1}=4782969=3^{14}\Rightarrow n=15$.`,rev:'Đưa về cùng cơ số.'}
]);
A('l4','VD','PL tr.20',[
{type:'short',lv:'VD',q:R`Một rạp hát có $15$ hàng ghế xếp theo hình quạt. Hàng thứ nhất có $15$ ghế, hàng thứ hai $18$ ghế, hàng thứ ba $21$ ghế, … cứ thế đến hàng cuối. Rạp hát có tất cả bao nhiêu ghế?`,a:540,tol:0,
 sol:R`CSC $u_1=15$, $d=3$, $n=15$: $S_{15}=\frac{15[2\cdot15+14\cdot3]}2=\frac{15\cdot72}2=540$.`,rev:'Tổng CSC.'}
]);
A('l5','VD','PL tr.20',[
{type:'short',lv:'VD',q:R`Dựng các nửa đường tròn có bán kính $2,3,4,5,6,\dots$ như hình vẽ (trục chia $0,1,2,\dots$). $u_1$ là diện tích nửa đường tròn nhỏ nhất (bán kính $2$), $u_2$ là diện tích phần giữa đường tròn thứ nhất và thứ hai, …, $u_n$ là diện tích phần giữa đường tròn thứ $n-1$ và thứ $n$. Tính $u_{15}$ (làm tròn đến hàng phần trăm).`,a:48.69,tol:0.01,src:'PL tr.20 (hình vẽ)',
 sol:R`Nửa đường tròn thứ $n$ có bán kính $n+1$ (đường tròn thứ $15$: bán kính $16$, thứ $14$: bán kính $15$). $u_{15}=\frac\pi2(16^2-15^2)=\frac{31\pi}2\approx48{,}69$.`,rev:'Diện tích nửa hình tròn $\\frac{\\pi r^2}2$.'}
]);
/* ===== PHƯỚC LONG – Đề 6 (tr.21–24) ===== */
A('l5','NB','PL tr.21',[
{q:R`Tính tổng $S=10+2+2^2+\cdots+2^{10}$.`,o:[R`$1022$`,R`$1023$`,R`$2046$`,R`$2056$`],a:3,lv:'TH',
 sol:R`$2+2^2+\cdots+2^{10}=\frac{2(2^{10}-1)}{2-1}=2046$ ⇒ $S=10+2046=2056$.`,rev:'Tách số $10$, tính tổng CSN.'}
]);
A('l4','NB','PL tr.21',[
{q:R`Cho cấp số cộng $(u_n)$ biết $u_1=4$, công sai $d=2$. Ba số hạng đầu của cấp số cộng là`,o:[R`$4,6,8$`,R`$4,2,1$`,R`$6,8,10$`,R`$6,8,12$`],a:0,
 sol:R`$u_1=4$, $u_2=6$, $u_3=8$.`,rev:'$u_{n+1}=u_n+d$.'},
{q:R`Cho cấp số cộng $(u_n)$ với $u_1=8$, công sai $d=4$. Số $1000$ là số hạng thứ mấy?`,o:[R`$249$`,R`$248$`,R`$250$`,R`$247$`],a:0,lv:'TH',
 sol:R`$8+4(n-1)=1000\Rightarrow n-1=248\Rightarrow n=249$.`,rev:'$u_n=u_1+(n-1)d$.'}
]);
A('l6','NB','PL tr.21',[
{q:R`Giá trị của giới hạn $\lim\dfrac{-4n+3}{4n^2-2n+1}$ là`,o:[R`$-\frac34$`,R`$-\infty$`,R`$0$`,R`$-1$`],a:2,
 sol:R`Bậc tử ($1$) nhỏ hơn bậc mẫu ($2$) ⇒ giới hạn bằng $0$.`,rev:'So sánh bậc tử và mẫu.'}
]);
A('l7','TH','PL tr.21',[
{q:R`$\lim_{x\to1}\dfrac{\sqrt{3x+1}-2}{x^2-1}$ bằng`,o:[R`$1$`,R`$+\infty$`,R`$\frac38$`,R`$\frac12$`],a:2,lv:'TH',
 sol:R`$\sqrt{3x+1}-2=\frac{3(x-1)}{\sqrt{3x+1}+2}$ ⇒ biểu thức $=\frac3{(\sqrt{3x+1}+2)(x+1)}\to\frac3{4\cdot2}=\frac38$.`,rev:'Nhân liên hợp.'}
]);
A('l11','TH','PL tr.21–22',[
{type:'short',lv:'TH',q:R`Thời gian đi từ nhà đến nơi làm việc của nhân viên công ty A: $[15;20):6$, $[20;25):21$, $[25;30):25$, $[30;35):30$, $[35;40):8$. Tính tứ phân vị thứ nhất (làm tròn đến hàng phần mười).`,a:23.9,tol:0.05,src:'PL tr.21 (đáp án gốc A–D không chứa kết quả này nên được chuyển sang dạng nhập số)',
 sol:R`$n=90$, $\frac n4=22{,}5$. Tích lũy $6,27$ ⇒ nhóm $[20;25)$: $Q_1=20+\frac{22{,}5-6}{21}\cdot5\approx23{,}9$.`,rev:'Tứ phân vị thứ nhất.'},
{type:'short',lv:'TH',q:R`Cân nặng của học sinh lớp 11D: $[40{,}5;45{,}5):10$, $[45{,}5;50{,}5):7$, $[50{,}5;55{,}5):16$, $[55{,}5;60{,}5):4$, $[60{,}5;65{,}5):2$, $[65{,}5;70{,}5):3$. Tìm mốt (làm tròn đến hàng phần trăm).`,a:52.64,tol:0.005,src:'PL tr.21 (đáp án gốc A–D không chứa kết quả này nên được chuyển sang dạng nhập số)',
 sol:R`Nhóm mốt $[50{,}5;55{,}5)$: $M_o=50{,}5+\frac{16-7}{(16-7)+(16-4)}\cdot5=50{,}5+\frac9{21}\cdot5\approx52{,}64$.`,rev:'Công thức mốt.'}
]);
A('l10','NB','PL tr.21–22',[
{q:R`Cho hình chóp tứ giác $S.ABCD$. $O=AC\cap BD$. Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng`,o:[R`$SA$`,R`$AD$`,R`$SO$`,R`$SC$`],a:2,
 sol:R`$S$ và $O$ là hai điểm chung của $(SAC)$ và $(SBD)$ ⇒ giao tuyến là $SO$.`,rev:'Hai điểm chung xác định giao tuyến.'},
{q:R`Cho hình chóp $S.ABCD$, đáy $ABCD$ là hình bình hành. $M,N$ lần lượt là trung điểm của $SA,SB$. $MN$ song song với mặt phẳng`,o:[R`$(ABCD)$`,R`$(SAD)$`,R`$(SAC)$`,R`$(SAB)$`],a:0,
 sol:R`$MN\parallel AB\subset(ABCD)$ ⇒ $MN\parallel(ABCD)$ ($MN\subset(SAB)$ nên D sai; $MN$ cắt $(SAD)$ tại $M$; $MN$ cắt $(SAC)$ tại $M$).`,rev:'Đường trung bình.'},
{q:R`Cho hình lập phương $ABCD.A'B'C'D'$. Chọn khẳng định <b>sai</b>.`,o:[R`$(ABCD)\parallel(A'B'C'D')$`,R`$(A'D'AD)\parallel(B'C'BC)$`,R`$(D'C'A)\parallel(ABCD)$`,R`$(AB'D')\parallel(BC'D)$`],a:2,lv:'TH',
 sol:R`$(D'C'A)$ chính là mặt phẳng $(ABC'D')$ chứa $A$ và $B$ (vì $D'C'\parallel AB$) nên cắt $(ABCD)$ theo $AB$ ⇒ không song song. Các khẳng định còn lại đúng.`,rev:'Hai mặt phẳng có giao tuyến thì không song song.'},
{q:R`Cho hình chóp $S.ABCD$ (đáy là tứ giác lồi). Mệnh đề nào sau đây <b>đúng</b>?`,o:[R`$SC$ và $AD$ cắt nhau`,R`$AB$ và $CD$ chéo nhau`,R`$SB$ và $CD$ chéo nhau`,R`$SA$ và $CD$ song song nhau`],a:2,lv:'TH',
 sol:R`$SB$ không nằm trong $(ABCD)$, $CD\subset(ABCD)$ và $SB$ không cắt $CD$ (giao của $SB$ với đáy chỉ có $B\notin CD$) ⇒ chéo nhau. $AB,CD$ cùng nằm trong đáy nên không thể chéo nhau; $SC$ và $AD$ chéo nhau; $SA$ và $CD$ chéo nhau.`,rev:'Hai đường chéo nhau khi không đồng phẳng.'}
]);
A('l7','VD','PL tr.22',[
{type:'tf',lv:'VD',q:R`Cho $g(x)=\begin{cases}\dfrac{x^2-5x+6}{x-2}&x>2\\2ax+1&x\le2\end{cases}$ ($a$ là tham số).`,o:[R`$\lim_{x\to2^-}g(x)=-2$.`,R`$\lim_{x\to2^+}g(x)=4a+1$.`,R`$\lim_{x\to-1}g(x)=-2a+1$.`,R`Hàm số có giới hạn bằng $-1$ tại $x=2$ khi $a=-\frac12$.`],a:[false,false,true,true],
 sol:R`Với $x>2$: $g=x-3\to-1$ khi $x\to2^+$ (b sai). Với $x\le2$: $\lim_{x\to2^-}g=4a+1$ (a sai vì phụ thuộc $a$). c) $-1<2$ nên $g=2ax+1\to-2a+1$ ✓. d) Cần $4a+1=-1\Rightarrow a=-\frac12$ ✓.`,rev:'Giới hạn một bên bằng nhau thì có giới hạn.'}
]);
A('l4','VD','PL tr.23',[
{type:'tf',lv:'TH',q:R`Cho dãy số $(u_n)$: $\begin{cases}u_1=-1\\u_{n+1}=u_n+3\end{cases}$ ($n\ge1$).`,o:[R`Năm số hạng đầu lần lượt là $-1;2;5;8;11$.`,R`Số hạng thứ tám là $19$.`,R`Công thức số hạng tổng quát là $u_n=2n-3$.`,R`$104$ là số hạng thứ $36$ của dãy.`],a:[true,false,false,true],
 sol:R`Cấp số cộng $u_1=-1$, $d=3$ ⇒ $u_n=3n-4$. a) ✓. b) $u_8=20\ne19$ ✗. c) ✗. d) $3n-4=104\Rightarrow n=36$ ✓.`,rev:'Công thức truy hồi cho cấp số cộng.'}
]);
A('l10','VD','PL tr.23',[
{type:'tf',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. $M,N$ lần lượt là trung điểm của $AB$ và $CD$.`,o:[R`Giao tuyến của $(SMN)$ và $(SAC)$ là $SO$.`,R`$MN\parallel(SBC)$.`,R`Gọi $P$ là trung điểm $SA$ thì $(SBC)\parallel(MNP)$.`,R`Gọi $G_1,G_2$ lần lượt là trọng tâm tam giác $ABC$ và $SBC$. Khi đó $G_1G_2\parallel(SAB)$.`],a:[true,true,true,true],
 sol:R`a) $O\in MN$ (tâm hình bình hành) nên $O\in(SMN)\cap(SAC)$, cùng $S$ ⇒ $SO$ ✓. b) $MN\parallel BC\subset(SBC)$ ✓. c) $MP\parallel SB$, $MN\parallel BC$ ⇒ $(MNP)\parallel(SBC)$ ✓. d) Gọi $H$ là trung điểm $BC$: $\frac{HG_1}{HA}=\frac{HG_2}{HS}=\frac13$ ⇒ $G_1G_2\parallel SA\subset(SAB)$ ✓.`,rev:'Đường trung bình và trọng tâm chia trung tuyến theo $1:2$.'}
]);
A('l11','TH','PL tr.23',[
{type:'short',lv:'TH',q:R`Thời gian đi làm của nhân viên công ty A: $[15;20):6$, $[20;25):21$, $[25;30):25$, $[30;35):30$, $[35;40):8$. Tìm trung vị (làm tròn đến hàng phần mười).`,a:28.6,tol:0.05,
 sol:R`$n=90$, $\frac n2=45$. Tích lũy $6,27,52$ ⇒ nhóm $[25;30)$: $25+\frac{45-27}{25}\cdot5=28{,}6$.`,rev:'Trung vị ghép nhóm.'}
]);
A('l4','VD','PL tr.23',[
{type:'short',lv:'VD',q:R`Một hội trường có $10$ dãy ghế, mỗi dãy kế tiếp nhiều hơn dãy trước nó $4$ ghế. Dãy cuối cùng có $45$ ghế. Hội trường có bao nhiêu ghế?`,a:270,tol:0,
 sol:R`$u_{10}=45$, $d=4$ ⇒ $u_1=45-36=9$. $S_{10}=\frac{10(9+45)}2=270$.`,rev:'Tổng CSC.'}
]);
A('l5','VD','PL tr.23',[
{type:'short',lv:'VDC',q:R`Ba số phân biệt có tổng bằng $146$ có thể xem là ba số hạng đầu của một cấp số nhân, hoặc có thể xem là số hạng thứ $2$, thứ $4$ và thứ $20$ của một cấp số cộng. Tìm số lớn nhất trong ba số đó.`,a:128,tol:0,
 sol:R`Gọi CSC có số hạng đầu $x$, công sai $d\ne0$: ba số $x+d,\ x+3d,\ x+19d$ lập CSN ⇒ $(x+3d)^2=(x+d)(x+19d)\Rightarrow-14xd=10d^2\Rightarrow x=-\frac57d$. Đặt $d=7k$: ba số là $2k,16k,128k$; tổng $146k=146\Rightarrow k=1$. Số lớn nhất là $128$.`,rev:'Dùng đồng thời hai điều kiện CSN và CSC.'},
{type:'short',lv:'VD',q:R`Cho cấp số nhân $(u_n)$ thỏa $u_4-u_2=72$ và $u_5-u_3=144$. Tính $u_8$.`,a:1536,tol:0,
 sol:R`$u_5-u_3=q(u_4-u_2)\Rightarrow q=2$. $u_4-u_2=u_1q(q^2-1)=6u_1=72\Rightarrow u_1=12$. $u_8=12\cdot2^7=1536$.`,rev:'Chia hai phương trình.'},
{type:'short',lv:'VDC',q:R`Một thợ thủ công vẽ trang trí trên viên gạch hình vuông $8\text{ m}\times8\text{ m}$: vẽ hình vuông mới có các đỉnh là trung điểm các cạnh hình vuông ban đầu và tô kín màu lên hai tam giác đối diện (trong bốn tam giác góc). Quy luật được lặp lại $6$ lần (mỗi lần trên hình vuông mới vừa vẽ). Tiền nước sơn là $60$ nghìn đồng/m². Tính số tiền (nghìn đồng).`,a:1890,tol:0.5,src:'PL tr.23 (hình vẽ minh họa quy luật)',
 sol:R`Hình vuông cạnh $8$ có diện tích $64$. Bốn tam giác góc có tổng diện tích bằng một nửa ($32$), hai tam giác đối diện: $16$ m². Hình vuông mới có diện tích $32$, lần sau tô $8$, … Tổng diện tích tô sau $6$ lần: $16+8+4+2+1+\frac12=31{,}5$ m². Tiền: $31{,}5\cdot60=1890$ nghìn đồng.`,rev:'CSN với $q=\\frac12$.'}
]);
/* ===== PHƯỚC LONG – Đề 7 (tr.24–27) ===== */
A('l5','NB','PL tr.24',[
{q:R`Trong các dãy số sau, dãy số nào <b>không</b> phải là một cấp số nhân?`,o:[R`$2;4;8;16;\dots$`,R`$1;-1;1;-1;\dots$`,R`$1^2;2^2;3^2;4^2;\dots$`,R`$a;a^3;a^5;a^7;\dots$ ($a\ne0$)`],a:2,
 sol:R`Dãy C: $\frac{4}{1}=4$, $\frac94$, $\frac{16}9$ không đổi ⇒ không phải CSN. Các dãy khác có tỉ số $2$, $-1$, $a^2$.`,rev:'Xét tỉ số liên tiếp.'},
{q:R`Tính tổng $S=9+3+1+\frac13+\frac19+\cdots+\frac1{3^{n-3}}+\cdots$`,o:[R`$\frac{27}2$`,R`$14$`,R`$16$`,R`$15$`],a:0,lv:'TH',
 sol:R`CSN lùi vô hạn $u_1=9$, $q=\frac13$: $S=\frac9{1-1/3}=\frac{27}2$.`,rev:'$S=\\frac{u_1}{1-q}$.'}
]);
A('l10','NB','PL tr.24–25',[
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $I,J,E,F$ lần lượt là trung điểm $SA,SB,SC,SD$. Đường thẳng nào <b>không</b> song song với $IJ$?`,o:[R`$AD$`,R`$DC$`,R`$EF$`,R`$AB$`],a:0,
 sol:R`$IJ\parallel AB\parallel DC\parallel EF$. $AD$ cắt $AB$ nên $AD$ không song song $IJ$.`,rev:'Đường trung bình + tính bắc cầu.'},
{q:R`Cho bốn điểm $A,B,C,D$ không đồng phẳng. $M,N$ lần lượt là trung điểm của $AC$ và $BC$. Trên đoạn $BD$ lấy điểm $P$ sao cho $BP=2PD$. Giao điểm của đường thẳng $CD$ và mặt phẳng $(MNP)$ là giao điểm của`,o:[R`$CD$ và $NP$`,R`$CD$ và $MN$`,R`$CD$ và $MP$`,R`$NP$ và $AP$`],a:0,lv:'TH',
 sol:R`$(MNP)\cap(BCD)=NP$ (cả $N,P$ đều thuộc hai mặt phẳng). $CD\subset(BCD)$ nên giao điểm của $CD$ với $(MNP)$ là $CD\cap NP$ ($NP$ không song song $CD$ vì $\frac{BN}{BC}=\frac12\ne\frac{BP}{BD}=\frac23$).`,rev:'Tìm giao tuyến của $(MNP)$ với mặt phẳng chứa $CD$.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành, $O=AC\cap BD$, $M$ là trung điểm $SC$. Đường thẳng $OM$ song song với những mặt phẳng nào sau đây?`,o:[R`$(SAD)$ và $(SBC)$`,R`$(SAD)$ và $(SBA)$`,R`$(SBA)$ và $(SCD)$`,R`$(SAC)$ và $(ABCD)$`],a:1,lv:'TH',
 sol:R`$OM\parallel SA$ (đường trung bình tam giác $SAC$). $SA\subset(SAD)$ và $SA\subset(SBA)$, $OM$ không nằm trong hai mặt phẳng này ⇒ $OM\parallel(SAD)$ và $OM\parallel(SBA)$.`,rev:'Tìm đường thẳng song song nằm trong mặt phẳng.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. $M,N$ lần lượt là trung điểm cạnh $SA,SD$. Mặt phẳng $(OMN)$ song song với mặt phẳng nào?`,o:[R`$(SAD)$`,R`$(SAC)$`,R`$(SBD)$`,R`$(SBC)$`],a:3,lv:'TH',
 sol:R`$OM\parallel SC$, $ON\parallel SB$ ⇒ $(OMN)\parallel(SBC)$.`,rev:'Hai đường cắt nhau song song với mặt phẳng kia.'}
]);
A('l6','NB','PL tr.24',[
{q:R`Tính giới hạn $A=\lim\dfrac{n^3-n+5}{-2n^3+1}$.`,o:[R`$\frac32$`,R`$\frac12$`,R`$-\frac12$`,R`$1$`],a:2,
 sol:R`Chia cho $n^3$: $\frac{1-\frac1{n^2}+\frac5{n^3}}{-2+\frac1{n^3}}\to-\frac12$.`,rev:'Chia cho lũy thừa bậc cao nhất.'}
]);
A('l7','NB','PL tr.24',[
{q:R`$\lim_{x\to-2}\dfrac{2x^2+3x-2}{x^2-4}$ bằng`,o:[R`$\frac54$`,R`$-\frac54$`,R`$\frac14$`,R`$2$`],a:0,
 sol:R`$2x^2+3x-2=(2x-1)(x+2)$, $x^2-4=(x-2)(x+2)$ ⇒ $\frac{2x-1}{x-2}\to\frac{-5}{-4}=\frac54$.`,rev:'Phân tích nhân tử.'}
]);
A('l11','TH','PL tr.25',[
{q:R`Số câu trả lời đúng của $40$ học sinh lớp 11A1: $[16;21):4$, $[21;26):6$, $[26;31):8$, $[31;36):18$, $[36;41):4$. Số câu trả lời đúng trung bình của lớp là`,o:[R`$35$`,R`$40$`,R`$25$`,R`$30$`],a:3,
 sol:R`$\bar x=\frac{18{,}5\cdot4+23{,}5\cdot6+28{,}5\cdot8+33{,}5\cdot18+38{,}5\cdot4}{40}=\frac{1200}{40}=30$.`,rev:'Số trung bình ghép nhóm.'},
{q:R`Số cuộc gọi điện thoại trong $30$ ngày: $[2{,}5;5{,}5):5$, $[5{,}5;8{,}5):13$, $[8{,}5;11{,}5):7$, $[11{,}5;14{,}5):3$, $[14{,}5;17{,}5):2$. Mốt của mẫu số liệu gần bằng giá trị nào?`,o:[R`$5{,}2$`,R`$8{,}2$`,R`$6{,}2$`,R`$7{,}2$`],a:3,
 sol:R`Nhóm mốt $[5{,}5;8{,}5)$: $M_o=5{,}5+\frac{13-5}{(13-5)+(13-7)}\cdot3=5{,}5+\frac{24}{14}\approx7{,}21$.`,rev:'Công thức mốt.'}
]);
A('l11','TH','PL tr.25',[
{type:'tf',lv:'TH',q:R`Số cuộc gọi điện thoại một người thực hiện mỗi ngày trong $30$ ngày: $[2{,}5;5{,}5):5$, $[5{,}5;8{,}5):13$, $[8{,}5;11{,}5):7$, $[11{,}5;14{,}5):3$, $[14{,}5;17{,}5):2$.`,o:[R`Số cuộc gọi trung bình mỗi ngày là $8{,}1$.`,R`Mốt của mẫu số liệu ghép nhóm là $\approx7{,}21$.`,R`Trung vị của mẫu số liệu này nằm trong $[5{,}5;8{,}5)$.`,R`Tứ phân vị thứ nhất xấp xỉ bằng $7$.`],a:[false,true,true,false],
 sol:R`a) $\bar x=\frac{4\cdot5+7\cdot13+10\cdot7+13\cdot3+16\cdot2}{30}=\frac{252}{30}=8{,}4\ne8{,}1$ ✗. b) ✓ ($7{,}21$). c) $\frac n2=15$, tích lũy $5,18$ ⇒ nhóm $[5{,}5;8{,}5)$ ✓. d) $Q_1$: $7{,}5$, nhóm $[5{,}5;8{,}5)$: $5{,}5+\frac{7{,}5-5}{13}\cdot3\approx6{,}08\ne7$ ✗.`,rev:'Tính từng đặc trưng.'}
]);
A('l10','VD','PL tr.26',[
{type:'tf',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. $K\in SA$ sao cho $AK=2SK$. $I,H$ lần lượt là trọng tâm các tam giác $SAD$, $ABD$.`,o:[R`$IH\parallel SB$.`,R`$KH\parallel(SCD)$.`,R`$(IHK)\parallel(SBD)$.`,R`Giao điểm của $SD$ và $(KBC)$ là giao điểm của $SD$ với đường thẳng qua $K$ song song với $AD$ và $BC$.`],a:[true,false,true,true],
 sol:R`Gọi $E$ là trung điểm $AD$. a) $\frac{EI}{ES}=\frac{EH}{EB}=\frac13$ ⇒ $IH\parallel SB$ ✓. b) Dùng tọa độ kiểm chứng ($A(0,0,0)$, $B(1,0,0)$, $D(0,1,0)$, $C(1,1,0)$, $S(0,0,3)$). Vì $AK=2SK$ nên $K(0,0,2)$; $H(\frac13,\frac13,0)$; pháp tuyến $(SCD)$ là $(0,3,1)$, $\overrightarrow{KH}=(\frac13,\frac13,-2)$ có tích vô hướng $-1\ne0$ ⇒ $KH$ không song song $(SCD)$ ✗. c) pháp tuyến $(3,3,1)$ của $(SBD)$: $\overrightarrow{KH}\cdot n=0$, $K\notin(SBD)$ nên $KH\parallel(SBD)$; cùng $IH\parallel SB$ ⇒ $(IHK)\parallel(SBD)$ ✓. d) $BC\parallel AD$ nên $(KBC)\cap(SAD)$ là đường qua $K$ song song $AD$; giao điểm cần tìm nằm trên $SD$ ✓.`,rev:'Có thể dùng tọa độ để kiểm tra quan hệ song song.'}
]);
A('l5','VD','PL tr.26–27',[
{type:'short',lv:'VD',q:R`Cho cấp số nhân $(u_n)$ với công bội $q<0$ và $u_2=4$, $u_4=9$. Tìm số hạng đầu (làm tròn đến hàng phần trăm).`,a:-2.67,tol:0.01,
 sol:R`$q^2=\frac{u_4}{u_2}=\frac94\Rightarrow q=-\frac32$ (vì $q<0$). $u_1=\frac{u_2}q=-\frac83\approx-2{,}67$.`,rev:'$u_4=u_2q^2$.'},
{type:'short',lv:'VD',q:R`Cho hình vuông $(C_1)$ có cạnh bằng $a$. Chia mỗi cạnh thành bốn phần bằng nhau và nối các điểm chia một cách thích hợp để có hình vuông $(C_2)$; cứ tiếp tục như thế. $S_i$ là diện tích hình vuông $C_i$ và $T=S_1+S_2+\cdots=\frac{32}3$. Tính $a$.`,a:2,tol:0,
 sol:R`Cạnh $C_2$: $\sqrt{(\frac a4)^2+(\frac{3a}4)^2}=\frac{a\sqrt{10}}4$ ⇒ diện tích gấp $\frac58$. $T=\frac{a^2}{1-5/8}=\frac{8a^2}3=\frac{32}3\Rightarrow a^2=4\Rightarrow a=2$ (độ dài dương).`,rev:'CSN lùi vô hạn với $q=\\frac58$.'},
{type:'short',lv:'VD',q:R`Một du khách vào trường đua ngựa đặt cược, lần đầu đặt $20\,000$ đồng, mỗi lần sau tiền đặt gấp đôi lần trước. Người đó thua $9$ lần liên tiếp và thắng ở lần thứ $10$ (thắng được số tiền bằng tiền đặt ở lần đó). Hỏi du khách thắng hay thua bao nhiêu? Nhập số đồng thắng (số dương) hoặc thua (số âm).`,a:20000,tol:0,src:'PL tr.26 (cách hiểu "thắng nhận lại số tiền cược lần thứ 10" là cách giải thông thường của bài)',
 sol:R`Tiền đặt: $20000\cdot2^{k-1}$, $k=1,\dots,10$. Tổng thua $9$ lần đầu: $20000(2^9-1)=10\,220\,000$. Thắng lần $10$ được $20000\cdot2^9=10\,240\,000$. Chênh lệch $=10\,240\,000-10\,220\,000=+20\,000$ đồng ⇒ thắng $20\,000$ đồng.`,rev:'Tổng CSN.'}
]);
A('l11','TH','PL tr.26',[
{type:'short',lv:'TH',q:R`Cân nặng của học sinh lớp 11D: $[40{,}5;45{,}5):10$, $[45{,}5;50{,}5):7$, $[50{,}5;55{,}5):16$, $[55{,}5;60{,}5):4$, $[60{,}5;65{,}5):2$, $[65{,}5;70{,}5):3$. Tìm trung vị (làm tròn đến hàng phần trăm).`,a:51.75,tol:0.005,
 sol:R`$n=42$, $\frac n2=21$. Tích lũy $10,17,33$ ⇒ nhóm $[50{,}5;55{,}5)$: $50{,}5+\frac{21-17}{16}\cdot5=51{,}75$.`,rev:'Trung vị ghép nhóm.'}
]);
A('l4','VD','PL tr.27',[
{type:'short',lv:'VD',q:R`Ngôi nhà hình kim tự tháp có chiều dài, chiều rộng $6{,}8$ m, chiều cao $2{,}72$ m. Gạch ốp tường hình hộp chữ nhật kích thước $0{,}2\text{ m}-0{,}08\text{ m}-1\text{ m}$; hàng trên ít hơn hàng dưới $1$ viên, hàng trên cùng là $1$ viên. Dự tính số viên gạch ốp tường cả bốn mặt (mỗi mặt xếp gạch có chiều rộng $0{,}2$ m dọc cạnh đáy $6{,}8$ m và cao $0{,}08$ m mỗi hàng).`,a:2380,tol:0,src:'PL tr.27 (cách hiểu kích thước gạch theo cạnh $0{,}2$ và $0{,}08$)',
 sol:R`Hàng dưới cùng: $\frac{6{,}8}{0{,}2}=34$ viên; số hàng: $\frac{2{,}72}{0{,}08}=34$. Mỗi mặt có $34+33+\cdots+1=\frac{34\cdot35}2=595$ viên. Bốn mặt: $4\cdot595=2380$ viên.`,rev:'Tổng CSC $1+2+\\cdots+34$.'}
]);
/*__END__*/
})();
