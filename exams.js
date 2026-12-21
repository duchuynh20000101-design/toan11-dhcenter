/* DH CENTER – Luyện đề nguyên văn. Chép từ PDF nguồn; hình/đồ thị VẼ LẠI bằng SVG. Đáp án do DH CENTER tự giải (chưa GV duyệt).
 * item: {id,no,type:'mcq'|'tf'|'short'|'essay',lesson,lv,src,q,o,a,tol,sol,fig}. Câu mất/cắt trong đề gốc được ghi ở trường missing, KHÔNG bịa. */
window.T11=window.T11||{};
(function(){
const R=String.raw;
/* vẽ hình không gian: pts={tên:[x,y]}, solid/dash = [['A','B'],...], dots=[tên điểm chấm], off={tên:[dx,dy]} */
function FIG(pts,solid,dash,dots,off){
  const o=Object.assign({},off||{});
  let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 165" role="img" aria-label="Hình vẽ minh họa" style="font:italic 11px serif">';
  const ln=(a,b,d)=>`<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#222" stroke-width="1.1"${d?' stroke-dasharray="4 3"':''}/>`;
  dash.forEach(e=>s+=ln(e[0],e[1],1));solid.forEach(e=>s+=ln(e[0],e[1],0));
  (dots||[]).forEach(n=>s+=`<circle cx="${pts[n][0]}" cy="${pts[n][1]}" r="1.8" fill="#222"/>`);
  Object.keys(pts).forEach(n=>{const d=o[n]||[5,-4];s+=`<text x="${pts[n][0]+d[0]}" y="${pts[n][1]+d[1]}">${n}</text>`;});
  return s+'</svg>';
}
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
/* chóp S.ABCD (đáy hình bình hành) */
function pyr(extra,extraSolid,extraDash,dots){
  const P={S:[95,15],A:[28,112],B:[68,146],C:[168,126],D:[128,92]};
  P.M=mid(P.S,P.A);P.N=mid(P.S,P.C);P.O=mid(P.A,P.C);
  const pts=Object.assign({},P,extra&&extra(P));
  return FIG(pts,[['S','A'],['S','B'],['S','C'],['A','B'],['B','C']].concat(extraSolid||[]),[['S','D'],['A','D'],['C','D'],['A','C'],['B','D']].concat(extraDash||[]),dots||['M','N','O'],
    {S:[-4,-5],A:[-14,4],B:[-4,14],C:[6,10],D:[6,4],M:[-14,2],N:[6,-2],O:[-2,12],P:[-12,12],F:[6,0],Q:[2,12]});
}
/* tứ diện A.BCD với E∈AB, F∈AC, I=EF∩BC */
const figTet=(()=>{const A=[90,15],B=[30,100],C=[110,130],D=[170,88];
  const E=[A[0]+0.4*(B[0]-A[0]),A[1]+0.4*(B[1]-A[1])],F=[A[0]+0.7*(C[0]-A[0]),A[1]+0.7*(C[1]-A[1])];
  const k=((100+0.375*(0-30))-(E[1]-1.2237*E[0]))/(1.2237-0.375); /* giao EF với BC */
  const I=[142,142];
  return FIG({A,B,C,D,E,F,I},[['A','B'],['A','C'],['A','D'],['B','C'],['C','D'],['E','F']],[['B','D'],['F','I'],['C','I']],['E','F','I'],{A:[-4,-5],B:[-14,6],C:[-4,14],D:[6,4],E:[-14,0],F:[6,0],I:[4,12]});})();

const D1=[
{id:'dvt1-I-01',no:'Phần I – Câu 1',type:'mcq',lesson:'l6',lv:'NB',q:R`Giá trị của $\lim\dfrac{1-2n}{n+2}$ là:`,o:[R`$0$`,R`$\frac12$`,R`$-2$`,R`$1$`],a:2,
 sol:R`Chia tử và mẫu cho $n$: $\lim\dfrac{\frac1n-2}{1+\frac2n}=\dfrac{0-2}{1+0}=-2$.`,rev:'Giới hạn dãy phân thức: chia cho lũy thừa bậc cao nhất của $n$.'},
{id:'dvt1-I-02',no:'Phần I – Câu 2',type:'mcq',lesson:'l6',lv:'NB',q:R`Mệnh đề nào sau đây <b>sai</b>?`,o:[R`$\lim\left(\frac{-2026}{2027}\right)^n=0$`,R`$\lim(\sqrt3)^n=+\infty$`,R`$\lim\left(\frac53\right)^n=0$`,R`$\lim\left(\frac13\right)^n=0$`],a:2,
 sol:R`$\lim q^n=0$ khi $|q|\lt 1$ và $\lim q^n=+\infty$ khi $q\gt 1$. A: $\left|\frac{-2026}{2027}\right|\lt 1$ ⇒ đúng. B: $\sqrt3\gt1$ ⇒ đúng. C: $\frac53\gt1$ nên $\lim\left(\frac53\right)^n=+\infty$ ⇒ <b>sai</b>. D đúng.`,rev:'Giới hạn của $q^n$ phụ thuộc $|q|$ so với 1.'},
{id:'dvt1-I-03',no:'Phần I – Câu 3',type:'mcq',lesson:'l7',lv:'VD',q:R`Cho hàm số $g(x)=\dfrac{\sqrt{x^2+3x}}{2x+1}$. Tính $\lim\limits_{x\to-\infty}[g(x)-1]$.`,o:[R`$\frac{-1}{2}$`,R`$\frac32$`,R`$\frac{-3}{2}$`,R`$\frac12$`],a:2,
 sol:R`Với $x\lt0$: $\sqrt{x^2+3x}=|x|\sqrt{1+\frac3x}=-x\sqrt{1+\frac3x}$, nên $g(x)=\dfrac{-\sqrt{1+\frac3x}}{2+\frac1x}\to-\frac12$. Vậy $\lim[g(x)-1]=-\frac12-1=-\frac32$.`,rev:'Khi $x\to-\infty$, $\sqrt{x^2}=-x$.'},
{id:'dvt1-I-04',no:'Phần I – Câu 4',type:'mcq',lesson:'l7',lv:'TH',q:R`Tính giới hạn sau: $\lim\limits_{x\to2}\dfrac{x^2-2x}{x^2-4}$`,o:[R`$0$`,R`$\frac12$`,R`$2$`,R`$1$`],a:1,
 sol:R`$\dfrac{x(x-2)}{(x-2)(x+2)}=\dfrac{x}{x+2}\to\dfrac24=\dfrac12$.`,rev:'Dạng $\frac00$: phân tích nhân tử, rút gọn $(x-2)$.'},
{id:'dvt1-I-05',no:'Phần I – Câu 5',type:'mcq',lesson:'l8',lv:'NB',q:R`Hàm số nào sau đây gián đoạn tại $x=1$?`,o:[R`$y=\dfrac2{x-1}$`,R`$y=\dfrac2{x^2+1}$`,R`$y=\sin x$`,R`$y=x^2-1$`],a:0,
 sol:R`Hàm $y=\dfrac2{x-1}$ không xác định tại $x=1$ nên gián đoạn tại đó; ba hàm còn lại xác định và liên tục trên $\mathbb R$.`,rev:'Hàm phân thức gián đoạn tại điểm làm mẫu bằng 0.'},
{id:'dvt1-I-06',no:'Phần I – Câu 6',type:'mcq',lesson:'l8',lv:'TH',q:R`Cho hàm số $f(x)=\begin{cases}x^2+1&\text{khi }x\gt0\\x&\text{khi }x\le0\end{cases}$. Khẳng định nào sau đây <b>sai</b>?`,o:[R`$f(1)=2$`,R`$\lim\limits_{x\to0^+}f(x)=1$`,R`Hàm số $f(x)$ liên tục tại $x=-1$`,R`Hàm số $f(x)$ liên tục tại $x=0$`],a:3,
 sol:R`$f(1)=1^2+1=2$ ✓. $\lim_{x\to0^+}f(x)=0^2+1=1$ ✓. Tại $x=-1\lt0$, $f(x)=x$ liên tục ✓. Tại $x=0$: $f(0)=0$, $\lim_{x\to0^-}f=0$ nhưng $\lim_{x\to0^+}f=1\ne0$ ⇒ không liên tục ⇒ D <b>sai</b>.`,rev:'Liên tục tại $x_0$ cần giới hạn trái = phải = $f(x_0)$.'},
{id:'dvt1-I-07',no:'Phần I – Câu 7',type:'mcq',lesson:'l9',lv:'TH',q:R`Cho hình chóp $A.BCD$. Gọi $E,F$ lần lượt là các điểm thuộc $AB,AC$. Trong tam giác $ABC$, $EF$ cắt $BC$ tại $I$. Tìm giao tuyến của hai mặt phẳng $(DEF)$ và $(BCD)$:`,o:[R`Giao tuyến là $DE$`,R`Giao tuyến là $EF$`,R`Giao tuyến là $IE$`,R`Giao tuyến là $DI$`],a:3,fig:figTet,
 sol:R`$D$ là điểm chung của $(DEF)$ và $(BCD)$. $I\in EF\subset(DEF)$ và $I\in BC\subset(BCD)$ nên $I$ cũng là điểm chung. Vậy giao tuyến là $DI$.`,rev:'Giao tuyến của hai mặt phẳng đi qua hai điểm chung.'},
{id:'dvt1-II-01',no:'Phần II – Câu 1',type:'tf',lesson:'l8',lv:'VD',q:R`Cho hàm số $f(x)=\begin{cases}\dfrac{\sqrt{x+1}-2}{x-3}&\text{khi }x\gt3\\x+m&\text{khi }x\le3\end{cases}$ với $m$ là tham số.`,
 o:[R`Hàm số liên tục tại $x=10$.`,R`Giới hạn $\lim\limits_{x\to8}f(x)=\dfrac15$.`,R`Với $m=\dfrac{11}4$ thì hàm số liên tục tại $x=3$.`,R`Có $2$ giá trị nguyên của $m$ để $\lim\limits_{x\to0}f^2(x)=4$.`],a:[true,true,false,true],
 sol:R`Với $x\gt3$: $f(x)=\dfrac{1}{\sqrt{x+1}+2}$. a) Hàm liên tục tại $x=10$ ✓. b) $\lim_{x\to8}f(x)=\frac1{3+2}=\frac15$ ✓. c) $\lim_{x\to3^+}f=\frac14$, $f(3)=3+m$; liên tục khi $3+m=\frac14\iff m=-\frac{11}4$, nên $m=\frac{11}4$ ✗. d) $\lim_{x\to0}f(x)=m$ nên $m^2=4\iff m=\pm2$: có $2$ giá trị ✓.`,rev:'Rút gọn bằng nhân liên hợp rồi so sánh giới hạn một bên với $f(3)$.'},
{id:'dvt1-II-02',no:'Phần II – Câu 2',type:'tf',lesson:'l10',lv:'VD',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M,N$ lần lượt là trung điểm $SA,SC$.`,
 o:[R`$MN\parallel(ABCD)$.`,R`Giao tuyến của $(SAC)$ và $(SBD)$ là $SO$.`,R`Giao tuyến của $(DMN)$ và $(ABCD)$ là $Dx$ với $Dx\parallel BD$.`,R`Giao điểm của $CD$ và $(BMN)$ là $E$. Khi đó $ABED$ là hình thang.`],a:[true,true,false,true],fig:pyr(),
 sol:R`a) $MN\parallel AC\subset(ABCD)$ ⇒ $MN\parallel(ABCD)$ ✓. b) $S$ và $O$ là hai điểm chung ⇒ giao tuyến $SO$ ✓. c) $MN\parallel AC$ nên $Dx\parallel AC$ (không phải $BD$) ✗. d) Qua $B$ kẻ đường song song $AC$ cắt $CD$ tại $E$ ⇒ $E=CD\cap(BMN)$; khi đó $AB\parallel ED$ nên $ABED$ là hình thang ✓.`,rev:'$MN$ là đường trung bình của tam giác $SAC$.'},
{id:'dvt1-III-03',no:'Phần III – Câu 3',type:'short',lesson:'l7',lv:'TH',q:R`Cho hai hàm số $f(x)=x^2-6x+5$ và $g(x)=10-2x$. Tính giới hạn sau: $\lim\limits_{x\to1}[2f(x)-g(x)]$.`,a:-8,tol:0,
 sol:R`$f(1)=1-6+5=0$, $g(1)=8$. Giới hạn của hàm đa thức bằng giá trị tại điểm: $2\cdot0-8=-8$.`,rev:'Giới hạn của tổng/hiệu bằng tổng/hiệu các giới hạn.'},
{id:'dvt1-III-04',no:'Phần III – Câu 4',type:'short',lesson:'l7',lv:'VDC',q:R`Cho $a,b$ là các số thực. Biết rằng: $\lim\limits_{x\to1}\dfrac{\sqrt{2x+2}-2}{ax^2+bx-a-b}=\dfrac{\sqrt3}6$. Tính $(2a+b)^2$.`,a:3,tol:0,
 sol:R`$\sqrt{2x+2}-2=\dfrac{2(x-1)}{\sqrt{2x+2}+2}$ và $ax^2+bx-a-b=(x-1)[a(x+1)+b]$. Rút gọn: $\lim\dfrac{2}{(\sqrt{2x+2}+2)[a(x+1)+b]}=\dfrac{2}{4(2a+b)}=\dfrac1{2(2a+b)}$. Cho bằng $\frac{\sqrt3}6$ ⇒ $2a+b=\sqrt3$ ⇒ $(2a+b)^2=3$.`,rev:'Đặt nhân tử $(x-1)$ chung rồi rút gọn.'},
{id:'dvt1-IV-05',no:'Phần IV – Câu 5',type:'essay',q:R`Tính các giới hạn sau:<br>a) $\lim\dfrac{3n^2-7n+2}{2n^2+n-1}$ &nbsp;&nbsp; b) $\lim\limits_{x\to1}\dfrac{x^3-x^2-x+1}{x^2-3x+2}$`,
 sol:R`a) Chia cho $n^2$: $\lim\dfrac{3-\frac7n+\frac2{n^2}}{2+\frac1n-\frac1{n^2}}=\dfrac32$.<br>b) Tử $=x^2(x-1)-(x-1)=(x-1)^2(x+1)$, mẫu $=(x-1)(x-2)$. Rút gọn: $\dfrac{(x-1)(x+1)}{x-2}\to\dfrac{0\cdot2}{-1}=0$.`},
{id:'dvt1-IV-06',no:'Phần IV – Câu 6',type:'essay',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M,N,P$ lần lượt là trung điểm $SA,SD,AB$.<br>a) Tìm giao tuyến của $(OMN)$ và $(ABCD)$.<br>b) Chứng minh rằng: $(MNP)\parallel(SBC)$.<br>c) Gọi $F,Q$ lần lượt là trung điểm $SC,ON$. Tìm giao điểm của $FQ$ và $(SAD)$.`,
 fig:pyr(P=>({P:mid(P.A,P.B),Q:mid(P.O,mid(P.S,P.D)),F:mid(P.S,P.C)}),[],[],['M','O','P']),
 sol:R`a) $MN\parallel AD$ (đường trung bình tam giác $SAD$) và $AD\subset(ABCD)$, $O$ là điểm chung ⇒ giao tuyến là đường thẳng qua $O$ song song $AD$.<br>b) $MN\parallel AD\parallel BC$ nên $MN\parallel(SBC)$. $MP$ là đường trung bình của tam giác $SAB$ ⇒ $MP\parallel SB$ ⇒ $MP\parallel(SBC)$. Hai đường cắt nhau $MN,MP$ cùng song song $(SBC)$ ⇒ $(MNP)\parallel(SBC)$.<br>c) Dùng vectơ gốc $A$ ($\vec{AB}=\mathbf b$, $\vec{AD}=\mathbf d$, $\vec{AS}=\mathbf s$): $F=\frac{\mathbf s+\mathbf b+\mathbf d}2$, $Q=\frac{\mathbf b+2\mathbf d+\mathbf s}4$, $\vec{FQ}=-\frac{\mathbf b+\mathbf s}4$. Điểm $F-2\vec{FQ}\cdot(-1)$ ứng với tham số $t=2$ rơi vào $\frac{\mathbf d}2$, thuộc $AD\subset(SAD)$: giao điểm là <b>trung điểm của $AD$</b>.`}
];
T11.exams=[
 {id:'dvt-1',school:'THPT Dương Văn Thì',title:'Đề 1 – Đề ôn tập học kì 1 Toán 11',src:'DVT tr.1–2',minutes:90,
  missing:'Phần I: phương án của Câu 8 và toàn bộ Câu 9–12 (ảnh quét bị cắt ở mép trang, không có trong tài liệu).',
  note:'Câu 8 có đề nhưng thiếu phương án nên không đưa vào phần chấm tự động. Phần IV là tự luận (làm ra giấy).',items:D1}
];
})();
