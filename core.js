// Deterministic experiments; all generated records are synthetic.
export function rng(seed=42) {
  let x=seed>>>0;
  return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296;};
}
export function sampleCases(n=1200,seed=42){
  const r=rng(seed);return Array.from({length:n},(_,i)=>{
    const group=i%2?'B':'A', latent=.05+.90*r(), label=Number(r()<latent);
    const score=Math.max(.001,Math.min(.999,latent+(group==='B'?.12:-.02)+(r()-.5)*.24));
    return {group,label,score};
  });
}
export function reviewPolicy(rows,threshold,reviewCost=1,errorCost=8){
  if(!rows.length||threshold<.5||threshold>1||reviewCost<0||errorCost<0)throw Error('Invalid policy inputs');
  let accepted=0,wrong=0,reviews=0;const groups={};
  for(const row of rows){
    const g=groups[row.group]??={n:0,accepted:0,wrong:0};g.n++;
    if(Math.max(row.score,1-row.score)<threshold){reviews++;continue;}
    accepted++;g.accepted++;
    if(Number(row.score>=.5)!==row.label){wrong++;g.wrong++;}
  }
  return {n:rows.length,coverage:accepted/rows.length,accuracy:accepted?1-wrong/accepted:null,reviews,wrong,cost:(reviews*reviewCost+wrong*errorCost)/rows.length,
    groups:Object.fromEntries(Object.entries(groups).map(([k,g])=>[k,{coverage:g.accepted/g.n,accuracy:g.accepted?1-g.wrong/g.accepted:null}]))};
}
export function demandSeries(n=154,seed=31){
  const r=rng(seed);return Array.from({length:n},(_,i)=>Math.max(0,Math.round(38+.14*i+[0,-4,-2,3,8,19,12][i%7]+(r()-.5)*18+(i%31===0?20:0))));
}
export const predictors={
  'Last observation':h=>h.at(-1),
  '7-day seasonal naive':h=>h.at(-7),
  '7-day moving mean':h=>h.slice(-7).reduce((a,b)=>a+b,0)/7,
  'Seasonal trend':h=>Math.max(0,h.at(-7)+(h.slice(-7).reduce((a,b)=>a+b,0)-h.slice(-14,-7).reduce((a,b)=>a+b,0))/7)
};
export function backtest(series,{start=84,buffer=0,shortage=5,holding=1}={}){
  if(start<14||start>=series.length||buffer<0||shortage<0||holding<0)throw Error('Invalid backtest inputs');
  return Object.entries(predictors).map(([name,predict])=>{
    const points=[];let abs=0,sq=0,actualSum=0,cost=0,stockouts=0;
    for(let t=start;t<series.length;t++){
      const actual=series[t],forecast=predict(series.slice(0,t)),order=Math.ceil(Math.max(0,forecast+buffer)),err=actual-forecast;
      abs+=Math.abs(err);sq+=err*err;actualSum+=actual;
      cost+=Math.max(0,actual-order)*shortage+Math.max(0,order-actual)*holding;
      stockouts+=Number(actual>order);points.push({t,actual,forecast,order});
    }
    const n=points.length;return {name,mae:abs/n,rmse:Math.sqrt(sq/n),wape:actualSum?abs/actualSum:null,cost:cost/n,stockoutRate:stockouts/n,points};
  });
}
