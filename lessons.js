/* DH CENTER – Toán 11 HK1 – Nội dung lý thuyết, công thức, phương pháp. Do DH CENTER biên soạn (chờ giáo viên duyệt). */
window.T11 = window.T11 || {};
(function(){const R=String.raw;
T11.chapters=[
{id:'c1',n:1,title:'Lượng giác',sub:'Công thức lượng giác · Phương trình lượng giác cơ bản',color:'#e11d48'},
{id:'c2',n:2,title:'Dãy số – Cấp số cộng – Cấp số nhân',sub:'Dãy số · CSC · CSN',color:'#d97706'},
{id:'c3',n:3,title:'Giới hạn – Hàm số liên tục',sub:'Giới hạn dãy số · Giới hạn hàm số · Liên tục',color:'#059669'},
{id:'c4',n:4,title:'Quan hệ song song trong không gian',sub:'Điểm, đường, mặt · Song song',color:'#2563eb'},
{id:'c5',n:5,title:'Thống kê mẫu số liệu ghép nhóm',sub:'Trung bình · Trung vị · Tứ phân vị · Mốt · Phương sai',color:'#7c3aed'}
];

T11.lessons=[
/* ====================== L1 ====================== */
{id:'l1',ch:'c1',n:1,title:'Công thức lượng giác',
intro:R`Bài này giúp em <b>biến đổi, rút gọn biểu thức có sin, cos, tan</b>. Chỉ cần thuộc vài công thức nền và biết "chọn công thức nào cho đúng tình huống".`,
theory:R`
<h3>1. Ôn lại kiến thức nền (cho bạn mất gốc)</h3>
<p>Với mỗi góc $\alpha$ trên đường tròn lượng giác: <b>$\cos\alpha$</b> là hoành độ, <b>$\sin\alpha$</b> là tung độ của điểm cuối cung; $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ (điều kiện $\cos\alpha\ne0$); $\cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}$ (điều kiện $\sin\alpha\ne0$).</p>
<p>Đổi đơn vị: $180^\circ=\pi$ rad. Ví dụ $30^\circ=\dfrac{\pi}{6}$, $45^\circ=\dfrac{\pi}{4}$, $60^\circ=\dfrac{\pi}{3}$, $90^\circ=\dfrac{\pi}{2}$.</p>
<table class="tbl"><tr><th>Góc</th><th>$0$</th><th>$\frac{\pi}{6}$</th><th>$\frac{\pi}{4}$</th><th>$\frac{\pi}{3}$</th><th>$\frac{\pi}{2}$</th><th>$\pi$</th></tr>
<tr><th>$\sin$</th><td>$0$</td><td>$\frac12$</td><td>$\frac{\sqrt2}{2}$</td><td>$\frac{\sqrt3}{2}$</td><td>$1$</td><td>$0$</td></tr>
<tr><th>$\cos$</th><td>$1$</td><td>$\frac{\sqrt3}{2}$</td><td>$\frac{\sqrt2}{2}$</td><td>$\frac12$</td><td>$0$</td><td>$-1$</td></tr>
<tr><th>$\tan$</th><td>$0$</td><td>$\frac{\sqrt3}{3}$</td><td>$1$</td><td>$\sqrt3$</td><td>không xác định</td><td>$0$</td></tr></table>
<p><b>Dấu theo góc phần tư:</b> góc phần tư I (cung từ $0$ đến $\frac\pi2$): sin, cos đều dương. II (từ $\frac\pi2$ đến $\pi$): sin dương, cos âm. III: sin, cos đều âm. IV (từ $-\frac\pi2$ đến $0$): sin âm, cos dương.</p>
<h3>2. Ba nhóm công thức cần nhớ</h3>
<ul><li><b>Công thức cộng</b>: biến $\sin(a\pm b)$, $\cos(a\pm b)$ thành sin, cos của $a$ và $b$ (và ngược lại).</li>
<li><b>Công thức nhân đôi – hạ bậc</b>: nối góc $2a$ với góc $a$.</li>
<li><b>Biến đổi tổng ↔ tích</b>: giúp rút gọn, phân tích thành nhân tử.</li></ul>
<div class="note"><b>Điều kiện áp dụng:</b> các công thức có $\tan$ chỉ dùng khi các biểu thức tan đều xác định và mẫu số khác $0$.</div>`,
formulas:[
{t:'Hệ thức cơ bản',f:R`\sin^2a+\cos^2a=1;\qquad 1+\tan^2a=\dfrac1{\cos^2a}`,n:'Biết sin thì tìm được |cos| và ngược lại.'},
{t:'Công thức cộng (cos)',f:R`\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b`,n:'Chú ý dấu ĐỐI nhau ở vế phải.'},
{t:'Công thức cộng (sin)',f:R`\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b`,n:'Dấu CÙNG dấu.'},
{t:'Công thức cộng (tan)',f:R`\tan(a\pm b)=\dfrac{\tan a\pm\tan b}{1\mp\tan a\tan b}`,n:'Cần $\\tan a,\\tan b,\\tan(a\\pm b)$ xác định.'},
{t:'Nhân đôi',f:R`\sin2a=2\sin a\cos a;\ \cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a`,n:'Ba dạng của $\\cos2a$: chọn dạng phù hợp với dữ kiện.'},
{t:'Nhân đôi (tan)',f:R`\tan2a=\dfrac{2\tan a}{1-\tan^2a}`,n:''},
{t:'Hạ bậc',f:R`\sin^2a=\dfrac{1-\cos2a}{2};\qquad\cos^2a=\dfrac{1+\cos2a}{2}`,n:'Nhớ: sin² có dấu TRỪ.'},
{t:'Tổng thành tích',f:R`\cos a+\cos b=2\cos\dfrac{a+b}2\cos\dfrac{a-b}2;\ \cos a-\cos b=-2\sin\dfrac{a+b}2\sin\dfrac{a-b}2`,n:''},
{t:'Tổng thành tích (sin)',f:R`\sin a+\sin b=2\sin\dfrac{a+b}2\cos\dfrac{a-b}2;\ \sin a-\sin b=2\cos\dfrac{a+b}2\sin\dfrac{a-b}2`,n:''},
{t:'Tích thành tổng',f:R`\cos a\cos b=\tfrac12[\cos(a-b)+\cos(a+b)];\ \sin a\sin b=\tfrac12[\cos(a-b)-\cos(a+b)];\ \sin a\cos b=\tfrac12[\sin(a+b)+\sin(a-b)]`,n:''}
],
methods:[
{name:'Dạng 1 – Rút gọn biểu thức bằng công thức cộng / tổng thành tích',
recog:'Biểu thức có các cặp như $\\cos(x+\\frac\\pi4)-\\cos(x-\\frac\\pi4)$, hoặc dạng $\\sin A\\cos B-\\cos A\\sin B$.',
think:'Nhìn dạng "tích – tích" cùng cặp góc → gộp lại bằng công thức cộng. Nhìn "tổng/hiệu cùng hàm" → dùng tổng thành tích.',
steps:['Quan sát: có đúng vế phải của công thức cộng không? (ví dụ $\\sin A\\cos B-\\cos A\\sin B=\\sin(A-B)$).','Nếu có → gộp. Nếu là tổng/hiệu hai cos (hoặc hai sin) → dùng tổng thành tích.','Tính giá trị góc mới và dùng bảng giá trị đặc biệt.'],
ex:{q:R`Rút gọn $\sin(a-17^\circ)\cos(a+13^\circ)-\sin(a+13^\circ)\cos(a-17^\circ)$.`,
sol:R`Đặt $A=a-17^\circ,\ B=a+13^\circ$. Biểu thức $=\sin A\cos B-\cos A\sin B=\sin(A-B)=\sin(-30^\circ)=-\dfrac12$.`},
mistakes:['Nhầm dấu: $\\cos(a+b)=\\cos a\\cos b\\mathbf{-}\\sin a\\sin b$ (dấu ngược), còn $\\sin(a+b)$ thì cùng dấu.','Viết $\\cos2a=2\\cos a-1$ (thiếu bình phương). Đúng: $2\\cos^2a-1$.'],
tip:'Thử lại bằng cách thay một giá trị đặc biệt (ví dụ $a=0$) vào cả hai vế.'},
{name:'Dạng 2 – Biết một giá trị lượng giác, tính giá trị khác',
recog:'Cho $\\sin\\alpha=\\dfrac45$ rồi hỏi $\\cos4\\alpha$, hoặc cho $\\cos\\alpha$ với khoảng của $\\alpha$ rồi tính $\\tan(\\alpha+\\frac\\pi4)$.',
think:'Dùng $\\sin^2+\\cos^2=1$ tìm giá trị còn lại (xét DẤU theo khoảng của góc), rồi dùng công thức nhân đôi/cộng.',
steps:['Tìm sin hoặc cos còn lại bằng $\\sin^2\\alpha+\\cos^2\\alpha=1$; chọn dấu theo khoảng đề cho.','Tính $\\tan$ nếu cần.','Áp dụng công thức (nhân đôi, cộng) từng bước.'],
ex:{q:R`Cho $\cos\alpha=\dfrac35$ với $-\dfrac\pi2<\alpha<0$. Tính $\tan\left(\alpha+\dfrac\pi4\right)$.`,
sol:R`Vì $-\frac\pi2<\alpha<0$ nên $\sin\alpha<0$: $\sin\alpha=-\sqrt{1-\frac9{25}}=-\frac45$. Suy ra $\tan\alpha=-\frac43$. Khi đó $\tan(\alpha+\frac\pi4)=\dfrac{\tan\alpha+1}{1-\tan\alpha}=\dfrac{-\frac43+1}{1+\frac43}=\dfrac{-\frac13}{\frac73}=-\dfrac17$.`},
mistakes:['Quên xét dấu khi lấy căn → chọn sai dấu sin/cos.','Dùng $\\tan(a+b)$ nhưng quên $\\tan\\frac\\pi4=1$.'],
tip:'Với $\\cos4\\alpha$: dùng $\\cos2\\alpha=1-2\\sin^2\\alpha$ rồi nhân đôi lần nữa: $\\cos4\\alpha=2\\cos^22\\alpha-1$.'}
],
examples:[
{q:R`Cho $\sin\alpha=\dfrac45$. Tính $\cos4\alpha$.`,sol:R`$\cos2\alpha=1-2\sin^2\alpha=1-2\cdot\frac{16}{25}=-\frac7{25}$. Rồi $\cos4\alpha=2\cos^22\alpha-1=2\cdot\frac{49}{625}-1=\frac{98-625}{625}=-\dfrac{527}{625}$.`},
{q:R`Biết $\sin x=\dfrac13$, $90^\circ<x<180^\circ$. Tính $\dfrac{1+\sin2x+\cos2x}{1+\sin2x-\cos2x}$.`,sol:R`Tử $=2\cos x(\sin x+\cos x)$ (vì $1+\cos2x=2\cos^2x$, $\sin2x=2\sin x\cos x$); mẫu $=2\sin x(\sin x+\cos x)$. Tỉ số $=\cot x$. Vì $x$ ở góc phần tư II nên $\cos x=-\frac{2\sqrt2}{3}$, vậy $\cot x=\dfrac{-2\sqrt2/3}{1/3}=-2\sqrt2$.`}
]},

/* ====================== L2 ====================== */
{id:'l2',ch:'c1',n:2,title:'Phương trình lượng giác cơ bản',
intro:R`Giải các phương trình $\sin x=m$, $\cos x=m$, $\tan x=m$, $\cot x=m$ và các phương trình đưa được về dạng này.`,
theory:R`
<h3>1. Vì sao có "$+k2\pi$" hoặc "$+k\pi$"?</h3>
<p>Hàm $\sin$, $\cos$ lặp lại sau mỗi vòng $2\pi$ nên nghiệm có dạng "$\ldots+k2\pi$" ($k\in\mathbb Z$). Hàm $\tan$, $\cot$ lặp lại sau mỗi $\pi$ nên nghiệm có dạng "$\ldots+k\pi$".</p>
<h3>2. Bốn phương trình cơ bản</h3>
<ul>
<li><b>$\sin x=m$</b>: có nghiệm khi $|m|\le1$. Nếu $m=\sin\alpha$ thì $x=\alpha+k2\pi$ hoặc $x=\pi-\alpha+k2\pi$. Nếu $|m|>1$: vô nghiệm.</li>
<li><b>$\cos x=m$</b>: có nghiệm khi $|m|\le1$. Nếu $m=\cos\alpha$ thì $x=\pm\alpha+k2\pi$.</li>
<li><b>$\tan x=m$</b> (mọi $m$): $m=\tan\alpha\Rightarrow x=\alpha+k\pi$. Điều kiện $\cos x\ne0$.</li>
<li><b>$\cot x=m$</b> (mọi $m$): $m=\cot\alpha\Rightarrow x=\alpha+k\pi$. Điều kiện $\sin x\ne0$.</li></ul>
<h3>3. Trường hợp đặc biệt (nên thuộc)</h3>
<table class="tbl"><tr><th>Phương trình</th><th>Nghiệm</th></tr>
<tr><td>$\sin x=0$</td><td>$x=k\pi$</td></tr><tr><td>$\sin x=1$</td><td>$x=\frac\pi2+k2\pi$</td></tr><tr><td>$\sin x=-1$</td><td>$x=-\frac\pi2+k2\pi$</td></tr>
<tr><td>$\cos x=0$</td><td>$x=\frac\pi2+k\pi$</td></tr><tr><td>$\cos x=1$</td><td>$x=k2\pi$</td></tr><tr><td>$\cos x=-1$</td><td>$x=\pi+k2\pi$</td></tr></table>
<div class="note"><b>Với phương trình dạng $\sin(ax+b)=m$:</b> coi $ax+b$ là "một góc" $u$, giải $u$ trước rồi suy ra $x$ (chia cho $a$ — nhớ chia cả chu kỳ: ví dụ $2x=\ldots+k2\pi\Rightarrow x=\ldots+k\pi$).</div>`,
formulas:[
{t:'sin x = sin α',f:R`\sin x=\sin\alpha\iff\left[\begin{array}{l}x=\alpha+k2\pi\\x=\pi-\alpha+k2\pi\end{array}\right.\ (k\in\mathbb Z)`,n:'Độ: $x=\\alpha^\\circ+k360^\\circ$ hoặc $180^\\circ-\\alpha^\\circ+k360^\\circ$.'},
{t:'cos x = cos α',f:R`\cos x=\cos\alpha\iff x=\pm\alpha+k2\pi`,n:''},
{t:'tan x = tan α',f:R`\tan x=\tan\alpha\iff x=\alpha+k\pi`,n:'Độ: $x=\\alpha^\\circ+k180^\\circ$.'},
{t:'cot x = cot α',f:R`\cot x=\cot\alpha\iff x=\alpha+k\pi`,n:''},
{t:'Giá trị thường gặp',f:R`\sin\alpha=\tfrac12\Rightarrow\alpha=\tfrac\pi6;\ \cos\alpha=-\tfrac12\Rightarrow\alpha=\tfrac{2\pi}3;\ \cos\alpha=-\tfrac{\sqrt3}2\Rightarrow\alpha=\tfrac{5\pi}6`,n:''}
],
methods:[
{name:'Dạng 1 – Phương trình cơ bản $\\sin x=m$, $\\cos x=m$',
recog:'Có thể đưa về $\\sin(\\ldots)=$ số hoặc $\\cos(\\ldots)=$ số.',
think:'Chuyển hằng số sang vế phải → tìm góc $\\alpha$ có sin/cos bằng số đó → viết họ nghiệm.',
steps:['Đưa về dạng $\\sin u=m$ (hoặc $\\cos u=m$). Kiểm tra $|m|\\le1$; nếu $|m|>1$ → vô nghiệm.','Tìm $\\alpha$ (góc đặc biệt) với $\\sin\\alpha=m$.','Viết nghiệm theo công thức rồi giải ra $x$.'],
ex:{q:R`Giải $2\sin\left(x-\dfrac\pi6\right)+1=0$.`,sol:R`$\sin(x-\frac\pi6)=-\frac12=\sin(-\frac\pi6)$. Suy ra $x-\frac\pi6=-\frac\pi6+k2\pi\Rightarrow x=k2\pi$; hoặc $x-\frac\pi6=\pi+\frac\pi6+k2\pi=\frac{7\pi}6+k2\pi\Rightarrow x=\dfrac{4\pi}3+k2\pi$.`},
mistakes:['Quên nghiệm thứ hai của sin ($\\pi-\\alpha$).','Ghi $+k\\pi$ cho sin/cos (đúng là $+k2\\pi$).','Kết luận có nghiệm cho $\\sin x=5$ (vô nghiệm vì $|5|>1$).'],
tip:'Thay thử một nghiệm vào phương trình ban đầu (ví dụ $k=0$) để kiểm tra.'},
{name:'Dạng 2 – Phương trình $\\tan(ax+b)=m$, $\\cot(ax+b)=m$',
recog:'Có $\\tan$ hoặc $\\cot$ của một biểu thức bậc nhất.',
think:'Chỉ có MỘT họ nghiệm, chu kỳ $\\pi$ cho góc $u=ax+b$; chia cho $a$ để ra $x$.',
steps:['Đưa về $\\tan u=m$.','Tìm $\\alpha$ với $\\tan\\alpha=m$.','$u=\\alpha+k\\pi$ rồi giải $x$ (chia cả $k\\pi$ cho $a$).'],
ex:{q:R`Giải $\tan2x+\sqrt3=0$.`,sol:R`$\tan2x=-\sqrt3=\tan(-\frac\pi3)\Rightarrow2x=-\frac\pi3+k\pi\Rightarrow x=-\dfrac\pi6+\dfrac{k\pi}2,\ k\in\mathbb Z$.`},
mistakes:['Quên chia $k\\pi$ cho $2$: ghi $x=-\\frac\\pi6+k\\pi$ là thiếu nghiệm.'],
tip:'Với độ: $\\cot(x+45^\\circ)=\\frac{\\sqrt3}3$ → $x+45^\\circ=60^\\circ+k180^\\circ$ → $x=15^\\circ+k180^\\circ$.'}
],
examples:[
{q:R`Giải phương trình $\sin2x=\dfrac12$.`,sol:R`$2x=\frac\pi6+k2\pi$ hoặc $2x=\frac{5\pi}6+k2\pi$. Chia 2: $x=\dfrac\pi{12}+k\pi$ hoặc $x=\dfrac{5\pi}{12}+k\pi$ $(k\in\mathbb Z)$.`},
{q:R`Giải phương trình $\cos x=-\dfrac{\sqrt3}2$.`,sol:R`$-\frac{\sqrt3}2=\cos\frac{5\pi}6$ nên $x=\pm\dfrac{5\pi}6+k2\pi$ $(k\in\mathbb Z)$.`},
{q:R`Giải phương trình $\cot2x=0$.`,sol:R`$2x=\frac\pi2+k\pi\Rightarrow x=\dfrac\pi4+\dfrac{k\pi}2$ $(k\in\mathbb Z)$.`}
]},

/* ====================== L3 ====================== */
{id:'l3',ch:'c2',n:3,title:'Dãy số',
intro:R`Dãy số là danh sách các số xếp theo thứ tự. Em học cách tính số hạng khi biết công thức, tìm số hạng thứ mấy, và xét dãy tăng/giảm.`,
theory:R`
<h3>1. Dãy số là gì?</h3>
<p>Một dãy số là hàm số $u:\mathbb N^*\to\mathbb R$, viết $u_1,u_2,u_3,\ldots,u_n,\ldots$ ; $u_n$ là <b>số hạng thứ $n$</b>, $u_1$ là số hạng đầu.</p>
<h3>2. Ba cách cho một dãy số</h3>
<ul><li><b>Công thức số hạng tổng quát</b>: $u_n=f(n)$ — thay $n$ vào là có số hạng. Ví dụ $u_n=3+4n^2\Rightarrow u_5=3+4\cdot25=103$.</li>
<li><b>Công thức truy hồi</b>: cho $u_1$ và quy tắc tính $u_{n+1}$ từ $u_n$. Ví dụ $u_1=4,\ u_{n+1}=u_n+n$: $u_2=4+1=5$, $u_3=5+2=7$, …</li>
<li><b>Liệt kê / mô tả bằng lời</b>.</li></ul>
<h3>3. Dãy tăng, dãy giảm, bị chặn</h3>
<ul><li>Tăng: $u_{n+1}>u_n$ với mọi $n$; giảm: $u_{n+1}<u_n$ với mọi $n$.</li>
<li>Bị chặn trên: tồn tại $M$ sao cho $u_n\le M$ với mọi $n$; bị chặn dưới: $u_n\ge m$; bị chặn: cả hai.</li></ul>`,
formulas:[
{t:'Xét tăng/giảm bằng hiệu',f:R`u_{n+1}-u_n>0\Rightarrow\text{tăng};\quad u_{n+1}-u_n<0\Rightarrow\text{giảm}`,n:'Dãy có $u_n>0$ có thể dùng tỉ số $\\frac{u_{n+1}}{u_n}$ so với 1.'},
{t:'Mẹo viết lại phân thức',f:R`\dfrac{an+b}{cn+d}=\dfrac ac+\dfrac{\text{hằng số}}{cn+d}`,n:'Giúp thấy ngay dãy tăng/giảm và bị chặn.'}
],
methods:[
{name:'Dạng 1 – Tính số hạng / tìm số hạng thứ mấy',
recog:'Cho $u_n=f(n)$; hỏi $u_k$ hoặc "số $a$ là số hạng thứ mấy?".',
think:'"Số hạng thứ mấy" = giải phương trình $f(n)=a$ lấy nghiệm nguyên dương.',
steps:['Muốn tính $u_k$: thay $n=k$.','Muốn tìm vị trí của $a$: giải $f(n)=a$.','Chọn nghiệm $n\\in\\mathbb N^*$; nếu không có → $a$ không phải số hạng của dãy.'],
ex:{q:R`Cho $u_n=\dfrac{n^2+1}{2n+1}$. Số $\dfrac{37}{13}$ là số hạng thứ mấy?`,sol:R`$\dfrac{n^2+1}{2n+1}=\dfrac{37}{13}\iff13n^2+13=74n+37\iff13n^2-74n-24=0$. $\Delta=74^2+4\cdot13\cdot24=6724=82^2$. $n=\dfrac{74+82}{26}=6$ (nghiệm còn lại âm, loại). Vậy là số hạng thứ $6$.`},
mistakes:['Quên loại nghiệm không nguyên dương.','Nhầm $(-1)^{n+1}$ với $(-1)^n$ khi tính dấu.'],
tip:'Kiểm tra: thay $n=6$ vào, $u_6=\\frac{37}{13}$ ✓.'},
{name:'Dạng 2 – Dãy cho bằng công thức truy hồi',
recog:'Cho $u_1$ và $u_{n+1}=g(u_n,n)$.',
think:'Tính lần lượt từng số hạng, cẩn thận với vai trò của $n$ trong công thức.',
steps:['Ghi $u_1$.','Với $n=1$ tính $u_2$; $n=2$ tính $u_3$; …','Dừng khi đến số hạng cần tìm.'],
ex:{q:R`Cho $u_1=3,\ u_{n+1}=2u_n-n$. Tính $u_5$.`,sol:R`$u_2=2\cdot3-1=5$; $u_3=2\cdot5-2=8$; $u_4=2\cdot8-3=13$; $u_5=2\cdot13-4=22$.`},
mistakes:['Dùng sai $n$: khi tính $u_{k+1}$ thì $n=k$ (không phải $k+1$).'],
tip:'Viết bảng $n\\mid u_n$ để khỏi nhầm.'}
],
examples:[
{q:R`Cho $u_n=(-1)^{n+1}\sqrt{n+1}$. Tính $u_8$.`,sol:R`$u_8=(-1)^9\sqrt9=-3$.`},
{q:R`Xét tính tăng/giảm và bị chặn của $u_n=\dfrac{2n-1}{n+1}$.`,sol:R`$u_n=2-\dfrac3{n+1}$. Khi $n$ tăng, $\frac3{n+1}$ giảm nên $u_n$ <b>tăng</b>. Vì $\frac3{n+1}>0$ nên $u_n<2$; và $u_n\ge u_1=\frac12$. Dãy bị chặn.`}
]},

/* ====================== L4 ====================== */
{id:'l4',ch:'c2',n:4,title:'Cấp số cộng',
intro:R`Cấp số cộng (CSC): mỗi số hạng bằng số hạng trước <b>cộng thêm một số không đổi</b> $d$.`,
theory:R`
<h3>1. Định nghĩa</h3>
<p>Dãy $(u_n)$ là CSC nếu $u_{n+1}=u_n+d$ với mọi $n$; $d$ gọi là <b>công sai</b>. Ví dụ $2,5,8,11,\ldots$ có $d=3$.</p>
<h3>2. Nhận biết</h3>
<p>Tính hiệu $u_{n+1}-u_n$: nếu <b>không phụ thuộc $n$</b> thì là CSC.</p>
<h3>3. Tính chất</h3>
<p>Ba số hạng liên tiếp $u_{k-1},u_k,u_{k+1}$: số giữa là trung bình cộng hai số kia.</p>`,
formulas:[
{t:'Số hạng tổng quát',f:R`u_n=u_1+(n-1)d`,n:'$u_n=u_m+(n-m)d$.'},
{t:'Tổng n số hạng đầu',f:R`S_n=\dfrac{n(u_1+u_n)}2=\dfrac{n[2u_1+(n-1)d]}2`,n:'Dùng dạng đầu khi biết $u_n$.'},
{t:'Tính chất',f:R`u_k=\dfrac{u_{k-1}+u_{k+1}}2`,n:'Ba số $a,b,c$ lập CSC $\\iff a+c=2b$.'}
],
methods:[
{name:'Dạng 1 – Tìm $u_1$, $d$, $u_n$ từ dữ kiện',
recog:'Cho hai số hạng (ví dụ $u_1=4,u_3=10$) hoặc $u_5,u_6$…',
think:'Mỗi dữ kiện là một phương trình theo $u_1$ và $d$.',
steps:['Viết các số hạng cho theo $u_1,d$.','Lập hệ, giải $u_1$ và $d$.','Áp dụng công thức cần tìm.'],
ex:{q:R`CSC có $u_1=-5$, $d=3$. Số $100$ là số hạng thứ mấy?`,sol:R`$u_n=-5+3(n-1)=100\Rightarrow n-1=35\Rightarrow n=36$.`},
mistakes:['Dùng $u_n=u_1+nd$ (sai; đúng là $(n-1)d$).'],
tip:'Hai số hạng bất kỳ: $d=\\dfrac{u_n-u_m}{n-m}$.'},
{name:'Dạng 2 – Tính tổng $S_n$',
recog:'"Tổng của … số hạng đầu".',
think:'Tìm $u_1$ và $u_n$ (hoặc $d$) rồi dùng công thức tổng.',
steps:['Tìm $u_1$, $u_n$.','Thay vào $S_n=\\frac{n(u_1+u_n)}2$.'],
ex:{q:R`CSC có $u_n=3-2n$. Tính $S_{60}$.`,sol:R`$u_1=1$, $u_{60}=3-120=-117$. $S_{60}=\dfrac{60(1-117)}2=30\cdot(-116)=-3480$.`},
mistakes:['Quên chia 2.'],
tip:'Dãy 7 số hạng đầu có $S_7=7u_4$ (số hạng giữa nhân số số hạng).'}
],
examples:[
{q:R`Một đội công nhân làm đường: ngày đầu làm 40 m, mỗi ngày sau làm hơn ngày trước 5 m. Sau 12 ngày làm được bao nhiêu mét?`,sol:R`CSC với $u_1=40$, $d=5$, $n=12$: $S_{12}=\dfrac{12[2\cdot40+11\cdot5]}2=6\cdot135=810$ m.`},
{q:R`Cho CSC có $u_4=10$. Tính $S_7$.`,sol:R`$S_7=\dfrac{7(u_1+u_7)}2=\dfrac{7\cdot2u_4}2=7u_4=70$.`}
]},

/* ====================== L5 ====================== */
{id:'l5',ch:'c2',n:5,title:'Cấp số nhân',
intro:R`Cấp số nhân (CSN): mỗi số hạng bằng số hạng trước <b>nhân với một số không đổi</b> $q$.`,
theory:R`
<h3>1. Định nghĩa</h3>
<p>$(u_n)$ là CSN nếu $u_{n+1}=u_n\cdot q$ với mọi $n$; $q$ là <b>công bội</b>. Ví dụ $128,-64,32,-16,8$ có $q=-\frac12$ (đây là CSN!).</p>
<h3>2. Nhận biết</h3>
<p>Tính các tỉ số $\frac{u_{n+1}}{u_n}$; nếu bằng nhau → CSN. Chỉ cần <b>hai tỉ số khác nhau</b> là kết luận không phải CSN.</p>
<h3>3. Tổng cấp số nhân lùi vô hạn</h3>
<p>Nếu $|q|<1$ thì tổng vô hạn $S=u_1+u_2+\cdots$ có giá trị hữu hạn.</p>`,
formulas:[
{t:'Số hạng tổng quát',f:R`u_n=u_1\cdot q^{\,n-1}`,n:''},
{t:'Tổng n số hạng đầu',f:R`S_n=u_1\cdot\dfrac{1-q^n}{1-q}\ (q\ne1);\quad S_n=nu_1\ (q=1)`,n:''},
{t:'Tính chất',f:R`u_k^2=u_{k-1}u_{k+1}`,n:'Ba số $a,b,c$ lập CSN $\\Rightarrow b^2=ac$.'},
{t:'Tổng vô hạn',f:R`S=\dfrac{u_1}{1-q}\quad(|q|<1)`,n:''}
],
methods:[
{name:'Dạng 1 – Tìm $q$, $u_1$ từ dữ kiện',
recog:'Cho hai số hạng, hoặc tổng nhóm số hạng.',
think:'Lấy tỉ số hai số hạng để khử $u_1$: $\\frac{u_m}{u_k}=q^{m-k}$.',
steps:['Lập tỉ số, tìm $q$ (nếu mũ chẵn có thể có hai giá trị ±).','Dùng điều kiện phụ (dấu của một số hạng) để chọn $q$.','Tìm $u_1$.'],
ex:{q:R`CSN có $u_2=-6$, $u_6=-486$, biết $u_3>0$. Tìm $q$.`,sol:R`$q^4=\frac{u_6}{u_2}=81\Rightarrow q=\pm3$. $u_3=u_2q>0$ với $u_2=-6<0$ nên $q<0$. Vậy $q=-3$.`},
mistakes:['Chọn $q=3$ mà quên điều kiện dấu.'],
tip:'Với 3 số lập CSN: $b^2=ac$ — nhưng nhớ thử lại các số có khác 0.'},
{name:'Dạng 2 – Ba số lập CSN, tìm tham số',
recog:'"Tìm $x$ để ba số … theo thứ tự lập thành CSN".',
think:'Dùng $b^2=ac$.',
steps:['Viết $(\\text{số giữa})^2=\\text{tích hai số hai đầu}$.','Giải, kiểm tra các số khác 0.'],
ex:{q:R`Tìm $x$ để $1+x;\ 9+x;\ 33+x$ lập thành CSN.`,sol:R`$(9+x)^2=(1+x)(33+x)\iff81+18x+x^2=33+34x+x^2\iff16x=48\iff x=3$. Kiểm tra: $4,12,36$ có $q=3$ ✓.`},
mistakes:['Nhầm $(9+x)^2$ với $81+x^2$.'],
tip:'Các $x^2$ hai vế triệt tiêu → phương trình bậc nhất.'}
],
examples:[
{q:R`CSN $u_1=81$, $q=\frac13$. Tính $S_4$.`,sol:R`$S_4=81\cdot\dfrac{1-(1/3)^4}{1-1/3}=81\cdot\dfrac{80/81}{2/3}=\dfrac{80\cdot3}2=120$.`},
{q:R`Tính tổng $S=9+3+1+\dfrac13+\dfrac19+\cdots$`,sol:R`CSN lùi vô hạn: $u_1=9$, $q=\frac13$. $S=\dfrac{9}{1-\frac13}=\dfrac{27}2$.`},
{q:R`Đàn cá 2000 con, mỗi năm tăng 15%. Sau 2 năm có bao nhiêu con?`,sol:R`CSN $q=1{,}15$: $2000\cdot1{,}15^2=2645$ con.`}
]},

/* ====================== L6 ====================== */
{id:'l6',ch:'c3',n:6,title:'Giới hạn của dãy số',
intro:R`"$\lim u_n$" cho biết khi $n$ rất lớn thì $u_n$ tiến về số nào (hoặc ra vô cực). Hai kỹ năng chính: <b>chia cho lũy thừa cao nhất</b> và <b>nhân liên hợp</b>.`,
theory:R`
<h3>1. Ý nghĩa</h3>
<p>$\lim u_n=L$ nghĩa là $u_n$ gần $L$ tùy ý khi $n$ đủ lớn. $\lim u_n=+\infty$ nghĩa là $u_n$ lớn tùy ý.</p>
<h3>2. Giới hạn cơ bản</h3>
<ul><li>$\lim c=c$ (hằng số); $\lim\dfrac1{n^k}=0$ $(k>0)$.</li>
<li>$\lim q^n=0$ nếu $|q|<1$; $\lim q^n=+\infty$ nếu $q>1$.</li>
<li>$\lim n^k=+\infty$ $(k>0)$.</li></ul>
<h3>3. Quy tắc tính</h3>
<p>$\lim(u_n\pm v_n)$, $\lim(u_nv_n)$, $\lim\frac{u_n}{v_n}$ (với $\lim v_n\ne0$) bằng phép tính tương ứng trên các giới hạn.</p>
<div class="note"><b>Dạng vô định</b>: $\frac\infty\infty$, $\infty-\infty$, $0\cdot\infty$ — phải biến đổi trước khi kết luận.</div>`,
formulas:[
{t:'Phân thức đa thức (chia lũy thừa cao nhất)',f:R`\lim\dfrac{a_pn^p+\cdots}{b_qn^q+\cdots}=\begin{cases}\dfrac{a_p}{b_q}&p=q\\0&p<q\\\pm\infty&p>q\end{cases}`,n:'Chỉ nhìn hệ số của số hạng bậc cao nhất.'},
{t:'Nhân liên hợp (căn bậc hai)',f:R`\sqrt A-\sqrt B=\dfrac{A-B}{\sqrt A+\sqrt B}`,n:'Dùng cho $\\infty-\\infty$ có căn.'},
{t:'Nhân liên hợp (căn bậc ba)',f:R`\sqrt[3]A-B=\dfrac{A-B^3}{\sqrt[3]{A^2}+B\sqrt[3]A+B^2}`,n:''},
{t:'Dạng mũ',f:R`\lim\dfrac{a^n+\cdots}{b^n+\cdots}:\ \text{chia cho cơ số lớn nhất}`,n:'Ví dụ $4^n$ lớn nhất trong $\\pi^n,3^n,4^n$.'}
],
methods:[
{name:'Dạng 1 – Phân thức của n: chia cho lũy thừa cao nhất của n',
recog:'Tử và mẫu đều là đa thức (hoặc căn) của $n$.',
think:'Khi $n\\to\\infty$, chỉ số hạng bậc cao nhất quyết định.',
steps:['Tìm lũy thừa cao nhất của $n$ ở mẫu (và so với tử).','Chia cả tử và mẫu cho lũy thừa đó.','Dùng $\\lim\\frac1{n^k}=0$.'],
ex:{q:R`Tính $\lim\dfrac{3n^2-2}{-n^2+n+1}$.`,sol:R`Chia tử và mẫu cho $n^2$: $\dfrac{3-\frac2{n^2}}{-1+\frac1n+\frac1{n^2}}\to\dfrac3{-1}=-3$.`},
mistakes:['Quên rằng $\\sqrt{n^2}=n$ (với $n>0$); $\\sqrt{9n^2+1}\\sim3n$.'],
tip:'Bậc tử < bậc mẫu → giới hạn $0$; bằng nhau → tỉ số hệ số; lớn hơn → $\\pm\\infty$.'},
{name:'Dạng 2 – Hiệu hai căn thức: nhân liên hợp',
recog:'$\\lim(\\sqrt{an^2+\\cdots}-\\sqrt{bn^2+\\cdots})$ dạng $\\infty-\\infty$.',
think:'Nhân và chia với biểu thức liên hợp để mất dấu trừ, rồi chia cho $n$.',
steps:['Nhân/chia với liên hợp.','Rút gọn tử (thường được bậc nhất theo $n$).','Chia cho $n$ rồi lấy giới hạn.'],
ex:{q:R`Tính $\lim\left(\sqrt{n^2+2n}-\sqrt{n^2-2n}\right)$.`,sol:R`$=\lim\dfrac{(n^2+2n)-(n^2-2n)}{\sqrt{n^2+2n}+\sqrt{n^2-2n}}=\lim\dfrac{4n}{\sqrt{n^2+2n}+\sqrt{n^2-2n}}=\lim\dfrac4{\sqrt{1+\frac2n}+\sqrt{1-\frac2n}}=\dfrac42=2$.`},
mistakes:['Tính từng căn riêng ($\\infty-\\infty$ rồi cho bằng 0) — sai.','Nếu hệ số $n^2$ hai căn khác nhau (ví dụ $\\sqrt{n^2}-\\sqrt{2n^2}$) thì kết quả là $\\pm\\infty$, không cần liên hợp.'],
tip:'Hai căn có cùng hệ số $n^2$ thì liên hợp ra kết quả hữu hạn.'},
{name:'Dạng 3 – Giới hạn có lũy thừa $a^n$',
recog:'Có các số hạng như $3^n$, $4^n$, $\\pi^n$.',
think:'Chia tử, mẫu cho cơ số lớn nhất.',
steps:['Chọn cơ số lớn nhất (nhớ $2^{2n}=4^n$).','Chia; mọi $(\\frac ab)^n$ với $\\frac ab<1$ → 0.'],
ex:{q:R`Tính $\lim\dfrac{\pi^n+3^n+2^{2n}}{3\pi^n-3^n+2^{2n+2}}$.`,sol:R`$2^{2n}=4^n$ và $2^{2n+2}=4\cdot4^n$. Cơ số lớn nhất: $4$ (vì $\pi<4$). Chia cho $4^n$: $\dfrac{(\frac\pi4)^n+(\frac34)^n+1}{3(\frac\pi4)^n-(\frac34)^n+4}\to\dfrac14$.`},
mistakes:['Tưởng $\\pi^n$ lớn nhất (vì $\\pi>3$) mà quên $4>\\pi$.'],
tip:'So sánh cơ số bằng số thập phân: $\\pi\\approx3{,}14<4$.'}
],
examples:[
{q:R`Tính $\lim\dfrac{\sqrt{9n^2+1}}{2n+3}$.`,sol:R`Chia cho $n$: $\dfrac{\sqrt{9+\frac1{n^2}}}{2+\frac3n}\to\dfrac32$.`},
{q:R`Tìm $a$ để $\lim\dfrac{an+4}{5n+3}=2$.`,sol:R`Giới hạn $=\frac a5$. $\frac a5=2\Rightarrow a=10$.`}
]},

/* ====================== L7 ====================== */
{id:'l7',ch:'c3',n:7,title:'Giới hạn của hàm số',
intro:R`Tìm giá trị mà $f(x)$ tiến tới khi $x$ tiến đến một số $x_0$ (hoặc ra vô cực). Phần khó nhất là xử lý dạng $\frac00$, $\frac\infty\infty$ và giới hạn một bên.`,
theory:R`
<h3>1. Giới hạn tại một điểm</h3>
<p>Nếu $f(x)$ xác định tại $x_0$ (hàm đa thức, phân thức có mẫu $\ne0$, …) thì thường $\lim_{x\to x_0}f(x)=f(x_0)$ — chỉ cần <b>thay số</b>.</p>
<h3>2. Giới hạn một bên</h3>
<p>$x\to x_0^+$: $x$ tiến đến $x_0$ từ bên phải ($x>x_0$). $x\to x_0^-$: từ bên trái. Tồn tại $\lim_{x\to x_0}f(x)$ khi và chỉ khi hai giới hạn một bên bằng nhau.</p>
<h3>3. Giới hạn vô cực</h3>
<p>Khi $x\to\pm\infty$ dùng cách "chia cho lũy thừa cao nhất" như dãy số. Với căn: $\sqrt{x^2}=|x|$ — <b>khi $x\to-\infty$, $|x|=-x$</b>.</p>
<h3>4. Dạng $\dfrac L0$ ($L\ne0$)</h3>
<p>Kết quả là $+\infty$ hoặc $-\infty$: xét <b>dấu</b> của tử và dấu của mẫu (mẫu tiến về $0^+$ hay $0^-$).</p>`,
formulas:[
{t:'Dạng 0/0 (phân thức)',f:R`\dfrac{f(x)}{g(x)}\ \text{với }f(x_0)=g(x_0)=0\Rightarrow\text{phân tích nhân tử, rút gọn }(x-x_0)`,n:'Dùng hằng đẳng thức, chia đa thức, liên hợp.'},
{t:'Dạng L/0',f:R`\lim_{x\to x_0^\pm}\dfrac{L}{g(x)}=\pm\infty\ (\text{theo dấu})`,n:'Ví dụ $\\lim_{x\\to3^-}\\frac{x^2}{3-x}=+\\infty$ (tử $>0$, mẫu $\\to0^+$).'},
{t:'Giá trị tuyệt đối',f:R`|u|=\begin{cases}u&u\ge0\\-u&u<0\end{cases}`,n:'Khi giới hạn một bên, xác định dấu rồi bỏ dấu |·|.'},
{t:'Giới hạn thường gặp',f:R`\lim_{x\to+\infty}\dfrac1{x^k}=0;\quad\lim_{x\to\pm\infty}x^{2m}=+\infty`,n:''}
],
methods:[
{name:'Dạng 1 – Thay số trực tiếp',
recog:'Hàm xác định tại $x_0$, không ra $\\frac00$.',
think:'Nếu thay $x=x_0$ được số hữu hạn thì đó là giới hạn.',
steps:['Thay $x=x_0$.','Nếu ra số → xong; nếu ra $\\frac00$ → dạng 2; ra $\\frac L0$ → dạng 3.'],
ex:{q:R`Tính $\lim_{x\to2}(3x^2+7x+11)$.`,sol:R`Thay $x=2$: $3\cdot4+14+11=37$.`},
mistakes:['Thay số mà không kiểm tra mẫu số có bằng 0 không.'],tip:'Luôn thử thay số trước tiên.'},
{name:'Dạng 2 – Dạng 0/0: phân tích nhân tử',
recog:'Thay $x_0$ vào cả tử và mẫu đều bằng $0$.',
think:'Cả tử và mẫu đều chia hết cho $(x-x_0)$.',
steps:['Phân tích tử và mẫu thành nhân tử.','Rút gọn $(x-x_0)$.','Thay $x=x_0$ vào biểu thức còn lại.'],
ex:{q:R`Tính $\lim_{x\to-2}\dfrac{2x^2+3x-2}{x^2-4}$.`,sol:R`$2x^2+3x-2=(2x-1)(x+2)$; $x^2-4=(x-2)(x+2)$. Rút gọn: $\dfrac{2x-1}{x-2}\to\dfrac{-5}{-4}=\dfrac54$.`},
mistakes:['Rút gọn sai khi chưa phân tích hết.','Nếu có căn: nhân liên hợp trước.'],
tip:'Ví dụ khác: $\\lim_{x\\to2}\\frac{x^2-2x}{x^2-4}=\\lim\\frac{x}{x+2}=\\frac12$.'},
{name:'Dạng 3 – Dạng L/0 và giới hạn một bên',
recog:'Mẫu $\\to0$, tử $\\to L\\ne0$; hoặc có $|\\,\\cdot\\,|$, $\\sqrt{\\cdot}$ tại biên.',
think:'Kết quả $\\pm\\infty$; xác định dấu của mẫu khi $x$ ở bên phải/trái.',
steps:['Xét dấu tử quanh $x_0$.','Xét dấu mẫu (với $x\\to x_0^+$ hay $x_0^-$).','Kết luận $+\\infty$ nếu cùng dấu, $-\\infty$ nếu trái dấu.'],
ex:{q:R`Tính $\lim_{x\to3^-}\dfrac{x^2}{3-x}$.`,sol:R`Tử $\to9>0$. Khi $x\to3^-$: $x<3$ nên $3-x\to0^+$ (dương). Vậy giới hạn $=+\infty$.`},
mistakes:['Kết luận "không có giới hạn" mà không xét một bên.','Quên đổi dấu khi bỏ $|\\cdot|$ ở phía âm.'],
tip:'Với $|3x+6|$ khi $x\\to(-2)^+$: $3x+6>0$ → $|3x+6|=3x+6$; giới hạn của $\\frac{|3x+6|}{x+2}$ là $3$.'},
{name:'Dạng 4 – Giới hạn tại vô cực',
recog:'$x\\to+\\infty$ hoặc $x\\to-\\infty$ với phân thức/căn.',
think:'Chia cho lũy thừa cao nhất của $x$; chú ý dấu khi $x\\to-\\infty$.',
steps:['Chia tử, mẫu cho $|x|$ hoặc $x$ tùy dấu.','Dùng $\\lim\\frac1x=0$.'],
ex:{q:R`Cho $g(x)=\dfrac{\sqrt{x^2+3x}}{2x+1}$. Tính $\lim_{x\to-\infty}[g(x)-1]$.`,sol:R`Khi $x\to-\infty$: $\sqrt{x^2+3x}=|x|\sqrt{1+\frac3x}=-x\sqrt{1+\frac3x}$. Nên $g(x)=\dfrac{-x\sqrt{1+3/x}}{x(2+1/x)}=\dfrac{-\sqrt{1+3/x}}{2+1/x}\to-\dfrac12$. Vậy giới hạn $=-\frac12-1=-\dfrac32$.`},
mistakes:['Viết $\\sqrt{x^2}=x$ khi $x<0$ (đúng là $-x$).'],tip:'Luôn ghi rõ $|x|=-x$ khi $x\\to-\\infty$.'}
],
examples:[
{q:R`Tính $\lim_{x\to2^-}\dfrac{|2-x|}{2x^2-5x+2}$.`,sol:R`$x<2\Rightarrow|2-x|=2-x$. $2x^2-5x+2=(2x-1)(x-2)$. Vậy $\dfrac{2-x}{(2x-1)(x-2)}=-\dfrac1{2x-1}\to-\dfrac13$.`},
{q:R`Tính $\lim_{x\to-1}\dfrac{x^2-3}{x^3+2}$.`,sol:R`Thay $x=-1$: $\dfrac{1-3}{-1+2}=-2$.`}
]},

/* ====================== L8 ====================== */
{id:'l8',ch:'c3',n:8,title:'Hàm số liên tục',
intro:R`Hàm số liên tục tại một điểm nghĩa là "đồ thị không bị đứt tại điểm đó". Em học cách kiểm tra và tìm tham số để hàm liên tục.`,
theory:R`
<h3>1. Định nghĩa</h3>
<p>$f$ liên tục tại $x_0$ nếu: (i) $f(x_0)$ xác định; (ii) $\lim_{x\to x_0}f(x)$ tồn tại; (iii) $\lim_{x\to x_0}f(x)=f(x_0)$.</p>
<h3>2. Hàm liên tục quen thuộc</h3>
<p>Đa thức, $\sin$, $\cos$ liên tục trên $\mathbb R$; phân thức, $\tan$, $\cot$, căn thức liên tục trên tập xác định của chúng. Tổng, hiệu, tích, thương (mẫu $\ne0$) của hàm liên tục là liên tục.</p>
<h3>3. Hàm số cho bởi nhiều công thức</h3>
<p>Tại điểm "nối" $x_0$: tính $\lim_{x\to x_0^-}f$, $\lim_{x\to x_0^+}f$ và $f(x_0)$; hàm liên tục tại $x_0$ khi ba giá trị này bằng nhau.</p>`,
formulas:[
{t:'Điều kiện liên tục',f:R`\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=f(x_0)`,n:''},
{t:'Phân thức',f:R`\dfrac{P(x)}{Q(x)}\ \text{gián đoạn tại }x_0\text{ nếu }Q(x_0)=0\ (\text{mà không bị khử})`,n:''}
],
methods:[
{name:'Dạng 1 – Xét liên tục / tìm tham số của hàm nhiều công thức',
recog:'Hàm cho bằng ngoặc nhọn, có tham số $a$.',
think:'Cho giới hạn trái = giới hạn phải = giá trị tại điểm nối.',
steps:['Tính giới hạn trái (rút gọn nếu $\\frac00$).','Tính giới hạn phải và $f(x_0)$.','Cho bằng nhau → phương trình theo $a$.'],
ex:{q:R`Cho $f(x)=\begin{cases}\dfrac{x^2-4}{x-2}&x<2\\ax+1&x\ge2\end{cases}$. Tìm $a$ để $f$ liên tục tại $x=2$.`,sol:R`$\lim_{x\to2^-}f=\lim\dfrac{(x-2)(x+2)}{x-2}=4$. $f(2)=2a+1$ và $\lim_{x\to2^+}f=2a+1$. Cần $2a+1=4\Rightarrow a=\dfrac32$.`},
mistakes:['Chỉ tính một phía.','Quên rằng $f(2)$ lấy theo công thức có dấu "=" (ở đây $x\\ge2$).'],
tip:'Khi $a=\\frac32$: $f(4)=\\frac32\\cdot4+1=7$.'}
],
examples:[
{q:R`$f(x)=\begin{cases}x^2+1&x>0\\x&x\le0\end{cases}$. Hàm có liên tục tại $x=0$ không?`,sol:R`$\lim_{x\to0^+}f=1$, $\lim_{x\to0^-}f=0$: hai giới hạn khác nhau nên không tồn tại $\lim_{x\to0}f(x)$ → <b>gián đoạn</b> tại $0$.`}
]},

/* ====================== L9 ====================== */
{id:'l9',ch:'c4',n:9,title:'Đại cương hình học không gian: điểm, đường, mặt phẳng',
intro:R`Làm quen với mặt phẳng, cách xác định mặt phẳng, <b>giao tuyến</b> và <b>giao điểm</b> — nền tảng của mọi bài hình không gian.`,
theory:R`
<h3>1. Các tiên đề cần nhớ</h3>
<ul><li>Có đúng <b>một</b> đường thẳng đi qua hai điểm phân biệt.</li>
<li>Có đúng <b>một</b> mặt phẳng đi qua ba điểm <b>không thẳng hàng</b>.</li>
<li>Nếu một đường thẳng có hai điểm thuộc mặt phẳng thì cả đường thẳng nằm trong mặt phẳng đó.</li>
<li>Hai mặt phẳng phân biệt có điểm chung thì giao nhau theo <b>một đường thẳng</b> (giao tuyến).</li></ul>
<h3>2. Ba cách xác định mặt phẳng</h3>
<p>(a) Ba điểm không thẳng hàng. (b) Một đường thẳng và một điểm không thuộc nó. (c) Hai đường thẳng cắt nhau (hoặc song song).</p>
<h3>3. Hình chóp, tứ diện</h3>
<p>Hình chóp đáy $n$-giác có <b>$n+1$ mặt</b> và <b>$2n$ cạnh</b>. Ví dụ đáy ngũ giác: $6$ mặt, $10$ cạnh. Tứ diện có 4 mặt, 6 cạnh.</p>`,
formulas:[
{t:'Giao tuyến hai mặt phẳng',f:R`(P)\cap(Q)=\text{đường thẳng qua hai điểm chung}`,n:'Tìm 2 điểm chung phân biệt.'},
{t:'Giao điểm của đường thẳng d và mặt phẳng (P)',f:R`d\cap(P)=d\cap d',\ d'=(Q)\cap(P),\ d\subset(Q)`,n:'Chọn mặt phẳng phụ (Q) chứa d.'}
],
methods:[
{name:'Dạng 1 – Tìm giao tuyến của hai mặt phẳng',
recog:'Hình chóp, tứ diện; hỏi $(SAC)\\cap(SBD)$, ...',
think:'Cần HAI điểm chung. Thường một điểm chung là đỉnh $S$ (hoặc điểm hiển nhiên), điểm kia là giao của hai đường nằm trong hai mặt phẳng.',
steps:['Tìm điểm chung thứ nhất (hiển nhiên).','Tìm cặp đường thẳng, mỗi đường nằm trong một mặt phẳng, cắt nhau → điểm chung thứ hai.','Nối hai điểm chung.'],
ex:{q:R`Hình chóp $S.ABCD$, đáy là hình bình hành tâm $O$. Tìm $(SAC)\cap(SBD)$.`,sol:R`$S$ là điểm chung. $O=AC\cap BD$ với $AC\subset(SAC)$, $BD\subset(SBD)$ nên $O$ cũng chung. Vậy giao tuyến là $SO$.`},
mistakes:['Chỉ tìm một điểm chung rồi kết luận.','Chọn hai đường thẳng không cắt nhau (chéo nhau) để lấy giao.'],
tip:'Trong cùng một mặt phẳng, hai đường không song song thì luôn cắt nhau.'},
{name:'Dạng 2 – Tìm giao điểm đường thẳng – mặt phẳng',
recog:'"Tìm giao điểm của $d$ và $(P)$".',
think:'Đưa về giao điểm của $d$ với một đường thẳng nằm trong $(P)$ (cùng mặt phẳng phụ với $d$).',
steps:['Chọn mặt phẳng phụ $(Q)\\supset d$.','Tìm $d^{\\prime}=(Q)\\cap(P)$.','$d\\cap(P)=d\\cap d^{\\prime}$.'],
ex:{q:R`$S.ABC$, $M$ là trung điểm $SA$, $N$ thuộc cạnh $SB$. Tìm giao điểm của $MN$ với $(ABC)$.`,sol:R`$MN\subset(SAB)$ và $(SAB)\cap(ABC)=AB$. Vậy giao điểm $MN\cap(ABC)$ chính là $MN\cap AB$.`},
mistakes:['Chọn mặt phẳng phụ không chứa $d$.'],
tip:'Hãy chọn mặt phẳng phụ chứa $d$ và đủ "gần" mặt phẳng cần tìm.'}
],
examples:[
{q:R`Cho 5 điểm $A,B,C,D,E$; $A,B,C,D$ đồng phẳng (không có ba điểm thẳng hàng), $E$ không thuộc mặt phẳng đó. Có bao nhiêu mặt phẳng tạo bởi ba trong năm điểm?`,sol:R`Ba điểm trong $A,B,C,D$ đều cho cùng một mặt phẳng: 1. Mặt phẳng chứa $E$ và hai trong bốn điểm: $C_4^2=6$. Tổng: $7$.`}
]},

/* ====================== L10 ====================== */
{id:'l10',ch:'c4',n:10,title:'Quan hệ song song trong không gian',
intro:R`Vị trí tương đối của hai đường thẳng, đường thẳng và mặt phẳng, hai mặt phẳng; cách chứng minh song song và dựng giao tuyến.`,
theory:R`
<h3>1. Hai đường thẳng</h3>
<ul><li><b>Cắt nhau</b> (một điểm chung, đồng phẳng); <b>song song</b> (đồng phẳng, không điểm chung); <b>chéo nhau</b> (không cùng nằm trong mặt phẳng nào, nên không điểm chung).</li>
<li>"Không có điểm chung" thì có thể song song <b>hoặc chéo nhau</b>. Hai đường cùng thuộc một mặt phẳng và không điểm chung thì song song.</li></ul>
<h3>2. Định lí về ba giao tuyến</h3>
<p>Ba mặt phẳng phân biệt đôi một cắt nhau theo ba giao tuyến: ba giao tuyến đó hoặc đồng quy, hoặc đôi một song song. Nếu hai giao tuyến song song thì giao tuyến thứ ba cũng song song với chúng.</p>
<h3>3. Đường thẳng và mặt phẳng</h3>
<p>Ba vị trí: <b>cắt nhau</b> (1 điểm chung), <b>nằm trong</b> mặt phẳng, <b>song song</b> (không điểm chung). $d\parallel(P)$ khi $d\not\subset(P)$ và $d$ song song một đường thẳng nào đó nằm trong $(P)$.</p>
<h3>4. Hai mặt phẳng</h3>
<p>Ba vị trí: cắt nhau, song song, trùng nhau. $(P)\parallel(Q)$ nếu $(P)$ chứa hai đường thẳng cắt nhau cùng song song với $(Q)$.</p>`,
formulas:[
{t:'Đường song song mặt phẳng',f:R`\left.\begin{array}{l}d\not\subset(P)\\d\parallel d'\\d'\subset(P)\end{array}\right\}\Rightarrow d\parallel(P)`,n:''},
{t:'Mặt phẳng chứa d song song (P)',f:R`d\parallel(P),\ d\subset(Q),\ (P)\cap(Q)=d'\Rightarrow d\parallel d'`,n:'Dùng để dựng giao tuyến song song.'},
{t:'Hai mặt phẳng song song',f:R`\left.\begin{array}{l}a,b\subset(P),\ a\cap b\ne\varnothing\\a\parallel(Q),\ b\parallel(Q)\end{array}\right\}\Rightarrow(P)\parallel(Q)`,n:''},
{t:'Thalès trong tam giác',f:R`MN\parallel BC\Rightarrow\dfrac{AM}{AB}=\dfrac{AN}{AC}`,n:'Dùng để tính tỉ số độ dài trên cạnh hình chóp.'}
],
methods:[
{name:'Dạng 1 – Giao tuyến khi có yếu tố song song',
recog:'Hai mặt phẳng chứa hai đường thẳng song song (ví dụ đáy là hình bình hành).',
think:'Giao tuyến đi qua điểm chung và song song với hai đường song song đó.',
steps:['Tìm điểm chung $S$ (hoặc điểm khác).','Tìm hai đường song song $a\\subset(P)$, $b\\subset(Q)$.','Giao tuyến qua điểm chung và $\\parallel a\\parallel b$.'],
ex:{q:R`$S.ABCD$ đáy hình bình hành. Tìm $(SAD)\cap(SBC)$.`,sol:R`$S$ chung; $AD\parallel BC$ ($ABCD$ hình bình hành), $AD\subset(SAD)$, $BC\subset(SBC)$. Giao tuyến là đường thẳng qua $S$ song song $AD$ (và $BC$).`},
mistakes:['Kết luận song song với $AB$ thay vì $AD$ — đọc kỹ tên mặt phẳng.'],
tip:'Hình thang $AB\\parallel CD$: giao tuyến $(SAB)\\cap(SCD)$ qua $S$ và song song $AB$.'},
{name:'Dạng 2 – Chứng minh / nhận biết đường song song mặt phẳng',
recog:'Hỏi "đường nào song song mặt phẳng nào".',
think:'Tìm một đường trong mặt phẳng song song với đường đã cho.',
steps:['Tìm đường $d^{\\prime}\\subset(P)$ có $d^{\\prime}\\parallel d$ (thường qua trung điểm: đường trung bình, hình bình hành).','Kiểm tra $d\\not\\subset(P)$.'],
ex:{q:R`$S.ABCD$ đáy hình thang $AB\parallel CD$, $AB=2CD$; $I$ trung điểm $AB$. Chứng minh $CI\parallel(SAD)$.`,sol:R`$AI=\frac12AB=CD$ và $AI\parallel CD$ nên $AICD$ là hình bình hành, suy ra $CI\parallel AD$. Mà $AD\subset(SAD)$, $CI\not\subset(SAD)$ nên $CI\parallel(SAD)$.`},
mistakes:['Quên điều kiện $d\\not\\subset(P)$.'],
tip:'Trung điểm → đường trung bình → song song.'},
{name:'Dạng 3 – Tìm giao điểm / tỉ số bằng cách kẻ đường song song',
recog:'Có tỉ lệ như $AB=3AP$, $SM=3MC$.',
think:'Mặt phẳng cắt chứa đường song song với cạnh nào đó thì giao tuyến song song cạnh ấy; dùng Thalès.',
steps:['Tìm đường song song trong mặt phẳng cắt (ví dụ $MN\\parallel AC$).','Kẻ qua điểm cho trước đường song song, cắt cạnh ở điểm cần tìm.','Áp dụng Thalès.'],
ex:{q:R`$S.ABC$; $M,N$ là trung điểm $SA,SC$; $P$ trên $AB$ với $AB=3AP$; $Q=BC\cap(MNP)$. Tính $BQ:CQ$.`,sol:R`$MN\parallel AC$ (đường trung bình) nên giao tuyến của $(MNP)$ với $(ABC)$ qua $P$ và $\parallel AC$, cắt $BC$ tại $Q$: $PQ\parallel AC$. Thalès: $\dfrac{BQ}{BC}=\dfrac{BP}{BA}=\dfrac23$. Vậy $BQ:CQ=2:1$.`},
mistakes:['Nhầm $BP=\\frac13BA$ (đúng: $AP=\\frac13AB$ nên $BP=\\frac23AB$).'],
tip:'Đoạn nào ở phía đỉnh chung thì lấy tỉ số tương ứng.'}
],
examples:[
{q:R`Cho $S.ABCD$ có đáy $ABCD$ là hình bình hành; $M,N$ lần lượt là trung điểm $SA,SC$. Giao tuyến $d$ của $(BMN)$ và $(ACD)$ có đặc điểm gì?`,sol:R`$MN\parallel AC$ ($MN$ là đường trung bình tam giác $SAC$), $MN\subset(BMN)$, $AC\subset(ABCD)=(ACD)$, và $B$ là điểm chung. Vậy $d$ qua $B$ và song song $AC$.`},
{q:R`Cho tứ diện $ABCD$, $M$ trung điểm $AB$; $P$ trên $BC$ với $BP=2PC$; $N$ trên $CD$ với $CN=3ND$. $(MNP)$ cắt $AD$ tại $Q$. Tính $\dfrac{AQ}{QD}$.`,sol:R`Đặt gốc tại $A$, $B=\vec b,C=\vec c,D=\vec d$. $M=\frac{\vec b}2$, $P=\frac{\vec b}3+\frac{2\vec c}3$, $N=\frac{\vec c}4+\frac{3\vec d}4$, $Q=t\vec d$. Điều kiện đồng phẳng $Q=M+\alpha(P-M)+\beta(N-M)$: hệ số $\vec c$: $\frac{2\alpha}3+\frac\beta4=0$; hệ số $\vec b$: $\frac12-\frac\alpha6-\frac\beta2=0$. Giải: $\alpha=-\frac37$, $\beta=\frac87$; hệ số $\vec d$: $t=\frac34\beta=\frac67$. Vậy $\dfrac{AQ}{QD}=\dfrac{6/7}{1/7}=6$.`}
]},

/* ====================== L11 ====================== */
{id:'l11',ch:'c5',n:11,title:'Mẫu số liệu ghép nhóm: số trung bình, trung vị, tứ phân vị, mốt, độ phân tán',
intro:R`Khi số liệu quá nhiều, ta chia thành các nhóm $[a;b)$ và đếm tần số. Em học cách tính các số đặc trưng từ bảng ghép nhóm.`,
theory:R`
<h3>1. Bảng ghép nhóm</h3>
<p>Các nhóm có dạng $[u_i;u_{i+1})$ liên tiếp, kèm <b>tần số</b> $n_i$ (số giá trị rơi vào nhóm). Cỡ mẫu $n=\sum n_i$. <b>Giá trị đại diện</b> của nhóm là trung điểm $m_i=\frac{u_i+u_{i+1}}2$.</p>
<h3>2. Các số đặc trưng</h3>
<ul><li><b>Số trung bình</b>: dùng giá trị đại diện.</li>
<li><b>Trung vị $M_e$ (= $Q_2$), tứ phân vị $Q_1,Q_3$</b>: tìm nhóm chứa giá trị ở vị trí $\frac{kn}4$ (dùng tần số tích lũy), rồi nội suy.</li>
<li><b>Mốt $M_o$</b>: ở nhóm có tần số lớn nhất.</li>
<li><b>Khoảng biến thiên</b> $R=$ đầu mút phải nhóm cuối $-$ đầu mút trái nhóm đầu. <b>Khoảng tứ phân vị</b> $\Delta_Q=Q_3-Q_1$.</li>
<li><b>Phương sai, độ lệch chuẩn</b>: đo độ phân tán quanh trung bình.</li></ul>
<div class="note"><b>Cách đọc tứ phân vị:</b> $Q_1$ chia 25% giá trị thấp nhất, $Q_3$ chia 25% cao nhất. Ý nghĩa: "25% học sinh nộp bài sớm nhất có thời gian không quá $Q_1$".</div>`,
formulas:[
{t:'Số trung bình',f:R`\bar x=\dfrac{m_1n_1+m_2n_2+\cdots+m_kn_k}{n}`,n:'$m_i$ là trung điểm nhóm.'},
{t:'Tứ phân vị thứ k (k = 1, 2, 3)',f:R`Q_k=u_m+\dfrac{\frac{kn}4-C}{n_m}\,(u_{m+1}-u_m)`,n:'Nhóm $[u_m;u_{m+1})$ là nhóm đầu tiên có tần số tích lũy $\\ge\\frac{kn}4$; $C$ = tần số tích lũy của các nhóm trước đó. $k=2$: trung vị.'},
{t:'Mốt',f:R`M_o=u_j+\dfrac{n_j-n_{j-1}}{(n_j-n_{j-1})+(n_j-n_{j+1})}\,(u_{j+1}-u_j)`,n:'Nhóm $j$ có tần số lớn nhất; $n_{j-1},n_{j+1}$ là tần số nhóm kề.'},
{t:'Phương sai & độ lệch chuẩn',f:R`s^2=\dfrac{n_1(m_1-\bar x)^2+\cdots+n_k(m_k-\bar x)^2}{n}=\dfrac{\sum n_im_i^2}{n}-\bar x^2;\ s=\sqrt{s^2}`,n:''},
{t:'Khoảng biến thiên & khoảng tứ phân vị',f:R`R=u_{\max}-u_{\min};\qquad\Delta_Q=Q_3-Q_1`,n:''}
],
methods:[
{name:'Dạng 1 – Tính trung vị và tứ phân vị',
recog:'Cho bảng nhóm, hỏi $M_e,Q_1,Q_3$ hoặc $\\Delta_Q$.',
think:'Lập cột tần số tích lũy, tìm nhóm chứa vị trí $\\frac{kn}4$, rồi nội suy tuyến tính trong nhóm đó.',
steps:['Tính $n$ và các tần số tích lũy.','Tìm nhóm đầu tiên có tích lũy $\\ge\\frac{kn}4$ → $u_m,u_{m+1},n_m,C$.','Thế vào công thức $Q_k$.'],
ex:{q:R`Thời gian làm bài (phút) của $80$ học sinh: $[30;40):10$, $[40;50):25$, $[50;60):20$, $[60;70):10$, $[70;80):15$. Tính $Q_1,Q_2,Q_3$ và $\Delta_Q$.`,sol:R`Tích lũy: $10,\,35,\,55,\,65,\,80$. <br>$Q_1$: $\frac n4=20$ → nhóm $[40;50)$, $C=10$: $Q_1=40+\dfrac{20-10}{25}\cdot10=44$.<br>$Q_2$: $\frac n2=40$ → nhóm $[50;60)$, $C=35$: $Q_2=50+\dfrac{40-35}{20}\cdot10=52{,}5$.<br>$Q_3$: $\frac{3n}4=60$ → nhóm $[60;70)$, $C=55$: $Q_3=60+\dfrac{60-55}{10}\cdot10=65$.<br>$\Delta_Q=65-44=21$.`},
mistakes:['Dùng tần số của nhóm thay vì tần số TÍCH LŨY khi chọn nhóm.','Lấy $C$ là tích lũy gồm cả nhóm đang xét (đúng: chỉ các nhóm TRƯỚC nó).','Quên nhân với độ dài nhóm $(u_{m+1}-u_m)$.'],
tip:'Kiểm tra: kết quả phải nằm trong đoạn $[u_m;u_{m+1})$.'},
{name:'Dạng 2 – Số trung bình, phương sai, độ lệch chuẩn',
recog:'"Số trung bình", "phương sai", "độ lệch chuẩn" của mẫu ghép nhóm.',
think:'Thay mỗi nhóm bằng giá trị đại diện (trung điểm).',
steps:['Tính $m_i$.','$\\bar x=\\frac{\\sum m_in_i}n$.','$s^2=\\frac{\\sum n_im_i^2}n-\\bar x^2$ rồi $s=\\sqrt{s^2}$.'],
ex:{q:R`Bảng: $[0;10):4$, $[10;20):6$, $[20;30):10$. Tính $\bar x$, $s^2$, $s$.`,sol:R`$n=20$; $m=5,15,25$. $\bar x=\dfrac{4\cdot5+6\cdot15+10\cdot25}{20}=\dfrac{360}{20}=18$. $\sum n_im_i^2=4\cdot25+6\cdot225+10\cdot625=7700$; $s^2=\frac{7700}{20}-18^2=385-324=61$; $s=\sqrt{61}\approx7{,}81$.`},
mistakes:['Quên trừ $\\bar x^2$ (khi dùng công thức rút gọn).','Quên khai căn để ra độ lệch chuẩn.'],
tip:'Phương sai không âm; nếu ra âm thì tính sai.'},
{name:'Dạng 3 – Mốt',
recog:'Hỏi "nhóm chứa mốt" hoặc giá trị mốt.',
think:'Nhóm có tần số LỚN NHẤT chứa mốt; nội suy theo hai nhóm kề.',
steps:['Tìm nhóm có tần số lớn nhất $j$.','Thay vào công thức mốt.'],
ex:{q:R`Thời gian: $[0{,}25;0{,}75):25$, $[0{,}75;1{,}25):32$, $[1{,}25;1{,}75):14$, ... Tính mốt.`,sol:R`Nhóm mốt $[0{,}75;1{,}25)$ (tần số $32$ lớn nhất). $M_o=0{,}75+\dfrac{32-25}{(32-25)+(32-14)}\cdot0{,}5=0{,}75+\dfrac7{25}\cdot0{,}5=0{,}89$.`},
mistakes:['Nhầm $n_{j-1}$ và $n_{j+1}$ (kề trái / kề phải).'],
tip:'Nếu nhóm mốt là nhóm đầu thì coi $n_{j-1}=0$.'}
],
examples:[
{q:R`Bảng điểm: $[6{,}5;7):8$, $[7;7{,}5):10$, $[7{,}5;8):16$, $[8;8{,}5):24$, $[8{,}5;9):13$, $[9;9{,}5):7$, $[9{,}5;10):4$. Tính $Q_1$.`,sol:R`$n=82$, $\frac n4=20{,}5$. Tích lũy: $8,18,34,58,\ldots$ Nhóm $[7{,}5;8)$, $C=18$, $n_m=16$: $Q_1=7{,}5+\dfrac{20{,}5-18}{16}\cdot0{,}5\approx7{,}58$.`}
]}
];
})();
