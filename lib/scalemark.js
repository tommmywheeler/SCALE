/* SCALE wordmark as a pixel mask, sampled at any grid size (smaller grid = more pixels) */
window.ScaleMark=(()=>{const st={W:0,H:0,u:0,a:null},cache={};
  const ready=document.fonts.load('700 40px "PP NeueBit"').then(()=>{const Fs=400,sp=.05*Fs,o=document.createElement('canvas'),x=o.getContext('2d'),font=`700 ${Fs}px "PP NeueBit"`;x.font=font;let w=0;for(const ch of 'SCALE')w+=x.measureText(ch).width+sp;w-=sp;
    o.width=Math.ceil(w)+40;o.height=Fs*1.5;x.font=font;x.fillStyle='#fff';let cx=20;for(const ch of 'SCALE'){x.fillText(ch,cx,Fs*1.1);cx+=x.measureText(ch).width+sp}
    const d=x.getImageData(0,0,o.width,o.height).data,W0=o.width,H0=o.height,on=(i,j)=>d[(j*W0+i)*4+3]>128;let x0=W0,x1=0,y0=H0,y1=0;for(let j=0;j<H0;j++)for(let i=0;i<W0;i++)if(on(i,j)){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
    const runs={};for(let j=y0;j<=y1;j+=2){let cur=on(x0,j),run=0,seen=false;for(let i=x0;i<=x1;i++){const v=on(i,j);if(v===cur)run++;else{if(seen&&run>2)runs[run]=(runs[run]||0)+1;seen=true;cur=v;run=1}}}
    const ks=Object.keys(runs).map(Number).sort((a,b)=>a-b),u0=ks.find(k=>runs[k]>=4)||ks[0];
    st.W=x1-x0+1;st.H=y1-y0+1;const cols=Math.round(st.W/u0);st.u=st.W/cols;st.a=new Uint8Array(st.W*st.H);for(let j=0;j<st.H;j++)for(let i=0;i<st.W;i++)st.a[j*st.W+i]=on(x0+i,y0+j)?1:0;st.cols=cols;st.rows=Math.round(st.H/st.u)});
  /* k = grid size in native pixels: 4 = four native pixels per cell (coarse), 1 = native, .25 = each native pixel split 4 × 4 */
  const sample=k=>{const key=k.toFixed(4);if(cache[key])return cache[key];const g=st.u*k,cols=Math.max(1,Math.round(st.W/g)),rows=Math.max(1,Math.round(st.H/g)),gx=st.W/cols,gy=st.H/rows,c=new Uint8Array(cols*rows);
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let n=0,t=0;const sx=Math.max(1,gx/4|0),sy=Math.max(1,gy/4|0);for(let y=j*gy+sy/2;y<(j+1)*gy;y+=sy)for(let x=i*gx+sx/2;x<(i+1)*gx;x+=sx){t++;n+=st.a[(y|0)*st.W+(x|0)]}c[j*cols+i]=n/t>.5?1:0}
    return cache[key]={cols,rows,c}};
  return{ready,sample,get W(){return st.W},get H(){return st.H},get aspect(){return st.H/st.W}}})();
