/* DH CENTER – Toán 11 HK1 – Ngân hàng câu hỏi v1.0.0
 * Nguồn đề: các PDF trong thư mục TOÁN 11 (VL = THPT VĨNH LỘC.pdf, VL2 = THPT VĨNH LỘC - BỘ 2.pdf, PL = THPT PHƯỚC LONG.pdf, DVT = THPT DƯƠNG VĂN THÌ.pdf).
 * Các PDF nguồn KHÔNG kèm đáp án (trừ vài dấu khoanh tay trong DVT). Đáp án + lời giải do DH CENTER tự giải và tự kiểm lại -> st:'AI' (chờ giáo viên duyệt).
 * Loại câu: mcq = 1 đáp án đúng (a = chỉ số 0..3); tf = 4 ý đúng/sai (a = [bool,bool,bool,bool]); short = trả lời ngắn (a = số, tol = sai số).
 * lv: NB nhận biết, TH thông hiểu, VD vận dụng, VDC vận dụng cao. */
window.T11 = window.T11 || {};
T11.questions = [];
(function(){const R=String.raw;
function A(lesson,lv,src,list){list.forEach((x,i)=>{
  const q=Object.assign({lesson,lv,src,type:'mcq',st:'AI'},x);
  q.id=lesson+'-'+String(T11.questions.filter(z=>z.lesson===lesson).length+1).padStart(2,'0');
  T11.questions.push(q);});}

/* ---------- L1 Công thức lượng giác ---------- */
A('l1','TH','VL tr.1',[
{q:R`Rút gọn biểu thức $\cos\left(x+\frac{\pi}{4}\right)-\cos\left(x-\frac{\pi}{4}\right)$ ta được`,o:[R`$\sqrt2\sin x$`,R`$-\sqrt2\sin x$`,R`$\sqrt2\cos x$`,R`$-\sqrt2\cos x$`],a:1,
 sol:R`Dùng $\cos a-\cos b=-2\sin\frac{a+b}2\sin\frac{a-b}2$ với $a=x+\frac\pi4$, $b=x-\frac\pi4$: $=-2\sin x\sin\frac\pi4=-2\cdot\frac{\sqrt2}2\sin x=-\sqrt2\sin x$.`,rev:'Công thức tổng thành tích của $\\cos a-\\cos b$.'},
{q:R`Rút gọn $\sin(a-17^\circ)\cos(a+13^\circ)-\sin(a+13^\circ)\cos(a-17^\circ)$ ta được`,o:[R`$\sin2a$`,R`$\cos2a$`,R`$-\frac12$`,R`$\frac12$`],a:2,
 sol:R`Có dạng $\sin A\cos B-\cos A\sin B=\sin(A-B)$ với $A=a-17^\circ,B=a+13^\circ$: $\sin(-30^\circ)=-\frac12$.`,rev:'Công thức cộng cho sin.'},
{q:R`Rút gọn $\cos(120^\circ-x)+\cos(120^\circ+x)-\cos x$ ta được`,o:[R`$0$`,R`$-\cos x$`,R`$-2\cos x$`,R`$\sin x-\cos x$`],a:2,
 sol:R`$\cos(120^\circ-x)+\cos(120^\circ+x)=2\cos120^\circ\cos x=-\cos x$. Trừ thêm $\cos x$ được $-2\cos x$.`,rev:'Tổng thành tích: $\\cos a+\\cos b$.'},
{q:R`Khẳng định nào dưới đây <b>SAI</b>?`,o:[R`$2\sin^2a=1-\cos2a$`,R`$\cos2a=2\cos a-1$`,R`$\sin2a=2\sin a\cos a$`,R`$\sin(a+b)=\sin a\cos b+\sin b\cos a$`],a:1,
 sol:R`Công thức đúng là $\cos2a=2\cos^2a-1$ (có bình phương). Ba mệnh đề còn lại đều đúng.`,rev:'Ba dạng của $\\cos2a$.'},
{q:R`Gọi $M=\tan x-\tan y$. Khi đó`,o:[R`$M=\tan(x-y)$`,R`$M=\dfrac{\sin(x+y)}{\cos x\cos y}$`,R`$M=\dfrac{\sin(x-y)}{\cos x\cos y}$`,R`$M=\dfrac{\tan x-\tan y}{1+\tan x\tan y}$`],a:2,
 sol:R`$\tan x-\tan y=\frac{\sin x}{\cos x}-\frac{\sin y}{\cos y}=\frac{\sin x\cos y-\cos x\sin y}{\cos x\cos y}=\frac{\sin(x-y)}{\cos x\cos y}$.`,rev:'Quy đồng và dùng công thức cộng.'},
{q:R`Gọi $M=\cos(a+b)\cos(a-b)-\sin(a+b)\sin(a-b)$. Khi đó`,o:[R`$M=1-2\cos^2a$`,R`$M=1-2\sin^2a$`,R`$M=\cos4a$`,R`$M=\sin4a$`],a:1,
 sol:R`Dạng $\cos A\cos B-\sin A\sin B=\cos(A+B)$ với $A+B=2a$: $M=\cos2a=1-2\sin^2a$.`,rev:'$\\cos2a=1-2\\sin^2a$.'},
{q:R`Biết $\sin\alpha=\frac{\sqrt3}2$ và $\frac\pi2<\alpha<\pi$. Giá trị của $P=\cos\left(2\alpha-\frac\pi3\right)$ là`,o:[R`$P=0$`,R`$P=-1$`,R`$P=\frac12$`,R`$P=-\frac{\sqrt3}2$`],a:1,
 sol:R`$\alpha\in(\frac\pi2;\pi)$ và $\sin\alpha=\frac{\sqrt3}2$ nên $\alpha=\frac{2\pi}3$. $P=\cos(\frac{4\pi}3-\frac\pi3)=\cos\pi=-1$.`,rev:'Xác định góc từ sin và khoảng.'},
{q:R`Nếu $\sin\alpha=\frac45$ thì giá trị của $\cos4\alpha$ là`,o:[R`$\frac{527}{625}$`,R`$-\frac{527}{625}$`,R`$\frac{524}{625}$`,R`$-\frac{524}{625}$`],a:1,
 sol:R`$\cos2\alpha=1-2\cdot\frac{16}{25}=-\frac7{25}$. $\cos4\alpha=2\cos^22\alpha-1=\frac{98}{625}-1=-\frac{527}{625}$.`,rev:'Nhân đôi hai lần.'},
{q:R`Biết $\sin x=\frac13$ và $90^\circ<x<180^\circ$. Giá trị của $\dfrac{1+\sin2x+\cos2x}{1+\sin2x-\cos2x}$ bằng`,o:[R`$2\sqrt2$`,R`$\frac1{2\sqrt2}$`,R`$-2\sqrt2$`,R`$\frac{-1}{2\sqrt2}$`],a:2,lv:'VD',
 sol:R`Tử $=2\cos x(\sin x+\cos x)$, mẫu $=2\sin x(\sin x+\cos x)$; biểu thức $=\cot x$. Với $x$ ở góc phần tư II: $\cos x=-\frac{2\sqrt2}3$, nên $\cot x=-2\sqrt2$.`,rev:'Xét dấu cos theo khoảng của $x$.'},
{q:R`Cho $\cos\alpha=\frac35$ với $-\frac\pi2<\alpha<0$. Giá trị của $\tan\left(\alpha+\frac\pi4\right)$ bằng`,o:[R`$7$`,R`$-7$`,R`$\frac17$`,R`$-\frac17$`],a:3,src:'VL2 tr.1',
 sol:R`$\sin\alpha=-\frac45$, $\tan\alpha=-\frac43$. $\tan(\alpha+\frac\pi4)=\frac{-\frac43+1}{1+\frac43}=\frac{-1/3}{7/3}=-\frac17$.`,rev:'Công thức cộng tan và dấu.'},
{q:R`Công thức nào sau đây <b>đúng</b>?`,o:[R`$\sin2a=2\sin a+2\cos a$`,R`$\sin^2a=\frac{1+\cos2a}2$`,R`$\sin^2a=\frac{1-\cos2a}2$`,R`$\cos^2a=\frac{1-\cos2a}2$`],a:2,lv:'NB',src:'VL2 tr.1',
 sol:R`Hạ bậc: $\sin^2a=\frac{1-\cos2a}2$ và $\cos^2a=\frac{1+\cos2a}2$.`,rev:'Công thức hạ bậc.'}
]);

/* ---------- L2 Phương trình lượng giác ---------- */
A('l2','NB','VL tr.1–3',[
{q:R`Tập nghiệm của phương trình $\sin x=-1$ là`,o:[R`$\{\frac\pi2+k2\pi\}$`,R`$\{-\frac\pi2+k\pi\}$`,R`$\{-\frac\pi2+k2\pi\}$`,R`$\{k\frac\pi2\}$`],a:2,sol:R`$\sin x=-1\iff x=-\frac\pi2+k2\pi$, $k\in\mathbb Z$.`,rev:'Trường hợp đặc biệt của sin.'},
{q:R`Phương trình $\sin2x=\frac12$ có tập nghiệm là`,o:[R`$\{\frac\pi{12}+k\pi,\ \frac{5\pi}{12}+k\pi\}$`,R`$\{\frac\pi6+k2\pi\}$`,R`$\{\frac\pi{12}+k\pi\}$`,R`$\{\frac\pi{18}+k\frac\pi2\}$`],a:0,lv:'TH',
 sol:R`$2x=\frac\pi6+k2\pi$ hoặc $2x=\frac{5\pi}6+k2\pi$, chia 2: $x=\frac\pi{12}+k\pi$ hoặc $x=\frac{5\pi}{12}+k\pi$.`,rev:'Hai họ nghiệm của sin và chia cả chu kỳ.'},
{q:R`Nghiệm của phương trình $\sin2x=1$ là`,o:[R`$x=\frac\pi4+k\pi$`,R`$x=\frac\pi4+k2\pi$`,R`$x=\frac{k\pi}2$`,R`$x=\frac\pi2+k2\pi$`],a:0,
 sol:R`$2x=\frac\pi2+k2\pi\Rightarrow x=\frac\pi4+k\pi$.`,rev:'Chia 2 cả chu kỳ.'},
{q:R`Nghiệm của phương trình lượng giác $\sin x=5$ là`,o:[R`$x\in\mathbb R$`,R`$x=\pm\arcsin5+k2\pi$`,R`$x=\arcsin5+k2\pi$ hoặc $x=\pi-\arcsin5+k2\pi$`,R`$x\in\varnothing$`],a:3,
 sol:R`$|\sin x|\le1<5$ nên phương trình vô nghiệm.`,rev:'Điều kiện $|m|\\le1$.'},
{q:R`Phương trình $2\cos x-1=0$ có một nghiệm là`,o:[R`$x=\frac\pi4$`,R`$x=\frac\pi6$`,R`$x=\frac\pi3$`,R`$x=\frac\pi2$`],a:2,
 sol:R`$\cos x=\frac12\Rightarrow x=\pm\frac\pi3+k2\pi$, một nghiệm là $\frac\pi3$.`,rev:'$\\cos\\frac\\pi3=\\frac12$.'},
{q:R`Nghiệm của phương trình $\cos x=-\frac12$ là`,o:[R`$x=\pm\frac{2\pi}3+k2\pi$`,R`$x=\pm\frac\pi6+k\pi$`,R`$x=\pm\frac\pi3+k2\pi$`,R`$x=\pm\frac\pi6+k2\pi$`],a:0,
 sol:R`$-\frac12=\cos\frac{2\pi}3\Rightarrow x=\pm\frac{2\pi}3+k2\pi$.`,rev:'Góc có cos bằng $-\\frac12$.'},
{q:R`Phương trình $\cos x=-\frac{\sqrt3}2$ có tập nghiệm là`,o:[R`$\{\pm\frac\pi6+k\pi\}$`,R`$\{\pm\frac{5\pi}6+k2\pi\}$`,R`$\{\pm\frac\pi3+k\pi\}$`,R`$\{\pm\frac\pi3+k2\pi\}$`],a:1,
 sol:R`$-\frac{\sqrt3}2=\cos\frac{5\pi}6$, nên $x=\pm\frac{5\pi}6+k2\pi$.`,rev:'$\\cos\\frac{5\\pi}6=-\\frac{\\sqrt3}2$.'},
{q:R`Tính $\alpha$ biết $\cos\alpha=1$:`,o:[R`$\alpha=k\pi$`,R`$\alpha=k2\pi$`,R`$\alpha=\frac\pi2+k2\pi$`,R`$\alpha=-\pi+k2\pi$`],a:1,
 sol:R`$\cos\alpha=1\iff\alpha=k2\pi$.`,rev:'Trường hợp đặc biệt của cos.'},
{q:R`Giải phương trình $\sqrt3\tan2x-3=0$.`,o:[R`$x=\frac\pi3+k\frac\pi2$`,R`$x=\frac\pi3+k\pi$`,R`$x=\frac\pi6+k\frac\pi2$`,R`$x=\frac\pi6+k\pi$`],a:2,lv:'TH',
 sol:R`$\tan2x=\sqrt3=\tan\frac\pi3\Rightarrow2x=\frac\pi3+k\pi\Rightarrow x=\frac\pi6+\frac{k\pi}2$.`,rev:'Chia $k\\pi$ cho 2.'},
{q:R`Phương trình nào sau đây có nghiệm?`,o:[R`$\cos x=-\frac32$`,R`$\sin x=\sqrt2$`,R`$\tan x=3$`,R`$\cos^2x-3=0$`],a:2,
 sol:R`$\tan x$ nhận mọi giá trị thực nên $\tan x=3$ có nghiệm. Các ý còn lại: $|\cos x|\le1$, $|\sin x|\le1$, $\cos^2x=3>1$ → vô nghiệm.`,rev:'Tập giá trị của sin, cos, tan.'},
{q:R`Phương trình $\tan(2x)=\tan80^\circ$ có nghiệm là`,o:[R`$x=80^\circ+k180^\circ$`,R`$x=40^\circ+k90^\circ$`,R`$x=40^\circ+k45^\circ$`,R`$x=40^\circ+k180^\circ$`],a:1,
 sol:R`$2x=80^\circ+k180^\circ\Rightarrow x=40^\circ+k90^\circ$.`,rev:'Chu kỳ của tan là $180^\\circ$.'},
{q:R`Nghiệm của phương trình $\tan2x+\sqrt3=0$ là`,o:[R`$x=\frac\pi6+k\pi$`,R`$x=-\frac\pi6+k\pi$`,R`$x=\frac\pi6+\frac{k\pi}2$`,R`$x=-\frac\pi6+\frac{k\pi}2$`],a:3,
 sol:R`$\tan2x=-\sqrt3=\tan(-\frac\pi3)\Rightarrow2x=-\frac\pi3+k\pi\Rightarrow x=-\frac\pi6+\frac{k\pi}2$.`,rev:'Giá trị tan đặc biệt.'},
{q:R`Tập nghiệm của phương trình $\tan x+1=0$ là`,o:[R`$\{-\frac\pi4+k2\pi\}$`,R`$\{\frac\pi4+k\pi\}$`,R`$\{-\frac\pi4+k\pi\}$`,R`$\{\frac\pi4+k2\pi\}$`],a:2,
 sol:R`$\tan x=-1\Rightarrow x=-\frac\pi4+k\pi$.`,rev:'Họ nghiệm của tan.'},
{q:R`Nghiệm của phương trình $\sqrt3\cot x-3=0$ là`,o:[R`$x=\frac\pi3+k2\pi$`,R`$x=\frac\pi3+k\pi$`,R`$x=\frac\pi6+k\pi$`,R`$x=\frac\pi6+k2\pi$`],a:2,
 sol:R`$\cot x=\sqrt3\Rightarrow x=\frac\pi6+k\pi$.`,rev:'$\\cot\\frac\\pi6=\\sqrt3$.'},
{q:R`Phương trình $\cot(x+45^\circ)=\frac{\sqrt3}3$ có nghiệm ($k\in\mathbb Z$) là`,o:[R`$15^\circ+k180^\circ$`,R`$30^\circ+k180^\circ$`,R`$45^\circ+k180^\circ$`,R`$60^\circ+k180^\circ$`],a:0,lv:'TH',
 sol:R`$\cot60^\circ=\frac{\sqrt3}3$ nên $x+45^\circ=60^\circ+k180^\circ\Rightarrow x=15^\circ+k180^\circ$.`,rev:'Đổi biến $u=x+45^\\circ$.'},
{q:R`Tập nghiệm của phương trình $\cot2x=0$ là`,o:[R`$\{\frac\pi4+k2\pi\}$`,R`$\{\frac\pi4+k\pi\}$`,R`$\{\frac\pi4+k\frac\pi2\}$`,R`$\{\frac\pi4+k4\pi\}$`],a:2,
 sol:R`$2x=\frac\pi2+k\pi\Rightarrow x=\frac\pi4+\frac{k\pi}2$.`,rev:'$\\cot u=0\\iff u=\\frac\\pi2+k\\pi$.'},
{q:R`Tất cả các nghiệm của phương trình $\cot x=\cot\alpha$ là`,o:[R`$x=\alpha+k2\pi$`,R`$x=\alpha+k\pi$`,R`$x=\pm\alpha+k2\pi$`,R`$x=\pm\alpha+k\pi$`],a:1,lv:'NB',
 sol:R`Chu kỳ của cot là $\pi$ và chỉ có một họ nghiệm: $x=\alpha+k\pi$.`,rev:'Họ nghiệm cot.'},
{q:R`Nghiệm của phương trình $2\sin\left(x-\frac\pi6\right)+1=0$ là`,o:[R`$\left[\begin{array}{l}x=\frac\pi3+k2\pi\\x=\frac{4\pi}3+k2\pi\end{array}\right.$`,R`$\left[\begin{array}{l}x=k\pi\\x=\frac{4\pi}3+k\pi\end{array}\right.$`,R`$\left[\begin{array}{l}x=k2\pi\\x=\frac{4\pi}3+k2\pi\end{array}\right.$`,R`$\left[\begin{array}{l}x=k2\pi\\x=\frac{2\pi}3+k2\pi\end{array}\right.$`],a:2,lv:'TH',src:'VL2 tr.1',
 sol:R`$\sin(x-\frac\pi6)=-\frac12$: $x-\frac\pi6=-\frac\pi6+k2\pi\Rightarrow x=k2\pi$; hoặc $x-\frac\pi6=\frac{7\pi}6+k2\pi\Rightarrow x=\frac{4\pi}3+k2\pi$.`,rev:'Hai họ nghiệm của sin.'}
]);

/* ---------- L3 Dãy số ---------- */
A('l3','NB','VL tr.3–4; VL2 tr.1',[
{q:R`Cho dãy số $(u_n)$ với $u_n=(-1)^{n+1}\sqrt{n+1}$. Mệnh đề nào đúng?`,o:[R`$u_8=3$`,R`$u_8=-3$`,R`$u_8=\sqrt8$`,R`$u_8=-\sqrt8$`],a:1,sol:R`$u_8=(-1)^9\sqrt9=-3$.`,rev:'Dấu của $(-1)^{n+1}$ khi $n$ chẵn.'},
{q:R`Cho dãy số $u_n=3+4n^2$. Khi đó $u_5$ bằng`,o:[R`$103$`,R`$23$`,R`$503$`,R`$-97$`],a:0,sol:R`$u_5=3+4\cdot25=103$.`,rev:'Thay $n=5$.'},
{q:R`Cho dãy số $u_n=4+3n^2$. Khi đó $u_6$ bằng`,o:[R`$112$`,R`$652$`,R`$22$`,R`$503$`],a:0,sol:R`$u_6=4+3\cdot36=112$.`,rev:'Thay $n=6$.'},
{q:R`Cho dãy số $(u_n)$ với $u_n=3^n$. Tính $u_{n+1}$.`,o:[R`$3^n+3$`,R`$3\cdot3^n$`,R`$3^n+1$`,R`$3(n+1)$`],a:1,sol:R`$u_{n+1}=3^{n+1}=3\cdot3^n$.`,rev:'Quy tắc lũy thừa.'},
{q:R`Cho dãy số $U_n=\dfrac{n-1}{n+2}$ $(n\in\mathbb N^*)$. Số hạng thứ 100 là`,o:[R`$\frac{33}{34}$`,R`$\frac{37}{34}$`,R`$\frac{39}{34}$`,R`$\frac{35}{34}$`],a:0,sol:R`$U_{100}=\frac{99}{102}=\frac{33}{34}$.`,rev:'Rút gọn phân số.'},
{q:R`Cho dãy số $\begin{cases}u_1=4\\u_{n+1}=u_n+n\end{cases}$. Năm số hạng đầu của dãy là`,o:[R`$4,5,6,7,8$`,R`$4,16,32,64,128$`,R`$4,6,9,13,18$`,R`$4,5,7,10,14$`],a:3,lv:'TH',sol:R`$u_2=4+1=5$; $u_3=5+2=7$; $u_4=7+3=10$; $u_5=10+4=14$.`,rev:'Dùng đúng $n$ trong truy hồi.'},
{q:R`Cho dãy số $(u_n)$ xác định bởi $u_1=3$, $u_{n+1}=u_n+n$ với mọi $n\in\mathbb N^*$. Giá trị $u_1+u_2+u_3$ bằng`,o:[R`$18$`,R`$13$`,R`$15$`,R`$16$`],a:1,lv:'TH',sol:R`$u_2=3+1=4$, $u_3=4+2=6$. Tổng $3+4+6=13$.`,rev:'Tính lần lượt.'},
{q:R`Cho dãy số $u_n=\dfrac{n^2+1}{2n+1}$. Số $\dfrac{37}{13}$ là số hạng thứ bao nhiêu?`,o:[R`$8$`,R`$6$`,R`$5$`,R`$7$`],a:1,lv:'TH',sol:R`$13n^2+13=74n+37\iff13n^2-74n-24=0$, $\Delta=82^2$, $n=\frac{74+82}{26}=6$.`,rev:'Giải phương trình bậc hai, loại nghiệm âm.'},
{q:R`Cho dãy số $(u_n)$ xác định bởi $u_1=3$ và $u_{n+1}=2u_n-n$ với mọi $n\ge1$. Số hạng $u_5$ bằng`,o:[R`$22$`,R`$24$`,R`$20$`,R`$26$`],a:0,lv:'TH',src:'VL2 tr.1',sol:R`$u_2=5$, $u_3=8$, $u_4=13$, $u_5=22$.`,rev:'Truy hồi từng bước.'},
{type:'tf',lv:'TH',src:'VL2 tr.2',q:R`Cho dãy số $(u_n)$ với $u_n=\dfrac{2n-1}{n+1}$.`,o:[R`$u_3=\frac54$.`,R`Dãy số $(u_n)$ là dãy số tăng.`,R`$u_n<2$ với mọi $n\in\mathbb N^*$.`,R`Tồn tại số nguyên dương $n$ để $u_n=2$.`],a:[true,true,true,false],
 sol:R`a) $u_3=\frac{5}{4}$ ✓. b) $u_n=2-\frac3{n+1}$ tăng theo $n$ ✓. c) $u_n=2-\frac3{n+1}<2$ ✓. d) $u_n=2\iff\frac3{n+1}=0$, vô nghiệm → sai.`,rev:'Viết lại $u_n=2-\\frac3{n+1}$.'}
]);

/* ---------- L4 Cấp số cộng ---------- */
A('l4','NB','VL tr.4; VL2 tr.1–2',[
{q:R`Cho cấp số cộng $(u_n)$ có $u_1=4$, $u_2=1$. Giá trị của $u_{10}$ bằng`,o:[R`$-31$`,R`$-23$`,R`$-20$`,R`$15$`],a:1,sol:R`$d=1-4=-3$. $u_{10}=4+9\cdot(-3)=-23$.`,rev:'$u_n=u_1+(n-1)d$.'},
{q:R`Cho cấp số cộng $(u_n)$ có $u_1=-0{,}1$; $d=0{,}1$. Số hạng thứ 7 là`,o:[R`$1{,}6$`,R`$6$`,R`$0{,}5$`,R`$0{,}6$`],a:2,sol:R`$u_7=-0{,}1+6\cdot0{,}1=0{,}5$.`,rev:'$u_7=u_1+6d$.'},
{q:R`Cho cấp số cộng $(u_n)$ với $u_n=3-2n$. Tổng $S_{60}$ bằng`,o:[R`$-6960$`,R`$-117$`,R`đáp án khác`,R`$-116$`],a:2,lv:'TH',sol:R`$u_1=1$, $u_{60}=-117$. $S_{60}=\frac{60(1-117)}2=-3480$, không có trong A, B, D → chọn "đáp án khác".`,rev:'$S_n=\\frac{n(u_1+u_n)}2$.'},
{q:R`Cho cấp số cộng $(u_n)$ thỏa mãn $u_1=4$, $u_3=10$. Công sai bằng`,o:[R`$6$`,R`$-6$`,R`$3$`,R`$-3$`],a:2,sol:R`$u_3=u_1+2d\Rightarrow10=4+2d\Rightarrow d=3$.`,rev:'$u_3=u_1+2d$.'},
{q:R`Cho cấp số cộng có $u_1=-3$, $d=4$. Khẳng định nào đúng?`,o:[R`$u_5=15$`,R`$u_4=8$`,R`$u_3=5$`,R`$u_2=2$`],a:2,sol:R`$u_2=1$, $u_3=5$, $u_4=9$, $u_5=13$. Chỉ $u_3=5$ đúng.`,rev:'Tính từng số hạng.'},
{q:R`Cho cấp số cộng $(u_n)$ có $u_1=1$, $d=4$. Tìm $u_{12}$.`,o:[R`$31$`,R`$13$`,R`$45$`,R`$17$`],a:2,sol:R`$u_{12}=1+11\cdot4=45$.`,rev:'$u_n=u_1+(n-1)d$.'},
{q:R`Cho cấp số cộng $(u_n)$ có $u_1=2$, $d=3$. Số hạng thứ 7 là`,o:[R`$20$`,R`$21$`,R`$19$`,R`$23$`],a:0,sol:R`$u_7=2+6\cdot3=20$.`,rev:'$u_7=u_1+6d$.'},
{q:R`Cho cấp số cộng $(u_n)$ có $u_1=-5$ và $d=3$. Số $100$ là số hạng thứ mấy?`,o:[R`$15$`,R`$20$`,R`$35$`,R`$36$`],a:3,lv:'TH',sol:R`$-5+3(n-1)=100\Rightarrow n-1=35\Rightarrow n=36$.`,rev:'Giải $u_n=100$.'},
{q:R`Cho cấp số cộng $(u_n)$ với $u_5=11$ và $u_6=14$. Công sai bằng`,o:[R`$-6$`,R`$3$`,R`$12$`,R`$6$`],a:1,sol:R`$d=u_6-u_5=3$.`,rev:'Hiệu hai số hạng liên tiếp.'},
{q:R`Cho cấp số cộng $(u_n)$ có $u_4=10$. Tổng $7$ số hạng đầu của cấp số cộng đó bằng`,o:[R`$70$`,R`$60$`,R`$140$`,R`$80$`],a:0,lv:'TH',src:'VL2 tr.1',sol:R`$S_7=\frac{7(u_1+u_7)}2=\frac{7\cdot2u_4}2=7u_4=70$ (vì $u_1+u_7=2u_4$).`,rev:'Tính chất $u_1+u_7=2u_4$.'},
{type:'short',lv:'VD',src:'VL2 tr.2',q:R`Một đội công nhân làm đường: ngày đầu làm được $40$ m, mỗi ngày sau làm nhiều hơn ngày ngay trước đó $5$ m. Hỏi sau $12$ ngày, đội làm được tất cả bao nhiêu mét đường?`,a:810,tol:0,
 sol:R`CSC $u_1=40,d=5$: $S_{12}=\frac{12[2\cdot40+11\cdot5]}2=6\cdot135=810$ (m).`,rev:'Công thức $S_n$ của CSC.'}
]);

/* ---------- L5 Cấp số nhân ---------- */
A('l5','NB','PL tr.1; VL tr.4; VL2 tr.1–2; VL tr.16',[
{q:R`Trong các dãy số sau, dãy số nào là cấp số nhân?`,o:[R`$128;-64;32;-16;8$`,R`$\sqrt2;2;2\sqrt2;4;8$`,R`$5;6;7;8;9$`,R`$15;5;1;\frac15;\frac1{25}$`],a:0,src:'PL tr.1',lv:'TH',
 sol:R`A: tỉ số liên tiếp luôn bằng $-\frac12$ → là CSN. B: $\frac2{\sqrt2}=\sqrt2$, $\frac{2\sqrt2}2=\sqrt2$, nhưng $\frac4{2\sqrt2}=\sqrt2$, $\frac84=2$ → không đều. C: là CSC. D: $15\to5$ ($q=\frac13$), $5\to1$ ($q=\frac15$) → không đều.`,rev:'Kiểm tra tỉ số các số hạng liên tiếp.'},
{q:R`Tính tổng $S=9+3+1+\frac13+\frac19+\cdots+\frac1{3^{n-3}}+\cdots$`,o:[R`$S=\frac{27}2$`,R`$S=14$`,R`$S=16$`,R`$S=15$`],a:0,src:'PL tr.1',lv:'TH',sol:R`CSN lùi vô hạn: $u_1=9$, $q=\frac13$. $S=\frac9{1-1/3}=\frac{27}2$.`,rev:'$S=\\frac{u_1}{1-q}$ khi $|q|<1$.'},
{q:R`Tìm $x$ để ba số $1+x;\ 9+x;\ 33+x$ theo thứ tự đó lập thành một cấp số nhân.`,o:[R`$x=1$`,R`$x=3$`,R`$x=7$`,R`$x=3;\ x=7$`],a:1,src:'PL tr.1',lv:'TH',sol:R`$(9+x)^2=(1+x)(33+x)\iff16x=48\iff x=3$. Ba số: $4,12,36$ ($q=3$).`,rev:'Tính chất $b^2=ac$.'},
{q:R`Cho cấp số nhân $(u_n)$ với $u_1=2$, $q=4$. Tổng của $5$ số hạng đầu tiên là`,o:[R`$\frac{1023}2$`,R`$1364$`,R`$\frac{341}2$`,R`$682$`],a:3,src:'PL tr.1',sol:R`$S_5=2\cdot\frac{4^5-1}{4-1}=2\cdot\frac{1023}3=682$.`,rev:'Công thức $S_n$ của CSN.'},
{q:R`Cho cấp số nhân $(U_n)$ có $U_1=\frac12$, $U_2=16$. Công bội $q$ là`,o:[R`$64$`,R`$8$`,R`$4$`,R`$32$`],a:3,sol:R`$q=\frac{16}{1/2}=32$.`,rev:'$q=u_2/u_1$.'},
{q:R`Cho cấp số nhân $(u_n)$ thỏa mãn $u_1=3$, $u_5=48$. Công bội của cấp số nhân bằng`,o:[R`$16$`,R`$-2$`,R`$2$`,R`$\pm2$`],a:3,lv:'TH',sol:R`$u_5=u_1q^4\Rightarrow q^4=16\Rightarrow q=\pm2$ (cả hai đều thỏa vì đề không cho thêm điều kiện).`,rev:'Mũ chẵn → hai giá trị.'},
{q:R`Cho cấp số nhân $(u_n)$ với $u_1=-4$ và $q=5$. Tính $u_4$.`,o:[R`$600$`,R`$-500$`,R`$200$`,R`$800$`],a:1,sol:R`$u_4=-4\cdot5^3=-500$.`,rev:'$u_4=u_1q^3$.'},
{q:R`Cho cấp số nhân $(u_n)$ có $u_2=-6$ và $u_6=-486$. Tìm công bội $q$, biết $u_3>0$.`,o:[R`$q=-3$`,R`$q=-\frac13$`,R`$q=\frac13$`,R`$q=3$`],a:0,lv:'TH',sol:R`$q^4=81\Rightarrow q=\pm3$. $u_3=u_2q>0$ và $u_2<0$ ⇒ $q<0$ ⇒ $q=-3$.`,rev:'Dùng điều kiện dấu chọn $q$.'},
{q:R`Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1=81$ và công bội $q=\frac13$. Tổng $4$ số hạng đầu của cấp số nhân đó bằng`,o:[R`$117$`,R`$120$`,R`$40$`,R`$121$`],a:1,src:'VL2 tr.1',sol:R`$S_4=81\cdot\frac{1-(1/3)^4}{1-1/3}=81\cdot\frac{80/81}{2/3}=120$.`,rev:'$S_n=u_1\\frac{1-q^n}{1-q}$.'},
{type:'tf',lv:'VD',src:'VL tr.16',q:R`Cho cấp số nhân $(u_n)$ biết $u_1+u_2+u_3=168$ và $u_4+u_5+u_6=21$. Khi đó:`,o:[R`Số hạng $u_1=90$.`,R`Công bội của cấp số nhân bằng $2$.`,R`Số $24$ là số hạng thứ $3$ của cấp số nhân.`,R`Tổng của $10$ số hạng đầu bằng $\frac{3069}{16}$.`],a:[false,false,true,true],
 sol:R`$u_4+u_5+u_6=q^3(u_1+u_2+u_3)\Rightarrow q^3=\frac1{8}\Rightarrow q=\frac12$. $u_1(1+\frac12+\frac14)=168\Rightarrow u_1=96$. a) sai; b) sai ($q=\frac12$); c) $u_3=96\cdot\frac14=24$ đúng; d) $S_{10}=96\cdot\frac{1-2^{-10}}{1/2}=192\cdot\frac{1023}{1024}=\frac{3069}{16}$ đúng.`,rev:'Tỉ số hai nhóm số hạng = $q^3$.'},
{type:'tf',lv:'TH',src:'VL tr.16',q:R`Cho các dãy số $a_n=n^2+n+1$; $b_n=(n+2)\cdot3^n$; $\begin{cases}c_1=2\\c_{n+1}=\frac6{c_n}\end{cases}$; $d_n=(-4)^{2n+1}$. Các mệnh đề sau đúng hay sai?`,o:[R`$(a_n)$ không phải là cấp số nhân.`,R`$(b_n)$ không phải là cấp số nhân.`,R`$(c_n)$ là một cấp số nhân.`,R`$(d_n)$ là một cấp số nhân.`],a:[true,true,false,true],
 sol:R`a) $a_1=3,a_2=7,a_3=13$: $\frac73\ne\frac{13}7$ ✓. b) $b_1=9,b_2=36,b_3=135$: $\frac{36}9=4\ne\frac{135}{36}$ ✓. c) $c_1=2,c_2=3,c_3=2,c_4=3$: $\frac32\ne\frac23$ → không phải CSN (sai). d) $d_n=-4\cdot16^n$: $\frac{d_{n+1}}{d_n}=16$ → CSN ✓.`,rev:'So sánh các tỉ số.'},
{type:'short',lv:'VD',src:'VL2 tr.2',q:R`Cho cấp số nhân $(u_n)$ thỏa mãn $\begin{cases}u_1+u_3=10\\u_2+u_4=-30\end{cases}$. Tính tổng $5$ số hạng đầu $S_5$.`,a:61,tol:0,
 sol:R`$u_2+u_4=q(u_1+u_3)\Rightarrow q=-3$. $u_1(1+q^2)=10\Rightarrow u_1=1$. $S_5=\frac{1-(-3)^5}{1-(-3)}=\frac{244}4=61$.`,rev:'$u_2+u_4=q(u_1+u_3)$.'},
{type:'short',lv:'VD',src:'VL2 tr.2',q:R`Một đàn cá có $2000$ con. Mỗi năm số lượng cá của đàn tăng $15\%$ so với năm ngay trước. Hỏi sau $2$ năm, đàn cá có bao nhiêu con?`,a:2645,tol:0,
 sol:R`CSN với $q=1{,}15$: $2000\cdot1{,}15^2=2000\cdot1{,}3225=2645$ (con).`,rev:'Tăng $p\\%$ ⇒ nhân $1+\\frac p{100}$.'}
]);

/* ---------- L6 Giới hạn dãy số ---------- */
A('l6','NB','PL tr.1; VL tr.4–6; VL2 tr.1; VL tr.16',[
{q:R`Giá trị của giới hạn $\lim\dfrac{3n^2-2}{-n^2+n+1}$ là`,o:[R`$-\frac34$`,R`$-\infty$`,R`$0$`,R`$-3$`],a:3,src:'PL tr.1',sol:R`Chia cho $n^2$: $\frac{3-2/n^2}{-1+1/n+1/n^2}\to\frac3{-1}=-3$.`,rev:'Bậc tử = bậc mẫu.'},
{q:R`Giá trị của giới hạn $\lim\dfrac{-3}{4n^2-2n+1}$ là`,o:[R`$-\frac34$`,R`$-\infty$`,R`$0$`,R`$-1$`],a:2,sol:R`Mẫu $\to+\infty$, tử là hằng số ⇒ giới hạn bằng $0$.`,rev:'Hằng số chia vô cực.'},
{q:R`Giá trị của giới hạn $\lim\dfrac{3n^3-2n+1}{4n^4+2n+1}$ là`,o:[R`$+\infty$`,R`$0$`,R`$\frac27$`,R`$\frac34$`],a:1,sol:R`Bậc tử $3<$ bậc mẫu $4$ ⇒ giới hạn $0$.`,rev:'So sánh bậc.'},
{q:R`Cho $u_n=\frac1{n+1}$ và $v_n=\frac2{n+2}$. Khi đó $\lim\frac{v_n}{u_n}$ bằng`,o:[R`$1$`,R`$2$`,R`$0$`,R`$3$`],a:1,sol:R`$\frac{v_n}{u_n}=\frac{2(n+1)}{n+2}=\frac{2+2/n}{1+2/n}\to2$.`,rev:'Chia cho $n$.'},
{q:R`Cho $u_n=\dfrac{an+4}{5n+3}$ ($a$ là tham số thực). Để dãy có giới hạn bằng $2$, giá trị của $a$ là`,o:[R`$a=10$`,R`$a=8$`,R`$a=6$`,R`$a=4$`],a:0,sol:R`$\lim u_n=\frac a5=2\Rightarrow a=10$.`,rev:'Tỉ số hệ số $n$.'},
{q:R`Tính $\lim\dfrac{\sqrt{9n^2+1}}{2n+3}$.`,o:[R`$\frac12$`,R`$3$`,R`$\frac23$`,R`$\frac32$`],a:3,src:'VL2 tr.1',sol:R`Chia cho $n$: $\frac{\sqrt{9+1/n^2}}{2+3/n}\to\frac32$.`,rev:'$\\sqrt{n^2}=n$.'},
{q:R`Kết quả của giới hạn $\lim\dfrac{\pi^n+3^n+2^{2n}}{3\pi^n-3^n+2^{2n+2}}$ là`,o:[R`$1$`,R`$\frac13$`,R`$+\infty$`,R`$\frac14$`],a:3,lv:'TH',sol:R`$2^{2n}=4^n$, $2^{2n+2}=4\cdot4^n$. Cơ số lớn nhất là $4$ (vì $\pi<4$). Chia cho $4^n$: $\frac{(\pi/4)^n+(3/4)^n+1}{3(\pi/4)^n-(3/4)^n+4}\to\frac14$.`,rev:'Chia cho cơ số lớn nhất.'},
{q:R`Giá trị của giới hạn $\lim\left(\sqrt[3]{n^3-2n^2}-n\right)$ bằng`,o:[R`$\frac13$`,R`$-\frac23$`,R`$0$`,R`$1$`],a:1,lv:'VD',sol:R`Đặt $A=\sqrt[3]{n^3-2n^2}$. $A-n=\frac{A^3-n^3}{A^2+An+n^2}=\frac{-2n^2}{A^2+An+n^2}$. Chia cho $n^2$: $\frac{-2}{(A/n)^2+A/n+1}\to\frac{-2}{3}$ vì $A/n\to1$.`,rev:'Liên hợp căn bậc ba.'},
{q:R`Giá trị của giới hạn $\lim\left(\sqrt{n^2+2n}-\sqrt{n^2-2n}\right)$ là`,o:[R`$1$`,R`$2$`,R`$4$`,R`$+\infty$`],a:1,lv:'TH',sol:R`$=\lim\frac{4n}{\sqrt{n^2+2n}+\sqrt{n^2-2n}}=\lim\frac4{\sqrt{1+2/n}+\sqrt{1-2/n}}=2$.`,rev:'Nhân liên hợp.'},
{q:R`Giá trị của giới hạn $\lim\left(\sqrt{2n^2-n+1}-\sqrt{2n^2-3n+2}\right)$ là`,o:[R`$0$`,R`$\frac{\sqrt2}2$`,R`$-\infty$`,R`$+\infty$`],a:1,lv:'TH',sol:R`$=\lim\frac{(2n^2-n+1)-(2n^2-3n+2)}{\sqrt{\cdot}+\sqrt{\cdot}}=\lim\frac{2n-1}{\sqrt{2n^2-n+1}+\sqrt{2n^2-3n+2}}=\frac2{2\sqrt2}=\frac{\sqrt2}2$.`,rev:'Liên hợp, chia cho $n$.'},
{q:R`Giá trị của giới hạn $\lim\left(\sqrt{n^2+2n-1}-\sqrt{2n^2+n}\right)$ là`,o:[R`$-1$`,R`$1-\sqrt2$`,R`$-\infty$`,R`$+\infty$`],a:2,lv:'VD',sol:R`Rút $n$: $\sqrt{n^2+2n-1}-\sqrt{2n^2+n}=n\left(\sqrt{1+\frac2n-\frac1{n^2}}-\sqrt{2+\frac1n}\right)$. Trong ngoặc $\to1-\sqrt2<0$, nhân $n\to+\infty$ ⇒ $-\infty$.`,rev:'Hai căn hệ số khác nhau → ra vô cực.'},
{q:R`Cho $u_n=\sqrt{n^2+an+5}-\sqrt{n^2+1}$ ($a$ là tham số thực). Tìm $a$ để $\lim u_n=-1$.`,o:[R`$3$`,R`$2$`,R`$-2$`,R`$-3$`],a:2,lv:'VD',sol:R`$u_n=\frac{an+4}{\sqrt{n^2+an+5}+\sqrt{n^2+1}}\to\frac a2$. $\frac a2=-1\Rightarrow a=-2$.`,rev:'Liên hợp rồi chia cho $n$.'},
{q:R`Có bao nhiêu giá trị của $a$ để $\lim\left(\sqrt{n^2+a^2n}-\sqrt{n^2+(a+2)n+1}\right)=0$?`,o:[R`$0$`,R`$2$`,R`$1$`,R`$3$`],a:1,lv:'VDC',sol:R`Liên hợp: tử $=a^2n-(a+2)n-1=(a^2-a-2)n-1$; mẫu $\sim2n$. Giới hạn $=\frac{a^2-a-2}2=0\iff a=2$ hoặc $a=-1$. Có $2$ giá trị.`,rev:'Hệ số của $n$ ở tử phải bằng 0.'},
{q:R`Có bao nhiêu giá trị nguyên của $a$ thỏa $\lim\left(\sqrt{n^2-8n}-n+a^2\right)=0$?`,o:[R`$0$`,R`$2$`,R`$1$`,R`Vô số`],a:1,lv:'VDC',sol:R`$\sqrt{n^2-8n}-n=\frac{-8n}{\sqrt{n^2-8n}+n}\to-4$. Cần $-4+a^2=0\Rightarrow a=\pm2$: $2$ giá trị.`,rev:'Tách $\\sqrt{\\cdot}-n$ rồi liên hợp.'},
{q:R`Giá trị của giới hạn $\lim\dfrac{\sqrt{9n^2-n}-\sqrt{n+2}}{3n-2}$ là`,o:[R`$1$`,R`$0$`,R`$3$`,R`$+\infty$`],a:0,lv:'TH',sol:R`Chia tử và mẫu cho $n$: tử $\to3-0=3$, mẫu $\to3$ ⇒ $1$.`,rev:'$\\sqrt{n+2}/n\\to0$.'},
{q:R`Giá trị của giới hạn $\lim\dfrac1{\sqrt[3]{n^3+1}-n}$ là`,o:[R`$2$`,R`$0$`,R`$-\infty$`,R`$+\infty$`],a:3,lv:'VD',sol:R`$\sqrt[3]{n^3+1}-n=\frac1{A^2+An+n^2}\to0^+$ (dương, vô cùng bé) ⇒ nghịch đảo $\to+\infty$.`,rev:'Nghịch đảo của vô cùng bé dương.'},
{q:R`Kết quả của giới hạn $\lim\dfrac{2^{n+1}+3n+10}{3n^2-n+2}$ là`,o:[R`$+\infty$`,R`$\frac23$`,R`$\frac32$`,R`$-\infty$`],a:0,lv:'VD',sol:R`Hàm mũ $2^n$ tăng nhanh hơn mọi lũy thừa của $n$, nên tử "lớn hơn" mẫu rất nhiều ⇒ $+\infty$.`,rev:'So sánh tốc độ tăng: mũ > đa thức.'},
{q:R`Kết quả của giới hạn $\lim\sqrt{2\cdot3^n-n+2}$ là`,o:[R`$0$`,R`$2$`,R`$3$`,R`$+\infty$`],a:3,lv:'TH',sol:R`$2\cdot3^n-n+2\to+\infty$ nên căn cũng $\to+\infty$.`,rev:'$3^n$ át $n$.'},
{type:'tf',lv:'NB',src:'VL tr.16',q:R`Các mệnh đề sau đúng hay sai?`,o:[R`$\lim\left(\frac23\right)^n=0$`,R`$\lim\dfrac1{(\sqrt2)^n}=-\infty$`,R`$\lim\dfrac1{n^3}=0$`,R`$\lim4=0$`],a:[true,false,true,false],
 sol:R`a) $|q|<1$ ⇒ 0 ✓. b) $\sqrt2>1$ nên $\frac1{(\sqrt2)^n}=(\frac1{\sqrt2})^n\to0$, không phải $-\infty$ (sai). c) ✓. d) $\lim4=4$ (sai).`,rev:'Giới hạn cơ bản.'},
{type:'tf',lv:'NB',src:'VL tr.16',q:R`Các mệnh đề sau đúng hay sai?`,o:[R`$\lim(\sqrt3)^n=-\infty$`,R`$\lim\pi^n=0$`,R`$\lim(n^3+2n^2-4)=+\infty$`,R`$\lim(-n^4+5n^3-4n)=-\infty$`],a:[false,false,true,true],
 sol:R`a) $\sqrt3>1$ ⇒ $(\sqrt3)^n\to+\infty$ (sai). b) $\pi>1$ ⇒ $+\infty$ (sai). c) số hạng bậc cao nhất $n^3$ dương ⇒ $+\infty$ ✓. d) $-n^4$ ⇒ $-\infty$ ✓.`,rev:'Giới hạn $q^n$ và đa thức.'}
]);

/* ---------- L7 Giới hạn hàm số ---------- */
A('l7','NB','VL tr.6–7; PL tr.1; DVT tr.1; VL2 tr.1',[
{q:R`Giá trị của giới hạn $\lim_{x\to2}(3x^2+7x+11)$ là`,o:[R`$37$`,R`$38$`,R`$39$`,R`$40$`],a:0,sol:R`Thay $x=2$: $12+14+11=37$.`,rev:'Thay số trực tiếp.'},
{q:R`Giá trị của giới hạn $\lim_{x\to\sqrt3}|x^2-4|$ là`,o:[R`$0$`,R`$1$`,R`$2$`,R`$3$`],a:1,sol:R`Thay $x^2=3$: $|3-4|=1$.`,rev:'$|{-1}|=1$.'},
{q:R`Giá trị của giới hạn $\lim_{x\to-1}\dfrac{x^2-3}{x^3+2}$ là`,o:[R`$1$`,R`$-2$`,R`$2$`,R`$-\frac32$`],a:1,sol:R`Mẫu $\ne0$ tại $x=-1$: $\frac{1-3}{-1+2}=-2$.`,rev:'Thay số.'},
{q:R`Giá trị của giới hạn $\lim_{x\to-1}\dfrac{|x-1|}{x^4+x-3}$ là`,o:[R`$-\frac32$`,R`$\frac23$`,R`$\frac32$`,R`$-\frac23$`],a:3,sol:R`Tử $|{-1-1}|=2$; mẫu $1-1-3=-3$. Giới hạn $=-\frac23$.`,rev:'Thay số, giá trị tuyệt đối.'},
{q:R`Giá trị của giới hạn $\lim_{x\to3}\sqrt{\dfrac{9x^2-x}{(2x-1)(x^4-3)}}$ là`,o:[R`$\frac15$`,R`$\sqrt5$`,R`$\frac1{\sqrt5}$`,R`$5$`],a:2,lv:'TH',sol:R`Tử $9\cdot9-3=78$. Mẫu $(5)(81-3)=390$. $\frac{78}{390}=\frac15$ ⇒ căn $=\frac1{\sqrt5}$.`,rev:'Thay số rồi lấy căn.'},
{q:R`Tính $\lim_{x\to2}\dfrac{x^2-2x}{x^2-4}$.`,o:[R`$0$`,R`$\frac12$`,R`$2$`,R`$1$`],a:1,lv:'TH',src:'DVT tr.1',sol:R`$\frac{x(x-2)}{(x-2)(x+2)}=\frac x{x+2}\to\frac24=\frac12$.`,rev:'Dạng 0/0: phân tích nhân tử.'},
{q:R`Giá trị của $\lim_{x\to-2}\dfrac{2x^2+3x-2}{x^2-4}$ là`,o:[R`$\frac54$`,R`$-\frac54$`,R`$\frac14$`,R`$2$`],a:0,lv:'TH',src:'PL tr.1',sol:R`$\frac{(2x-1)(x+2)}{(x-2)(x+2)}=\frac{2x-1}{x-2}\to\frac{-5}{-4}=\frac54$.`,rev:'Phân tích $2x^2+3x-2$.'},
{q:R`Giá trị của giới hạn $\lim_{x\to+\infty}\left(\sqrt{x^2+1}+x\right)$ là`,o:[R`$0$`,R`$+\infty$`,R`$\sqrt2-1$`,R`$-\infty$`],a:1,lv:'TH',sol:R`Cả hai số hạng $\to+\infty$ và cùng dấu ⇒ tổng $\to+\infty$.`,rev:'Tổng hai số cùng $+\\infty$.'},
{q:R`Kết quả của giới hạn $\lim_{x\to2^+}\dfrac{\sqrt{x+2}}{\sqrt{x-2}}$ là`,o:[R`$-\infty$`,R`$+\infty$`,R`$-\frac{15}2$`,R`Không xác định`],a:1,lv:'TH',sol:R`Tử $\to2>0$; $x\to2^+$ nên $\sqrt{x-2}\to0^+$ ⇒ $+\infty$.`,rev:'Dạng $L/0^+$.'},
{q:R`Kết quả của giới hạn $\lim_{x\to+\infty}\dfrac{\sqrt{4x^2-2x+1}+2-x}{\sqrt{9x^2-3x}+2x}$ là`,o:[R`$-\frac15$`,R`$+\infty$`,R`$-\infty$`,R`$\frac15$`],a:3,lv:'VD',sol:R`Chia cho $x$ ($x>0$): tử $\to2-1=1$; mẫu $\to3+2=5$ ⇒ $\frac15$.`,rev:'Chia cho $x$.'},
{q:R`Kết quả của giới hạn $\lim_{x\to(-2)^+}\dfrac{|3x+6|}{x+2}$ là`,o:[R`$-\infty$`,R`$3$`,R`$+\infty$`,R`Không xác định`],a:1,lv:'TH',sol:R`$x>-2\Rightarrow3x+6>0\Rightarrow|3x+6|=3x+6=3(x+2)$ ⇒ biểu thức $=3$.`,rev:'Bỏ giá trị tuyệt đối theo dấu.'},
{q:R`Kết quả của giới hạn $\lim_{x\to2^-}\dfrac{|2-x|}{2x^2-5x+2}$ là`,o:[R`$-\infty$`,R`$+\infty$`,R`$-\frac13$`,R`$\frac13$`],a:2,lv:'VD',sol:R`$x<2\Rightarrow|2-x|=2-x$. $2x^2-5x+2=(2x-1)(x-2)$ ⇒ $\frac{2-x}{(2x-1)(x-2)}=-\frac1{2x-1}\to-\frac13$.`,rev:'Phân tích nhân tử, bỏ $|\\cdot|$.'},
{q:R`Kết quả của giới hạn $\lim_{x\to-3^+}\dfrac{x^2+13x+30}{\sqrt{(x+3)(x^2+5)}}$ là`,o:[R`$-2$`,R`$2$`,R`$0$`,R`$\frac2{\sqrt{15}}$`],a:2,lv:'VD',sol:R`$x^2+13x+30=(x+3)(x+10)$ ⇒ biểu thức $=\frac{\sqrt{x+3}\,(x+10)}{\sqrt{x^2+5}}\to0\cdot\frac7{\sqrt{14}}=0$.`,rev:'Đặt $\\sqrt{x+3}$ ra ngoài.'},
{q:R`Cho $g(x)=\dfrac{\sqrt{x^2+3x}}{2x+1}$. Tính $\lim_{x\to-\infty}[g(x)-1]$.`,o:[R`$-\frac12$`,R`$\frac32$`,R`$-\frac32$`,R`$\frac12$`],a:2,lv:'VD',src:'DVT tr.1',sol:R`Khi $x\to-\infty$: $\sqrt{x^2+3x}=-x\sqrt{1+3/x}$. $g(x)=\frac{-\sqrt{1+3/x}}{2+1/x}\to-\frac12$. Vậy giới hạn $=-\frac12-1=-\frac32$.`,rev:'$\\sqrt{x^2}=-x$ khi $x<0$.'},
{q:R`Giá trị của $\lim_{x\to3^-}\dfrac{x^2}{3-x}$ bằng`,o:[R`$3$`,R`$+\infty$`,R`$-\infty$`,R`$0$`],a:1,lv:'TH',src:'VL2 tr.1',sol:R`Tử $\to9>0$; $x<3$ nên $3-x\to0^+$ ⇒ $+\infty$.`,rev:'Xét dấu mẫu.'}
]);

/* ---------- L8 Hàm số liên tục ---------- */
A('l8','NB','DVT tr.1; VL2 tr.2',[
{q:R`Hàm số nào sau đây gián đoạn tại $x=1$?`,o:[R`$y=\frac2{x-1}$`,R`$y=\frac2{x^2+1}$`,R`$y=\sin x$`,R`$y=x^2-1$`],a:0,src:'DVT tr.1',sol:R`$y=\frac2{x-1}$ không xác định tại $x=1$ ⇒ gián đoạn. Ba hàm còn lại liên tục trên $\mathbb R$.`,rev:'Phân thức gián đoạn khi mẫu = 0.'},
{q:R`Cho $f(x)=\begin{cases}x^2+1&x>0\\x&x\le0\end{cases}$. Khẳng định nào <b>sai</b>?`,o:[R`$f(1)=2$`,R`$\lim_{x\to0^+}f(x)=1$`,R`$f(x)$ liên tục tại $x=-1$`,R`$f(x)$ liên tục tại $x=0$`],a:3,lv:'TH',src:'DVT tr.1',
 sol:R`$\lim_{x\to0^+}f=0^2+1=1$, $\lim_{x\to0^-}f=0$: khác nhau ⇒ gián đoạn tại $0$. Vậy D sai. A, B đúng; C đúng vì $f(x)=x$ liên tục quanh $-1$.`,rev:'Giới hạn trái = phải mới liên tục.'},
{type:'tf',lv:'TH',src:'VL2 tr.2',q:R`Cho hàm số $f(x)=\begin{cases}\dfrac{x^2-4}{x-2}&x<2\\ax+1&x\ge2\end{cases}$ ($a$ là tham số).`,o:[R`$\lim_{x\to2^-}f(x)=4$.`,R`$f(2)=2a+1$.`,R`Hàm số liên tục tại $x=2$ khi $a=2$.`,R`Khi $a=\frac32$ thì $f(4)=7$.`],a:[true,true,false,true],
 sol:R`a) $\frac{x^2-4}{x-2}=x+2\to4$ ✓. b) ✓. c) Liên tục khi $2a+1=4\Rightarrow a=\frac32$, không phải $2$ (sai). d) $f(4)=\frac32\cdot4+1=7$ ✓.`,rev:'Điều kiện: giới hạn trái = $f(2)$.'}
]);

/* ---------- L9 Điểm, đường, mặt phẳng ---------- */
A('l9','NB','VL tr.7–8',[
{q:R`Trong hình học không gian, cho trước một mặt phẳng $(P)$. Khẳng định nào đúng?`,o:[R`Điểm luôn phải thuộc $(P)$`,R`Điểm luôn không thuộc $(P)$`,R`Điểm vừa thuộc, đồng thời vừa không thuộc $(P)$`,R`Điểm có thể thuộc $(P)$, có thể không thuộc $(P)$`],a:3,sol:R`Một điểm bất kỳ trong không gian hoặc thuộc, hoặc không thuộc $(P)$ — không thể đồng thời cả hai.`,rev:'Điểm và mặt phẳng.'},
{q:R`Trong các khẳng định sau, khẳng định nào đúng?`,o:[R`Qua 2 điểm phân biệt có duy nhất một mặt phẳng`,R`Qua 3 điểm phân biệt bất kì có duy nhất một mặt phẳng`,R`Qua 3 điểm không thẳng hàng có duy nhất một mặt phẳng`,R`Qua 4 điểm phân biệt bất kì có duy nhất một mặt phẳng`],a:2,sol:R`Tiên đề: ba điểm không thẳng hàng xác định duy nhất một mặt phẳng. Ba điểm thẳng hàng cho vô số mặt phẳng; bốn điểm có thể không đồng phẳng.`,rev:'Điều kiện "không thẳng hàng".'},
{q:R`Cho 2 đường thẳng $a,b$ cắt nhau và không đi qua điểm $A$. Xác định được nhiều nhất bao nhiêu mặt phẳng bởi $a$, $b$ và $A$?`,o:[R`$1$`,R`$2$`,R`$3$`,R`$4$`],a:2,lv:'TH',sol:R`$mp(a,b)$, $mp(a,A)$, $mp(b,A)$: nhiều nhất $3$ mặt phẳng.`,rev:'Các cách xác định mặt phẳng.'},
{q:R`Một hình chóp có đáy là ngũ giác thì số mặt và số cạnh là`,o:[R`$5$ mặt, $5$ cạnh`,R`$6$ mặt, $5$ cạnh`,R`$6$ mặt, $10$ cạnh`,R`$5$ mặt, $10$ cạnh`],a:2,sol:R`Hình chóp đáy $n$-giác có $n+1$ mặt và $2n$ cạnh: $6$ mặt, $10$ cạnh.`,rev:'Đếm: 5 mặt bên + 1 đáy.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình thang $ABCD$ ($AD\parallel BC$). Gọi $M$ là trung điểm $CD$. Giao tuyến của $(MSB)$ và $(SAC)$ là`,o:[R`$SI$ ($I$ là giao điểm của $AC$ và $BM$)`,R`$SJ$ ($J$ là giao điểm của $AM$ và $BD$)`,R`$SO$ ($O$ là giao điểm của $AC$ và $BD$)`,R`$SP$ ($P$ là giao điểm của $AB$ và $CD$)`],a:0,lv:'TH',sol:R`$S$ là điểm chung. $I=AC\cap BM$ với $AC\subset(SAC)$, $BM\subset(MSB)$ ⇒ $I$ chung. Giao tuyến $SI$.`,rev:'Tìm điểm chung thứ hai.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là`,o:[R`$SO$`,R`$SC$`,R`$SD$`,R`$SA$`],a:0,sol:R`$S$ và $O=AC\cap BD$ là hai điểm chung ⇒ giao tuyến $SO$.`,rev:'Hai đường chéo cắt tại $O$.'},
{q:R`Cho bốn điểm $A,B,C,D$ không đồng phẳng. Gọi $M,N$ là trung điểm $AC$, $BC$. Trên $BD$ lấy $P$ sao cho $BP=2PD$. Giao điểm của đường thẳng $CD$ và mặt phẳng $(MNP)$ là giao điểm của`,o:[R`$CD$ và $NP$`,R`$CD$ và $MN$`,R`$CD$ và $MP$`,R`$NP$ và $AP$`],a:0,lv:'TH',sol:R`$N,P$ thuộc $(BCD)$ nên $NP\subset(MNP)\cap(BCD)$. Trong $(BCD)$, $NP$ cắt $CD$ (vì $\frac{BN}{BC}=\frac12\ne\frac{BP}{BD}=\frac23$) ⇒ giao điểm của $CD$ và $NP$ thuộc $(MNP)$.`,rev:'Dùng mặt phẳng phụ $(BCD)$.'},
{q:R`Trong mặt phẳng $(\alpha)$ cho tứ giác $ABCD$, điểm $E\notin(\alpha)$. Có bao nhiêu mặt phẳng tạo bởi ba trong năm điểm $A,B,C,D,E$?`,o:[R`$7$`,R`$8$`,R`$9$`,R`$6$`],a:0,lv:'TH',sol:R`Ba điểm trong $A,B,C,D$ cho cùng mặt phẳng $(\alpha)$: $1$. Mặt phẳng chứa $E$ và hai trong bốn điểm: $C_4^2=6$. Tổng $7$.`,rev:'Đếm tổ hợp.'},
{q:R`Cho tứ diện $ABCD$. Các cạnh $AC,BD,AB,CD,AD,BC$ có trung điểm lần lượt là $M,N,P,Q,R,S$. Bốn điểm nào sau đây <b>không</b> cùng thuộc một mặt phẳng?`,o:[R`$M,P,R,S$`,R`$M,N,P,Q$`,R`$M,R,S,N$`,R`$P,Q,R,S$`],a:0,lv:'VD',sol:R`Các đoạn $MN$, $PQ$, $RS$ cắt nhau tại trọng tâm $G$ của tứ diện và đều nhận $G$ làm trung điểm. Hai đoạn bất kỳ có chung trung điểm tạo thành hình bình hành ⇒ các nhóm $M,N,P,Q$; $M,R,S,N$; $P,Q,R,S$ đồng phẳng. Nhóm $M,P,R,S$ không có hai cặp như vậy ⇒ không đồng phẳng.`,rev:'Ba đoạn nối trung điểm các cặp cạnh đối đồng quy.'},
{q:R`Cho tứ diện $ABCD$. $G$ là trọng tâm tam giác $BCD$. Giao tuyến của $(ACD)$ và $(GAB)$ là`,o:[R`$AN$, $N$ là trung điểm $CD$`,R`$AM$, $M$ là trung điểm $AB$`,R`$AH$, $H$ là hình chiếu của $B$ trên $CD$`,R`$AK$, $K$ là hình chiếu của $C$ trên $BD$`],a:0,lv:'TH',sol:R`$A$ chung. $BG$ cắt $CD$ tại trung điểm $N$ ($G$ là trọng tâm), $N\in(ACD)$ và $N\in(GAB)$ ⇒ giao tuyến $AN$.`,rev:'$BG$ đi qua trung điểm $CD$.'},
{q:R`Cho hình chóp $S.ABC$. Gọi $M$ nằm trong tam giác $SAB$, $N$ thuộc đoạn $BC$. Giao tuyến của $(SMN)$ và $(ABC)$ là`,o:[R`$NA$`,R`$NE$ với $E=SM\cap AB$`,R`$NF$ với $F=SM\cap AC$`,R`$NK$ với $K$ nằm trong tam giác $ABC$`],a:1,lv:'TH',sol:R`$N$ là điểm chung. $SM\subset(SAB)$ cắt $AB$ tại $E$, $E\in(ABC)$ và $E\in(SMN)$ ⇒ giao tuyến $NE$.`,rev:'Kéo dài $SM$ cắt $AB$.'},
{q:R`Cho hình chóp $S.ABC$. Gọi $M$ là trung điểm $SA$; $N$ và $P$ lần lượt là điểm bất kì trên cạnh $SB$, $SC$ (không trùng trung điểm và đầu mút). Giao điểm của $MN$ với $(ABC)$ là`,o:[R`Giao điểm của $MN$ với $BC$`,R`Giao điểm của $MP$ với $BC$`,R`Giao điểm của $MN$ với $AB$`,R`Giao điểm của $MP$ với $AC$`],a:2,lv:'TH',sol:R`$MN\subset(SAB)$ và $(SAB)\cap(ABC)=AB$ ⇒ giao điểm là $MN\cap AB$.`,rev:'Mặt phẳng phụ $(SAB)$.'}
]);

/* ---------- L10 Quan hệ song song ---------- */
A('l10','NB','VL tr.7–9; PL tr.1; VL2 tr.2',[
{q:R`Chọn khẳng định đúng:`,o:[R`Hai đường thẳng không có điểm chung thì chéo nhau`,R`Hai đường thẳng phân biệt không cắt nhau thì song song`,R`Hai đường thẳng không cùng nằm trên một mặt phẳng thì chéo nhau`,R`Hai đường thẳng không có điểm chung thì song song với nhau`],a:2,sol:R`Định nghĩa: chéo nhau ⇔ không cùng thuộc một mặt phẳng. A, B, D sai vì "không có điểm chung" có thể là song song hoặc chéo nhau.`,rev:'Định nghĩa hai đường chéo nhau.'},
{q:R`Cho tứ diện $ABCD$. Khẳng định nào đúng?`,o:[R`$AB$ và $CD$ cắt nhau`,R`$AB$ và $CD$ chéo nhau`,R`$AB$ và $CD$ song song`,R`Tồn tại một mặt phẳng chứa $AB$ và $CD$`],a:1,sol:R`Bốn đỉnh tứ diện không đồng phẳng nên $AB$, $CD$ không cùng một mặt phẳng ⇒ chéo nhau.`,rev:'Cạnh đối tứ diện chéo nhau.'},
{q:R`Chọn khẳng định <b>sai</b>:`,o:[R`Hai đường chéo nhau thì không có điểm chung`,R`Hai đường thẳng không có điểm chung thì không chéo nhau`,R`Hai đường chéo nhau thì không cùng nằm trên bất kì mặt phẳng nào`,R`Hai đường thẳng có từ 2 điểm chung thì trùng nhau`],a:1,sol:R`B sai: hai đường không có điểm chung vẫn có thể chéo nhau. Các khẳng định khác đúng.`,rev:'"Không có điểm chung" chưa đủ để kết luận.'},
{q:R`Cho ba mặt phẳng phân biệt cắt nhau từng đôi một theo ba giao tuyến $d_1,d_2,d_3$, biết $d_1\parallel d_2$. Khẳng định nào đúng?`,o:[R`$d_1,d_3$ chéo nhau`,R`$d_1,d_3$ cắt nhau`,R`$d_1,d_3$ song song với nhau`,R`$d_1,d_3$ trùng nhau`],a:2,lv:'TH',sol:R`Định lí ba giao tuyến: nếu hai giao tuyến song song thì giao tuyến thứ ba song song với chúng.`,rev:'Định lí ba giao tuyến.'},
{q:R`Cho hai đường thẳng $a,b$ chéo nhau. Một đường thẳng $c$ song song với $a$. Khẳng định nào đúng?`,o:[R`$b$ và $c$ song song`,R`$b$ và $c$ chéo nhau hoặc cắt nhau`,R`$b$ và $c$ cắt nhau`,R`$b$ và $c$ chéo nhau`],a:1,lv:'TH',sol:R`Nếu $b\parallel c$ thì $a\parallel b$ — mâu thuẫn vì $a,b$ chéo nhau. Vậy $b,c$ không song song; có thể cắt nhau hoặc chéo nhau.`,rev:'Phản chứng.'},
{q:R`Cho hai đường thẳng phân biệt không có điểm chung cùng nằm trong một mặt phẳng thì hai đường thẳng đó`,o:[R`song song`,R`chéo nhau`,R`cắt nhau`,R`trùng nhau`],a:0,sol:R`Cùng nằm trong một mặt phẳng và không có điểm chung ⇒ song song.`,rev:'Đồng phẳng + không điểm chung.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $d$ là giao tuyến của $(SAD)$ và $(SBC)$. Mệnh đề đúng là`,o:[R`$d$ qua $S$ và song song với $BC$`,R`$d$ qua $S$ và song song với $AB$`,R`$d$ qua $S$ và song song với $DC$`,R`$d$ qua $S$ và song song với $BD$`],a:0,lv:'TH',sol:R`$AD\parallel BC$, $AD\subset(SAD)$, $BC\subset(SBC)$, $S$ chung ⇒ $d$ qua $S$ và $\parallel BC$.`,rev:'Hai mặt phẳng chứa hai đường song song.'},
{q:R`Cho hình chóp $S.ABC$. $M,N$ là trung điểm $SA,SC$; $P$ nằm trên cạnh $AB$ sao cho $AB=3AP$. $Q$ là giao điểm của $BC$ và $(MNP)$. Khi đó $BQ:CQ$ bằng`,o:[R`$1:1$`,R`$2:1$`,R`$3:1$`,R`$1:2$`],a:1,lv:'VD',sol:R`$MN\parallel AC$ nên $PQ\parallel AC$. Thalès: $\frac{BQ}{BC}=\frac{BP}{BA}=\frac23$ ⇒ $BQ:CQ=2:1$.`,rev:'Đường song song + Thalès.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. $M$ thuộc cạnh $SC$ sao cho $SM=3MC$; $N$ là giao điểm của $SD$ và $(MAB)$. Khi đó $CD$ và $MN$ là hai đường thẳng`,o:[R`song song`,R`chéo nhau`,R`cắt nhau`,R`trùng nhau`],a:0,lv:'VD',sol:R`$AB\parallel CD$, $AB\subset(MAB)$ nên $CD\parallel(MAB)$. $(MAB)\cap(SCD)=MN$ ⇒ $CD\parallel MN$.`,rev:'Đường song song mặt phẳng ⇒ giao tuyến song song.'},
{q:R`Cho các mệnh đề: (I) Hai đường thẳng song song thì đồng phẳng. (II) Hai đường thẳng không có điểm chung thì chéo nhau. (III) Hai đường thẳng chéo nhau thì không có điểm chung. (IV) Hai đường thẳng chéo nhau thì không đồng phẳng. Có bao nhiêu mệnh đề đúng?`,o:[R`$1$`,R`$3$`,R`$4$`,R`$2$`],a:1,lv:'TH',sol:R`(I) đúng; (II) sai (có thể song song); (III) đúng; (IV) đúng. Có $3$ mệnh đề đúng.`,rev:'Phân biệt chéo nhau và không điểm chung.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $M,N$ là trung điểm $SA,SC$. $d$ là giao tuyến của $(BMN)$ và $(ACD)$. Mệnh đề nào đúng?`,o:[R`$d$ qua $D$ và song song với $AC$`,R`$d$ qua $B$ và song song với $AC$`,R`$d$ qua hai điểm $A$ và $C$`,R`$d$ qua hai điểm $B$ và $D$`],a:1,lv:'VD',sol:R`$MN\parallel AC$; $B$ là điểm chung; $AC\subset(ACD)=(ABCD)$ ⇒ $d$ qua $B$ và song song $AC$.`,rev:'Đường trung bình $MN\\parallel AC$.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. $M$ là điểm trên cạnh $SC$ ($M\ne S,C$). $d$ là đường thẳng qua $S$, song song $AB$; $d'$ qua $S$, song song $AD$. Mệnh đề nào đúng?`,o:[R`$BM$ không cắt mặt phẳng $(SAD)$`,R`$BM$ cắt $(SAD)$ tại một điểm thuộc $SD$`,R`$BM$ cắt $(SAD)$ tại một điểm thuộc $d$`,R`$BM$ cắt $(SAD)$ tại một điểm thuộc $d'$`],a:3,lv:'VDC',sol:R`$BM\subset(SBC)$ và $(SBC)\cap(SAD)$ là đường thẳng qua $S$ song song $AD$ (và $BC$), chính là $d'$. $BM$ và $d'$ cùng nằm trong $(SBC)$, không song song (vì $M\ne C$) ⇒ cắt nhau tại một điểm thuộc $d'$, điểm này thuộc $(SAD)$.`,rev:'Mặt phẳng phụ $(SBC)$.'},
{q:R`Trong không gian, cho đường thẳng $a$ và mặt phẳng $(P)$. Có bao nhiêu vị trí tương đối giữa $a$ và $(P)$?`,o:[R`$1$`,R`$2$`,R`$3$`,R`$4$`],a:2,lv:'NB',sol:R`Ba vị trí: cắt nhau, song song, đường thẳng nằm trong mặt phẳng.`,rev:'Ba vị trí tương đối.'},
{q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $I,J,E,F$ lần lượt là trung điểm $SA,SB,SC,SD$. Đường thẳng nào sau đây <b>không</b> song song với $IJ$?`,o:[R`$AD$`,R`$DC$`,R`$EF$`,R`$AB$`],a:0,lv:'TH',src:'PL tr.1',sol:R`$IJ\parallel AB$ (đường trung bình $\triangle SAB$); $AB\parallel DC$; $EF\parallel DC$. Chỉ $AD$ không song song $IJ$.`,rev:'Đường trung bình + hình bình hành.'},
{type:'tf',lv:'TH',src:'VL2 tr.2',q:R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB\parallel CD$, $AB=2CD$. Gọi $I$ là trung điểm của $AB$.`,o:[R`Tứ giác $AICD$ là hình bình hành.`,R`Giao tuyến của $(SAB)$ và $(SCD)$ là đường thẳng đi qua $S$ và song song với $AD$.`,R`Mặt phẳng $(SCI)$ song song với mặt phẳng $(SAD)$.`,R`Đường thẳng $CI$ song song với mặt phẳng $(SAD)$.`],a:[true,false,false,true],
 sol:R`a) $AI=CD$, $AI\parallel CD$ ⇒ hình bình hành ✓. b) Giao tuyến qua $S$, song song $AB$ (và $CD$), không phải $AD$ ✗. c) Hai mặt phẳng có điểm chung $S$ nên không song song ✗. d) $CI\parallel AD\subset(SAD)$, $CI\not\subset(SAD)$ ⇒ $CI\parallel(SAD)$ ✓.`,rev:'Điều kiện đường thẳng song song mặt phẳng.'},
{type:'short',lv:'VDC',src:'VL2 tr.2',q:R`Cho tứ diện $ABCD$. Gọi $M$ là trung điểm $AB$; $P$ là điểm thuộc cạnh $BC$ sao cho $BP=2PC$; $N$ là điểm thuộc cạnh $CD$ sao cho $CN=3ND$. Mặt phẳng $(MNP)$ cắt cạnh $AD$ tại $Q$. Tính tỉ số $\dfrac{AQ}{QD}$.`,a:6,tol:0.0001,
 sol:R`Chọn gốc $A$, $\vec b=\overrightarrow{AB},\vec c=\overrightarrow{AC},\vec d=\overrightarrow{AD}$ (không đồng phẳng). $M=\frac{\vec b}2$; $P=\frac{\vec b}3+\frac{2\vec c}3$; $N=\frac{\vec c}4+\frac{3\vec d}4$; $Q=t\vec d$. $Q\in(MNP)\iff Q=M+\alpha(P-M)+\beta(N-M)$. Hệ số $\vec c$: $\frac{2\alpha}3+\frac\beta4=0$; hệ số $\vec b$: $\frac12-\frac\alpha6-\frac\beta2=0$ ⇒ $\alpha=-\frac37,\beta=\frac87$. Hệ số $\vec d$: $t=\frac34\beta=\frac67$ ⇒ $\frac{AQ}{QD}=\frac{6/7}{1/7}=6$.`,rev:'Phương pháp vectơ hoặc định lí Menelaus.'},
{type:'short',lv:'VDC',src:'VL2 tr.2',q:R`Cho hình hộp $ABCD.A'B'C'D'$. Có bao nhiêu đường thẳng đi qua hai trong tám đỉnh của hình hộp và song song với mặt phẳng $(A'BC')$?`,a:3,tol:0,
 sol:R`Chọn hệ tọa độ: $A(0,0,0),B(1,0,0),D(0,1,0),A'(0,0,1)$. Mặt phẳng $(A'BC')$: $x-y+z=1$. Giá trị $f=x-y+z$ tại các đỉnh: $A:0,B:1,C:0,D:-1,A':1,B':2,C':1,D':0$. Đường thẳng qua hai đỉnh song song mặt phẳng (không nằm trong nó) ⇔ hai đỉnh cùng giá trị $f\ne1$: nhóm $f=0$ gồm $\{A,C,D'\}$ → $3$ đường ($AC,AD',CD'$). Các nhóm còn lại không có cặp hợp lệ. Đáp số $3$.`,rev:'Điều kiện song song mặt phẳng bằng pháp tuyến.'}
]);

/* ---------- L11 Thống kê ghép nhóm ---------- */
A('l11','TH','VL tr.20; VL2 tr.2',[
{type:'tf',lv:'TH',src:'VL2 tr.2',q:R`Thời gian làm bài kiểm tra (phút) của $80$ học sinh: $[30;40):10$, $[40;50):25$, $[50;60):20$, $[60;70):10$, $[70;80):15$.`,o:[R`Trung vị của mẫu số liệu bằng $52{,}5$ phút.`,R`Tứ phân vị thứ nhất của mẫu số liệu bằng $45$ phút.`,R`Khoảng tứ phân vị của mẫu số liệu bằng $21$ phút.`,R`Giáo viên khen $25\%$ học sinh nộp bài sớm nhất và nhắc nhở $25\%$ học sinh nộp muộn nhất: học sinh làm $42$ phút được khen, học sinh làm $66$ phút bị nhắc nhở.`],a:[true,false,true,true],
 sol:R`Tích lũy: $10,35,55,65,80$. $Q_2=50+\frac{40-35}{20}\cdot10=52{,}5$ ✓. $Q_1=40+\frac{20-10}{25}\cdot10=44\ne45$ ✗. $Q_3=60+\frac{60-55}{10}\cdot10=65$; $\Delta_Q=65-44=21$ ✓. $25\%$ sớm nhất là các giá trị $\le Q_1=44$ nên $42$ phút được khen; $25\%$ muộn nhất là $\ge Q_3=65$ nên $66$ phút bị nhắc ✓.`,rev:'Tần số tích lũy và công thức tứ phân vị.'},
{type:'tf',lv:'TH',src:'VL tr.20',q:R`Điểm trung bình môn Toán của học sinh lớp 11: $[6{,}5;7):8$, $[7;7{,}5):10$, $[7{,}5;8):16$, $[8;8{,}5):24$, $[8{,}5;9):13$, $[9;9{,}5):7$, $[9{,}5;10):4$.`,o:[R`Cỡ mẫu của mẫu số liệu là $n=80$.`,R`$Q_1=7{,}58$.`,R`$Q_2=8{,}15$.`,R`$Q_3=8{,}63$.`],a:[false,true,true,true],
 sol:R`$n=8+10+16+24+13+7+4=82$ (không phải 80) ✗. $Q_1$: $\frac{82}4=20{,}5$, nhóm $[7{,}5;8)$, $C=18$: $7{,}5+\frac{2{,}5}{16}\cdot0{,}5\approx7{,}58$ ✓. $Q_2$: $41$, nhóm $[8;8{,}5)$, $C=34$: $8+\frac7{24}\cdot0{,}5\approx8{,}15$ ✓. $Q_3$: $61{,}5$, nhóm $[8{,}5;9)$, $C=58$: $8{,}5+\frac{3{,}5}{13}\cdot0{,}5\approx8{,}63$ ✓.`,rev:'Cộng tần số để tìm $n$.'},
{type:'tf',lv:'TH',src:'VL tr.20',q:R`Thời gian đo mắt (phút) của học sinh khối 10: $[0{,}25;0{,}75):25$, $[0{,}75;1{,}25):32$, $[1{,}25;1{,}75):14$, $[1{,}75;2{,}25):12$, $[2{,}25;2{,}75):4$.`,o:[R`Số trung bình của mẫu số liệu là $1{,}14$.`,R`Nhóm chứa mốt là $[0{,}75;1{,}25)$.`,R`Mốt của mẫu số liệu là $M_o=0{,}89$.`,R`Trung vị của mẫu số liệu là $M_e=1{,}039$.`],a:[true,true,true,true],
 sol:R`$n=87$. Đại diện $0{,}5;1;1{,}5;2;2{,}5$: $\bar x=\frac{12{,}5+32+21+24+10}{87}=\frac{99{,}5}{87}\approx1{,}14$ ✓. Tần số lớn nhất $32$ ⇒ nhóm $[0{,}75;1{,}25)$ ✓. $M_o=0{,}75+\frac{32-25}{(32-25)+(32-14)}\cdot0{,}5=0{,}89$ ✓. $M_e$: $\frac{87}2=43{,}5$, nhóm $[0{,}75;1{,}25)$, $C=25$: $0{,}75+\frac{18{,}5}{32}\cdot0{,}5\approx1{,}039$ ✓.`,rev:'Công thức mốt và trung vị.'},
{type:'short',lv:'TH',src:'DH CENTER biên soạn (minh họa bài Thống kê)',q:R`Mẫu số liệu ghép nhóm: $[0;10):4$, $[10;20):6$, $[20;30):10$. Tính độ lệch chuẩn (làm tròn đến hàng phần trăm).`,a:7.81,tol:0.01,
 sol:R`$n=20$, đại diện $5;15;25$. $\bar x=\frac{20+90+250}{20}=18$. $s^2=\frac{4\cdot25+6\cdot225+10\cdot625}{20}-18^2=385-324=61$. $s=\sqrt{61}\approx7{,}81$.`,rev:'Công thức phương sai.'},
{type:'short',lv:'TH',src:'DH CENTER biên soạn (minh họa bài Thống kê)',q:R`Với mẫu $[0;10):4$, $[10;20):6$, $[20;30):10$, tính trung vị $M_e$.`,a:20,tol:0.05,
 sol:R`$n=20$, $\frac n2=10$. Tần số tích lũy: $4,\,10,\,20$. Nhóm đầu tiên có tích lũy $\ge10$ là $[10;20)$, với $C=4$, $n_m=6$: $M_e=10+\frac{10-4}{6}\cdot10=20$. (Giá trị này trùng đầu mút phải của nhóm vì tích lũy tới nhóm này bằng đúng $\frac n2$.)`,rev:'Chú ý nhóm đầu tiên có tích lũy ≥ n/2.'}
]);
})();
