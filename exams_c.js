/* DH CENTER – Luyện đề (phần 3): THPT Dương Văn Thì, bổ sung Đề 4 (Câu 11) và Đề 5 (phần đọc được). */
(function(){
const R=String.raw;
function sp(pts,edges,dash,lbl){
  const A=[40,120],vb=[34,28],vd=[92,-26],vs=[10,-92];
  const xy={};Object.keys(pts).forEach(n=>{const c=pts[n];xy[n]=[A[0]+c[0]*vb[0]+c[1]*vd[0]+c[2]*vs[0],A[1]+c[0]*vb[1]+c[1]*vd[1]+c[2]*vs[1]];});
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;Object.values(xy).forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);});
  x0-=16;y0-=14;x1+=16;y1+=16;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" role="img" aria-label="Hình vẽ minh họa" style="font:italic 10px serif;max-height:240px">`;
  const ln=(e,d)=>`<line x1="${xy[e[0]][0]}" y1="${xy[e[0]][1]}" x2="${xy[e[1]][0]}" y2="${xy[e[1]][1]}" stroke="#222" stroke-width="1"${d?' stroke-dasharray="4 3"':''}/>`;
  dash.forEach(e=>s+=ln(e,1));edges.forEach(e=>s+=ln(e,0));
  Object.keys(pts).forEach(n=>{s+=`<circle cx="${xy[n][0]}" cy="${xy[n][1]}" r="1.4" fill="#222"/><text x="${xy[n][0]+((lbl&&lbl[n])||[4,-4])[0]}" y="${xy[n][1]+((lbl&&lbl[n])||[4,-4])[1]}">${n}</text>`;});
  return s+'</svg>';
}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
/* tứ diện cho Câu 11 */
const tA=[.3,.5,1],tB=[0,0,0],tC=[1,.3,0],tD=[0,1,0];
const tM=lerp(tA,tB,1/3),tN=lerp(tA,tC,1/3),tQ=lerp(tB,tD,2/3),tP=lerp(tC,tD,2/3);
const figT=sp({A:tA,B:tB,C:tC,D:tD,M:tM,N:tN,P:tP,Q:tQ},[['A','B'],['A','C'],['A','D'],['B','C'],['C','D'],['M','N'],['N','P']],[['B','D'],['M','Q'],['Q','P']],{A:[-3,-5],B:[-12,8],C:[5,6],D:[5,0],M:[-12,0],N:[5,0],P:[5,8],Q:[-4,12]});
/* hình hộp cho Đề 5 Phần II Câu 2: đáy ABCD, nắp A'B'C'D' */
const bx={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],"A'":[0,0,1],"B'":[1,0,1],"C'":[1,1,1],"D'":[0,1,1]};
const M5=[0,.5,0],N5=[1,.5,0],P5=[1,1,.5];
const figBox=sp(Object.assign({},bx,{M:M5,N:N5,P:P5}),[['A','B'],['B','C'],["A'","B'"],["B'","C'"],["C'","D'"],["D'","A'"],['A',"A'"],['B',"B'"],['C',"C'"],['N','P']],[['A','D'],['C','D'],['D',"D'"],['M','N'],['M','P']],{A:[-12,6],B:[-4,12],C:[5,8],D:[5,6],"A'":[-14,0],"B'":[-12,-4],"C'":[5,-3],"D'":[5,-3],M:[-12,0],N:[5,8],P:[5,2]});

const essay4={id:'dvt4-I-11',no:'Phần I – Câu 11',type:'essay',q:R`Cho tứ diện $ABCD$. Gọi $M,N$ lần lượt là các điểm thuộc cạnh $AB,AC$ sao cho $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac13$. Mặt phẳng $(\alpha)$ đi qua $MN$ và song song với cạnh $AD$, cắt các cạnh $BD,CD$ lần lượt tại $Q,P$. Tứ giác $MNPQ$ là hình gì? <i>(ảnh quét không có phương án)</i>`,fig:figT,
 sol:R`$MN\parallel BC$ và $MN=\frac13BC$ (Thalès, $\frac{AM}{AB}=\frac{AN}{AC}=\frac13$). Vì $(\alpha)\parallel AD$ nên $MQ\parallel AD$, $NP\parallel AD$, suy ra $\frac{BQ}{BD}=\frac{BM}{BA}=\frac23$ và $\frac{CP}{CD}=\frac{CN}{CA}=\frac23$, tức $\frac{DQ}{DB}=\frac{DP}{DC}=\frac13$. Do đó $PQ\parallel BC$ và $PQ=\frac13BC$. Vậy $MN\parallel PQ$ và $MN=PQ$: $MNPQ$ là <b>hình bình hành</b>.`};

const D5=[
{id:'dvt5-I-01',no:'Phần I – Câu 1',type:'mcq',lesson:'l8',lv:'NB',q:R`Hàm số nào dưới đây gián đoạn tại điểm $x_0=-1$.`,o:[R`$y=(x+1)(x^2+2)$.`,R`$y=\dfrac{2x-1}{x+1}$.`,R`$y=\dfrac x{x-1}$.`,R`$y=\dfrac{x+1}{x^2+1}$.`],a:1,
 sol:R`Chỉ $y=\frac{2x-1}{x+1}$ không xác định tại $x=-1$.`,rev:''},
{id:'dvt5-I-02',no:'Phần I – Câu 2',type:'mcq',lesson:'l6',lv:'NB',q:R`Giới hạn $\lim\dfrac{3n-1}{3+2n-n^2}$ bằng`,o:['$1$.','$-1$.','$0$.',R`$+\infty$.`],a:2,
 sol:R`Bậc tử $\lt$ bậc mẫu ⇒ giới hạn $0$.`,rev:''},
{id:'dvt5-I-03',no:'Phần I – Câu 3',type:'mcq',lesson:'l7',lv:'NB',q:R`Tính giới hạn $A=\lim\limits_{x\to3}\dfrac{x^2-9}{x-3}$.`,o:['$A=-6$.','$A=6$.','$A=-2$.',R`$A=+\infty$.`],a:1,
 sol:R`$\frac{(x-3)(x+3)}{x-3}=x+3\to6$.`,rev:''},
{id:'dvt5-I-04',no:'Phần I – Câu 4',type:'mcq',lesson:'l6',lv:'NB',q:R`Cho dãy số $(u_n)$ thỏa mãn $\lim(u_n-2)=0$. Giá trị của $\lim u_n$ bằng`,o:['$2$.','$-2$.','$1$.','$0$.'],a:0,
 sol:R`$\lim u_n=\lim(u_n-2)+2=2$.`,rev:''},
{id:'dvt5-I-05',no:'Phần I – Câu 5',type:'mcq',lesson:'l7',lv:'NB',q:R`Tính giới hạn $\lim\limits_{x\to1}\dfrac{2x^3+3x-1}{x^2+1}$ ta được kết quả bằng`,o:['$1$.','$2$.','$3$.','$4$.'],a:1,
 sol:R`Thay $x=1$: $\dfrac{2+3-1}{1+1}=2$.`,rev:''},
{id:'dvt5-II-01',no:'Phần II – Câu 1',type:'tf',lesson:'l8',lv:'TH',q:R`Cho hàm số $f(x)=\begin{cases}x^2+2&\text{khi }x\gt0\\x&\text{khi }x\le0\end{cases}$ <i>(biểu thức nhánh dưới đọc từ ảnh quét bị cắt mép)</i>`,
 o:[R`$f(0)=0$.`,R`$\lim\limits_{x\to0^+}f(x)=2$.`,R`$\lim\limits_{x\to0}f(x)=0$.`,R`$f(x)$ liên tục tại $x_0=0$.`],a:[true,true,false,false],
 sol:R`$f(0)=0$ ✓. $\lim_{x\to0^+}(x^2+2)=2$ ✓. $\lim_{x\to0^-}f=0\ne2$ nên không tồn tại $\lim_{x\to0}f$ ⇒ ✗. Do đó $f$ gián đoạn tại $0$ ⇒ ✗.`,rev:''},
{id:'dvt5-II-02',no:'Phần II – Câu 2',type:'tf',lesson:'l10',lv:'VD',q:R`Cho hình hộp $ABCD.A'B'C'D'$. Gọi $M,N,P$ lần lượt là trung điểm các cạnh $AD,BC$ và $CC'$. Xét tính đúng sai của các khẳng định sau:`,fig:figBox,
 o:[R`$(MNP)$ song song với $(BC'D')$.`,R`$MN$ song song với $C'D'$.`,R`$NP$ cắt $A'B'$.`,R`$NP$ song song với mặt phẳng $(ADD'A')$.`],a:[true,true,false,true],
 sol:R`$MN\parallel AB\parallel C'D'$ ✓ (b). $NP\parallel BC'$ (đường trung bình tam giác $BCC'$). $MN\parallel C'D'$ và $NP\parallel BC'$, hai đường cắt nhau của $(MNP)$ song song với hai đường của $(BC'D')$ ⇒ $(MNP)\parallel(BC'D')$ ✓ (a). $NP\subset(BCC'B')$ mà $A'B'\cap(BCC'B')=\{B'\}$, $B'\notin NP$ nên $NP$ không cắt $A'B'$ ✗ (c). $(BCC'B')\parallel(ADD'A')$ nên $NP\parallel(ADD'A')$ ✓ (d).`,rev:''}
];
const e4=T11.exams.find(e=>e.id==='dvt-4');
if(e4){e4.items.push(essay4);e4.title='Đề 4 – Phần I Câu 1–4, 11';e4.src='DVT tr.6–7';
 e4.missing='Câu 5–10 (tờ ảnh quét bị cắt; Câu 10 chỉ còn phương án, mất phần đề) và Câu 12; Câu 11 mất phương án nên để dạng tự luận.';}
T11.exams.push({id:'dvt-5',school:'THPT Dương Văn Thì',title:'Đề 5 – Phần I Câu 1–5, Phần II',src:'DVT tr.8–9',minutes:0,
 missing:'Phần I Câu 6 trở đi (ảnh dừng ở hình của Câu 6; trang kế chỉ còn phương án rời), Phần III–IV.',items:D5});
})();
