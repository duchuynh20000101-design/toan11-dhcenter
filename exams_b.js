/* DH CENTER – Luyện đề (phần 2): THPT Dương Văn Thì, Đề 2–4 (chỉ phần có trong PDF). Hình/đồ thị vẽ lại bằng SVG. Đáp án tự giải, chưa GV duyệt. */
(function(){
const R=String.raw;
/* hình không gian với toạ độ afin: gốc A, vectơ b=AB, d=AD, s=AS; điểm = [hệ số b, d, s] */
function sp(pts,edges,dash,dots,lbl){
  const A=[40,120],vb=[34,28],vd=[92,-26],vs=[48,-92];
  const xy={};Object.keys(pts).forEach(n=>{const c=pts[n];xy[n]=[A[0]+c[0]*vb[0]+c[1]*vd[0]+c[2]*vs[0],A[1]+c[0]*vb[1]+c[1]*vd[1]+c[2]*vs[1]];});
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;Object.values(xy).forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);});
  x0-=16;y0-=14;x1+=16;y1+=16;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" role="img" aria-label="Hình vẽ minh họa" style="font:italic 10px serif;max-height:240px">`;
  const ln=(e,d)=>`<line x1="${xy[e[0]][0]}" y1="${xy[e[0]][1]}" x2="${xy[e[1]][0]}" y2="${xy[e[1]][1]}" stroke="#222" stroke-width="1"${d?' stroke-dasharray="4 3"':''}/>`;
  dash.forEach(e=>s+=ln(e,1));edges.forEach(e=>s+=ln(e,0));
  (dots||Object.keys(pts)).forEach(n=>s+=`<circle cx="${xy[n][0]}" cy="${xy[n][1]}" r="1.5" fill="#222"/>`);
  Object.keys(xy).forEach(n=>{const o=(lbl&&lbl[n])||[4,-4];s+=`<text x="${xy[n][0]+o[0]}" y="${xy[n][1]+o[1]}">${n}</text>`;});
  return s+'</svg>';
}
const BASE={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],S:[.45,.35,1]};
/* trục toạ độ + đường cong: paths là mảng chuỗi 'M x y L x y ...' theo toạ độ SVG */
function gr(w,h,paths,extra){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Đồ thị" style="font:italic 10px serif;max-height:220px"><g stroke="#222" fill="none" stroke-width="1">${paths.join('')}</g>${extra||''}</svg>`;
}

/* ---- Đồ thị Đề 3 Câu 6: đoạn từ O đến x=1 (y tăng đến ~1), rồi nửa đường thẳng y=3 từ x=1 ---- */
const g3c6=gr(220,150,[
 '<path d="M20 120 H200" /><path d="M40 135 V12"/>',
 '<path d="M40 120 L80 95" stroke-width="2"/><path d="M80 40 H190" stroke-width="2"/>',
 '<path d="M80 40 V120 M120 40 V120 M40 40 H80" stroke-dasharray="3 3" stroke-width=".8"/>',
 '<path d="M200 120 l-5 -3 m5 3 l-5 3 M40 12 l-3 5 m3 -5 l3 5"/>'],
 '<text x="30" y="132">O</text><text x="76" y="132">1</text><text x="116" y="132">2</text><text x="28" y="44">3</text><text x="194" y="132">x</text><text x="46" y="16">y</text>');
/* ---- Đồ thị Đề 4 Câu 2: tiệm cận đứng x=1, x=2; tiệm cận ngang y=0 ---- */
const g4c2=gr(260,170,[
 '<path d="M10 85 H245" /><path d="M60 160 V10"/>',
 '<path d="M10 90 C40 92 60 94 88 140 M88 140 C92 150 92 155 92 165" />', /* nhánh x<1 : y→0⁻ rồi xuống −∞ */
 '<path d="M100 8 C102 40 112 70 124 90 C132 110 138 140 138 165"/>',      /* nhánh 1<x<2 : +∞ → −∞ */
 '<path d="M150 8 C152 50 160 70 200 78 C225 81 240 82 250 82"/>',          /* nhánh x>2 : +∞ → 0⁺ */
 '<path d="M95 8 V165 M145 8 V165" stroke-dasharray="3 3" stroke-width=".9"/>'],
 '<text x="48" y="80">O</text><text x="92" y="100">1</text><text x="143" y="100">2</text><text x="240" y="98">x</text><text x="66" y="14">y</text>');

/* ======================= ĐỀ 2 (chỉ tờ 2 có trong PDF) ======================= */
const D2=[
{id:'dvt2-I-10',no:'Phần I – Câu 10',type:'mcq',lesson:'l10',lv:'VD',q:R`Cho hình chóp $S.ABCD$, có đáy $ABCD$ là hình bình hành. Điểm $M$ thuộc cạnh $SC$ sao cho $SM=3MC$, $N$ là giao điểm của $SD$ và $(MAB)$. Khi đó hai đường thẳng $CD$ và $MN$ là hai đường thẳng`,
 o:['song song.','chéo nhau.','cắt nhau.','trùng nhau.'],a:0,
 sol:R`$AB\parallel CD$ nên $CD\parallel(MAB)$. Mặt phẳng $(SCD)$ chứa $CD$ và cắt $(MAB)$ theo giao tuyến $MN$, do đó $MN\parallel CD$.`,rev:'Đường thẳng song song với mặt phẳng thì song song với giao tuyến của mặt phẳng đó với mặt phẳng chứa nó.'},
{id:'dvt2-I-11',no:'Phần I – Câu 11',type:'mcq',lesson:'l10',lv:'VD',q:R`Cho tứ diện $ABCD$, gọi $G$ là trọng tâm tam giác $ACD$, $M$ thuộc đoạn $BC$ sao cho $CM=2MB$. Chọn mệnh đề đúng trong các mệnh đề sau.`,
 o:[R`$MG\parallel(ABC)$.`,R`$MG\parallel(ABD)$.`,R`$MG\parallel CD$.`,R`$MG\parallel BD$.`],a:1,
 sol:R`Lấy $A$ làm gốc: $\vec{AG}=\frac{\vec{AC}+\vec{AD}}3$, $\vec{AM}=\frac{2\vec{AB}+\vec{AC}}3$. Suy ra $\vec{MG}=\frac{\vec{AD}-2\vec{AB}}3$ là tổ hợp của $\vec{AD},\vec{AB}$ và $M\notin(ABD)$ nên $MG\parallel(ABD)$. $\vec{MG}$ không cùng phương với $\vec{CD}=\vec{AD}-\vec{AC}$ hay $\vec{BD}=\vec{AD}-\vec{AB}$ nên C, D sai.`,rev:'Dùng vectơ: biểu diễn $\\vec{MG}$ qua hai vectơ của mặt phẳng.'},
{id:'dvt2-I-12',no:'Phần I – Câu 12',type:'mcq',lesson:'l10',lv:'TH',q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Gọi $M$, $N$ lần lượt là trung điểm cạnh $SA$, $SD$. Mặt phẳng $(OMN)$ song song với mặt phẳng nào sau đây?`,
 o:['$(SAD)$.','$(SAC)$.','$(SBD)$.','$(SBC)$.'],a:3,
 fig:sp(Object.assign({},BASE,{O:[.5,.5,0],M:[0,0,.5],N:[0,.5,.5]}),[['S','A'],['S','B'],['S','C'],['A','B'],['B','C'],['M','N']],[['S','D'],['A','D'],['C','D'],['A','C'],['B','D'],['O','M'],['O','N']],['M','N','O'],{O:[2,10],M:[-12,0],N:[-12,0],S:[-3,-5],A:[-12,6],B:[-4,12],C:[5,8],D:[5,0]}),
 sol:R`$MN\parallel AD\parallel BC$ ($MN$ là đường trung bình tam giác $SAD$) và $MO\parallel SC$ ($MO$ là đường trung bình tam giác $SAC$). Hai đường cắt nhau $MN,MO$ lần lượt song song với $BC,SC\subset(SBC)$ nên $(OMN)\parallel(SBC)$.`,rev:'Hai mặt phẳng song song nếu mặt phẳng này chứa hai đường cắt nhau cùng song song với mặt phẳng kia.'},
{id:'dvt2-II-01',no:'Phần II – Câu 1',type:'tf',lesson:'l8',lv:'VD',q:R`Cho hàm số $f(x)=\begin{cases}\dfrac{\sqrt{x-1}-1}{x^2-3x+2}&\text{khi }x\ne2\\[2mm]\dfrac{2a+1}6&\text{khi }x=2\end{cases}$ và $g(x)=\sin\dfrac{\pi x}4$. Khi đó:`,
 o:[R`Giới hạn $\lim\limits_{x\to2}f(x)=\dfrac12$.`,R`Hàm số $g(x)$ liên tục tại điểm $x_0=2$.`,R`Khi $a=1$ thì hàm số $f(x)$ liên tục tại $x_0=2$.`,R`Khi $a=0$ thì hàm số $y=f(x)+g(x)$ liên tục tại $x_0=2$.`],a:[true,true,true,false],
 sol:R`$\sqrt{x-1}-1=\dfrac{x-2}{\sqrt{x-1}+1}$ và $x^2-3x+2=(x-1)(x-2)$ nên $\lim_{x\to2}f=\dfrac1{(1)(2)}=\dfrac12$ ✓. $g$ là hàm lượng giác nên liên tục ✓. Khi $a=1$: $f(2)=\frac36=\frac12=\lim f$ ✓ liên tục. Khi $a=0$: $f(2)=\frac16\ne\frac12$ nên $f$ gián đoạn tại $2$, còn $g$ liên tục nên $f+g$ gián đoạn ⇒ ✗.`,rev:'Hàm liên tục cộng hàm gián đoạn thì gián đoạn.'},
{id:'dvt2-II-02',no:'Phần II – Câu 2',type:'tf',lesson:'l10',lv:'VDC',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $H,I,K$ lần lượt là trung điểm của $SA,SB,SC$. Gọi $M$ là giao điểm của $AI$ và $KD$, $N$ là giao điểm của $DH$ và $CI$.`,
 o:[R`$HI\parallel(ABCD)$.`,R`$(HIK)\parallel(ABCD)$.`,R`Tứ giác $ABMS$ là hình bình hành.`,R`$(SMN)$ cắt $(HIK)$.`],a:[true,true,true,false],
 fig:sp(Object.assign({},BASE,{H:[0,0,.5],I:[.5,0,.5],K:[.5,.5,.5],M:[1,0,1],N:[0,-1,1]}),[['S','A'],['S','B'],['S','C'],['A','B'],['B','C'],['H','I'],['I','K'],['A','M'],['S','M'],['S','N']],[['S','D'],['A','D'],['C','D'],['H','K'],['K','D'],['D','N'],['C','N'],['D','H'],['I','N']],['H','I','K','M','N'],{H:[-12,2],I:[-12,6],K:[6,-2],M:[5,-3],N:[-12,-3],S:[-3,-5],A:[-12,6],B:[-4,12],C:[5,8],D:[5,4]}),
 sol:R`Đặt $\vec b=\vec{AB},\vec d=\vec{AD},\vec s=\vec{AS}$. a) $HI$ là đường trung bình tam giác $SAB$ ⇒ $HI\parallel AB$ ⇒ $HI\parallel(ABCD)$ ✓. b) $HI\parallel AB$, $IK\parallel BC$ ⇒ $(HIK)\parallel(ABCD)$ ✓. c) Giải $\vec{AM}=t\vec{AI}$ và $M\in KD$ cho $\vec{AM}=\vec s+\vec b$, tức $\vec{SM}=\vec{AB}$ ⇒ $ABMS$ là hình bình hành ✓. d) Tương tự $\vec{AN}=\vec s-\vec d$ nên $\vec{SN}=-\vec{AD}$; mặt phẳng $(SMN)$ chứa $S$ và hai phương $\vec b,\vec d$ nên song song với $(ABCD)$, do đó $(SMN)\parallel(HIK)$ (không cắt) ⇒ ✗.`,rev:'Cùng song song với một mặt phẳng thì hai mặt phẳng song song hoặc trùng nhau.'},
{id:'dvt2-III-01',no:'Phần III – Câu 1',type:'short',lesson:'l6',lv:'TH',q:R`Tính giới hạn của dãy số: $I=\lim\dfrac{7n^2-2n^3+1}{3n^3+2n^2+1}$. <i>(làm tròn đến hàng phần trăm nếu cần)</i>`,a:-0.67,tol:0.006,
 sol:R`Chia tử và mẫu cho $n^3$: $\dfrac{\frac7n-2+\frac1{n^3}}{3+\frac2n+\frac1{n^3}}\to-\dfrac23\approx-0{,}67$.`,rev:'Dãy phân thức: chia cho lũy thừa cao nhất.'},
{id:'dvt2-III-02',no:'Phần III – Câu 2',type:'short',lesson:'l7',lv:'TH',q:R`Tính giới hạn của hàm số: $I=\lim\limits_{x\to0}\dfrac{2(\sqrt{3x+1}-1)}x$.`,a:3,tol:0,
 sol:R`$\sqrt{3x+1}-1=\dfrac{3x}{\sqrt{3x+1}+1}$ nên $I=\lim\dfrac{2\cdot3}{\sqrt{3x+1}+1}=\dfrac62=3$.`,rev:'Nhân liên hợp.'},
{id:'dvt2-IV-01',no:'Phần IV – Câu 1',type:'essay',q:R`(1,0 điểm) Tính các giới hạn sau:<br>a) $\lim\dfrac{2^{n+3}+5^{n+1}}{2\cdot5^{n+3}+3}$ &nbsp;&nbsp; b) $\lim\limits_{x\to-2}\dfrac{x^3+5x^2-x-14}{x^2-7x-18}$`,
 sol:R`a) Chia cho $5^n$: $\dfrac{8(\frac25)^n+5}{250+3(\frac15)^n}\to\dfrac5{250}=\dfrac1{50}$.<br>b) Tử $=(x+2)(x^2+3x-7)$, mẫu $=(x+2)(x-9)$ ⇒ giới hạn $=\dfrac{4-6-7}{-2-9}=\dfrac9{11}$.`}
];

/* ======================= ĐỀ 3 ======================= */
const D3=[
{id:'dvt3-I-01',no:'Phần I – Câu 1',type:'mcq',lesson:'l6',lv:'NB',q:R`Trong các khẳng định về giới hạn của dãy số sau, khẳng định nào là đúng?`,
 o:[R`$\lim\limits_{n\to+\infty}1^n=0$.`,R`$\lim\limits_{n\to+\infty}\dfrac1n=1$.`,R`$\lim\limits_{n\to+\infty}q^n=0$ với $q\gt1$.`,R`$\lim\limits_{n\to+\infty}q^n=0$ với $|q|\lt1$.`],a:3,
 sol:R`$\lim 1^n=1$, $\lim\frac1n=0$, $\lim q^n=+\infty$ khi $q\gt1$. Chỉ D đúng.`,rev:''},
{id:'dvt3-I-02',no:'Phần I – Câu 2',type:'mcq',lesson:'l6',lv:'NB',q:R`Kết quả của $\lim\limits_{n\to+\infty}\dfrac{2n^3-7n-4}{3n^4+4}$ bằng:`,o:[R`$+\infty$.`,R`$-\infty$.`,R`$0$.`,R`$\frac23$.`],a:2,
 sol:R`Bậc tử $\lt$ bậc mẫu ⇒ giới hạn bằng $0$.`,rev:''},
{id:'dvt3-I-03',no:'Phần I – Câu 3',type:'mcq',lesson:'l7',lv:'NB',q:R`Cho các giới hạn: $\lim\limits_{x\to x_0}f(x)=\dfrac12$ và $\lim\limits_{x\to x_0}g(x)=-3$. Khi đó $\lim\limits_{x\to x_0}[f(x)-2g(x)]$ bằng:`,o:[R`$-\frac72$.`,R`$\frac{13}2$.`,R`$4$.`,R`$\frac72$.`],a:1,
 sol:R`$\frac12-2(-3)=\frac12+6=\frac{13}2$.`,rev:''},
{id:'dvt3-I-04',no:'Phần I – Câu 4',type:'mcq',lesson:'l7',lv:'TH',q:R`Tìm $\lim\limits_{x\to4^-}\dfrac{2x^2-5x}{x-4}$`,o:[R`$+\infty$.`,R`$-\infty$.`,R`$0$.`,R`$2$.`],a:1,
 sol:R`Khi $x\to4^-$: tử $\to12\gt0$, mẫu $\to0^-$ nên giới hạn là $-\infty$.`,rev:''},
{id:'dvt3-I-05',no:'Phần I – Câu 5',type:'mcq',lesson:'l8',lv:'NB',q:R`Hàm số nào sau đây liên tục trên $\mathbb R$?`,o:[R`$y=\cot x$.`,R`$y=\dfrac{2x-1}{x-1}$.`,R`$y=\dfrac{2x}{x^2+1}$.`,R`$y=\sqrt{x^3-x}$.`],a:2,
 sol:R`$\cot x$ không xác định tại $k\pi$; $\frac{2x-1}{x-1}$ không xác định tại $1$; $\sqrt{x^3-x}$ chỉ xác định khi $x^3-x\ge0$. $\frac{2x}{x^2+1}$ có mẫu luôn dương nên liên tục trên $\mathbb R$.`,rev:''},
{id:'dvt3-I-06',no:'Phần I – Câu 6',type:'mcq',lesson:'l8',lv:'NB',q:R`Hàm số $y=f(x)$ có đồ thị như hình dưới đây. Hàm số gián đoạn tại điểm`,fig:g3c6,o:[R`$x=1$.`,R`$x=3$.`,R`$x=0$.`,R`$x=2$.`],a:0,
 sol:R`Đồ thị đứt tại $x=1$: giới hạn bên trái khác giới hạn bên phải (nhảy từ khoảng $1$ lên $3$), nên hàm gián đoạn tại $x=1$.`,rev:'Đồ thị của hàm liên tục là một đường liền nét.'},
{id:'dvt3-I-07',no:'Phần I – Câu 7',type:'mcq',lesson:'l9',lv:'NB',q:R`Trong các khẳng định sau, khẳng định nào đúng?`,o:['Qua 2 điểm phân biệt có duy nhất một mặt phẳng.','Qua 3 điểm phân biệt bất kì có duy nhất một mặt phẳng.','Qua 4 điểm phân biệt bất kì có duy nhất một mặt phẳng.','Qua 3 điểm phân biệt không thẳng hàng có duy nhất một mặt phẳng.'],a:3,
 sol:'Tiên đề: qua ba điểm không thẳng hàng có một và chỉ một mặt phẳng. Các phương án còn lại thiếu điều kiện.',rev:''},
{id:'dvt3-I-08',no:'Phần I – Câu 8',type:'mcq',lesson:'l10',lv:'TH',q:'Trong các mệnh đề sau, mệnh đề nào đúng?',o:['Trong không gian, qua một điểm và một đường thẳng cho trước, có đúng một đường thẳng song song với đường thẳng đã cho.','Trong không gian, hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song nhau.','Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó đồng quy.','Hai đường thẳng song song thì không đồng phẳng và không có điểm chung.'],a:1,
 sol:'B là định lí về tính chất bắc cầu của song song. A sai khi điểm nằm trên đường thẳng; C sai vì ba giao tuyến có thể đôi một song song; D sai vì hai đường thẳng song song thì đồng phẳng.',rev:''},
{id:'dvt3-II-01',no:'Phần II – Câu 1',type:'tf',lesson:'l8',lv:'VD',q:R`Cho hàm số $f(x)=\begin{cases}-\dfrac x2&\text{khi }x\le1\\[2mm]\dfrac{x^2-3x+2}{x^2-1}&\text{khi }x\gt1\end{cases}$ và $g(x)=x^2-3x+1$.`,
 o:[R`Hàm số $g(x)$ gián đoạn tại điểm $x_0=1$.`,R`$f(1)=\dfrac12$.`,R`Hàm số $f(x)$ liên tục tại điểm $x_0=1$.`,R`Hàm số $y=f(x)-g(x)$ không liên tục tại điểm $x_0=1$.`],a:[false,false,true,false],
 sol:R`a) $g$ là đa thức nên liên tục ⇒ ✗. b) $f(1)=-\frac12$ ⇒ ✗. c) $\lim_{x\to1^-}f=-\frac12$; với $x\gt1$: $f(x)=\frac{(x-1)(x-2)}{(x-1)(x+1)}=\frac{x-2}{x+1}\to-\frac12$; bằng $f(1)$ ⇒ ✓. d) $f$ và $g$ cùng liên tục tại $1$ nên $f-g$ liên tục ⇒ ✗.`,rev:''},
{id:'dvt3-II-02',no:'Phần II – Câu 2',type:'tf',lesson:'l10',lv:'VDC',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông có cạnh bằng $5$ và tam giác $SAB$ đều. Gọi $M$ là điểm thuộc cạnh $BC$ sao cho $BM=2$.`,
 o:[R`$SA$ và $MD$ là hai đường thẳng cắt nhau.`,R`Đường thẳng $BC$ song song với mặt phẳng $(SAD)$.`,R`Đường thẳng $d$ đi qua điểm $M$ và song song với đường thẳng $AB$. Khi đó $d$ nằm trong mặt phẳng $(ABCD)$.`,R`Mặt phẳng $(\alpha)$ đi qua $M$ và song song mặt phẳng $(SAB)$. Khi đó, hình tạo bởi các đoạn giao tuyến của $(\alpha)$ với các mặt của hình chóp $S.ABCD$ là một hình thang cân.`],a:[false,true,true,true],
 fig:sp({A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],S:[.5,.3,1],M:[1,.4,0]},[['S','A'],['S','B'],['S','C'],['A','B'],['B','C']],[['S','D'],['A','D'],['C','D']],['M'],{M:[-3,12],S:[-3,-5],A:[-12,4],B:[-4,12],C:[5,8],D:[6,2]}),
 sol:R`a) $SA\cap(ABCD)=\{A\}$ và $A\notin MD$ nên $SA$, $MD$ chéo nhau ⇒ ✗. b) $BC\parallel AD\subset(SAD)$, $BC\not\subset(SAD)$ ⇒ ✓. c) $AB\subset(ABCD)$, $M\in(ABCD)$ nên đường thẳng qua $M$ song song $AB$ nằm trong $(ABCD)$ ⇒ ✓. d) Mặt cắt là tứ giác $MNPQ$ với $N\in AD$ ($MN\parallel AB$, $AN=BM=2$), $NP\parallel SA$, $MQ\parallel SB$, $PQ\parallel CD$. Khi đó $MN\parallel PQ$ và $MN=5\ne PQ=3$; $NP=\frac35SA=3=MQ=\frac35SB$ ($SA=SB=5$). Hình thang có hai cạnh bên bằng nhau và hai đáy không bằng nhau ⇒ hình thang cân ✓.`,rev:''},
{id:'dvt3-III-01',no:'Phần III – Câu 1',type:'short',lesson:'l7',lv:'VD',q:R`Tính $\lim\limits_{x\to1}\dfrac{\sqrt[3]{x+7}+2}{x-2}$. <i>(ký hiệu giới hạn đọc từ ảnh quét: $x\to1$)</i>`,a:-4,tol:0,
 sol:R`Thay $x=1$ vào (không phải dạng vô định): $\dfrac{\sqrt[3]8+2}{1-2}=\dfrac{4}{-1}=-4$.`,rev:'Nếu bản gốc ghi giá trị khác của $x_0$, đáp án phải kiểm tra lại với bản gốc.'},
{id:'dvt3-III-02',no:'Phần III – Câu 2',type:'short',lesson:'l7',lv:'VDC',q:R`Cho $a,b$ là các số thực thỏa mãn $\lim\limits_{x\to-\infty}\left(\sqrt{2025x^2+bx+1}+ax\right)=-\dfrac1{90}$. Tính $a+b$.`,a:46,tol:0,
 sol:R`Với $x\to-\infty$: $\sqrt{2025x^2+bx+1}=-x\sqrt{2025+\frac bx+\frac1{x^2}}=-45x-\frac b{90}+o(1)$. Do đó biểu thức $=(a-45)x-\frac b{90}+o(1)$. Giới hạn hữu hạn ⇒ $a=45$ và $-\frac b{90}=-\frac1{90}$ ⇒ $b=1$. Vậy $a+b=46$.`,rev:''}
];

/* ======================= ĐỀ 4 (phần có trong PDF: Câu 1–4) ======================= */
const D4=[
{id:'dvt4-I-01',no:'Phần I – Câu 1',type:'mcq',lesson:'l6',lv:'TH',q:R`Giá trị của giới hạn $L=\lim\dfrac{\sqrt{4n^2+3n-1}}{2n+5}$ bằng:`,o:['$2$','$1$',R`$\frac12$`,'$0$'],a:1,
 sol:R`Chia cho $n$: $\dfrac{\sqrt{4+\frac3n-\frac1{n^2}}}{2+\frac5n}\to\dfrac22=1$.`,rev:''},
{id:'dvt4-I-02',no:'Phần I – Câu 2',type:'mcq',lesson:'l7',lv:'TH',q:R`Cho hàm số $y=f(x)$ có đồ thị như hình vẽ dưới đây. Có bao nhiêu mệnh đề đúng trong các mệnh đề dưới đây?<br>(I) $\lim\limits_{x\to+\infty}f(x)=0$ &nbsp; (II) $\lim\limits_{x\to-\infty}f(x)=1$ &nbsp; (III) $\lim\limits_{x\to1^-}f(x)=2$ &nbsp; (IV) $\lim\limits_{x\to2^+}f(x)=+\infty$`,fig:g4c2,o:['$3$','$1$','$2$','$4$'],a:2,
 sol:R`Từ đồ thị: tiệm cận ngang $y=0$ ở hai phía nên (I) ✓, (II) ✗ ($\lim_{x\to-\infty}f=0$). Tại $x=1$ nhánh trái đi xuống $-\infty$ nên (III) ✗. Nhánh phải của $x=2$ đi lên $+\infty$ nên (IV) ✓. Có $2$ mệnh đề đúng.`,rev:''},
{id:'dvt4-I-03',no:'Phần I – Câu 3',type:'mcq',lesson:'l7',lv:'NB',q:R`Giá trị của giới hạn $\lim\limits_{x\to1}\dfrac{3x}{2-x}$ bằng:`,o:[R`$+\infty$`,R`$-\infty$`,'$-3$','$3$'],a:3,
 sol:R`Thay $x=1$: $\dfrac{3}{2-1}=3$.`,rev:''},
{id:'dvt4-I-04',no:'Phần I – Câu 4',type:'mcq',lesson:'l6',lv:'TH',q:R`Tính giới hạn $\lim\left(\sqrt{n^2+6n}-n\right)$.`,o:['$0$','$3$','$6$',R`$+\infty$`],a:1,
 sol:R`Nhân liên hợp: $\dfrac{6n}{\sqrt{n^2+6n}+n}=\dfrac6{\sqrt{1+\frac6n}+1}\to3$.`,rev:''}
];
T11.exams.push(
 {id:'dvt-2',school:'THPT Dương Văn Thì',title:'Đề 2 – Tờ 2 (Câu 10–12, Phần II–IV)',src:'DVT tr.3',minutes:0,
  missing:'Tờ 1 của đề (Phần I Câu 1–9) không có trong PDF; Phần IV Câu 2 (2,5 điểm) bị cắt ở mép trang. Hình vẽ của Câu 12 dựng lại theo đề.',items:D2},
 {id:'dvt-3',school:'THPT Dương Văn Thì',title:'Đề 3 – Câu 1–8 và Phần II–III',src:'DVT tr.4–5',minutes:0,
  missing:'Phần I Câu 9–12 (đoạn đầu đề Câu 9 và Câu 10–12 bị cắt/không có trong ảnh); Phần IV (nếu có).',items:D3},
 {id:'dvt-4',school:'THPT Dương Văn Thì',title:'Đề 4 – Phần I Câu 1–4',src:'DVT tr.6',minutes:0,
  missing:'Từ Câu 5 trở đi (ảnh quét dừng ở hình A, B của Câu 5; phần còn lại nằm ở tờ không có trong PDF).',items:D4});
})();
