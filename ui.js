export const $=id=>document.getElementById(id);
export const pct=v=>v==null?'—':(v*100).toFixed(1)+'%';
export const num=v=>v==null?'—':v.toFixed(2);
export function chart(canvas,series,{min=0,max=null,format=x=>x.toFixed(0),labels=[]}={}){
  const d=devicePixelRatio||1,w=canvas.clientWidth,h=canvas.clientHeight;
  canvas.width=w*d;canvas.height=h*d;const c=canvas.getContext('2d');c.scale(d,d);
  const l=49,t=15,r=w-15,b=h-29;
  const high=max??Math.max(...series.flatMap(s=>s.values.filter(v=>v!=null)),min+1);
  const y=v=>b-(v-min)/(high-min||1)*(b-t),x=(i,n)=>l+i/(n-1||1)*(r-l);
  c.font='11px system-ui';c.strokeStyle='#35475c';c.fillStyle='#9fb3c7';
  for(let i=0;i<=4;i++){let v=min+(high-min)*i/4,Y=y(v);c.beginPath();c.moveTo(l,Y);c.lineTo(r,Y);c.stroke();c.fillText(format(v),2,Y+4);}
  for(const s of series){c.strokeStyle=s.color;c.lineWidth=2;c.beginPath();let open=false;s.values.forEach((v,i)=>{if(v==null){open=false;return;}const X=x(i,s.values.length),Y=y(v);if(open)c.lineTo(X,Y);else c.moveTo(X,Y);open=true;});c.stroke();}
  if(labels.length){c.fillText(labels[0],l,b+20);let z=labels.at(-1);c.fillText(z,r-c.measureText(z).width,b+20);}
}
export function downloadCsv(name,rows){const blob=new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
