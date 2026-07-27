/* 级别体系: 3D 合成聚合 + 3D/1M 分析级贯通 + 权重表键位 */
import { aggregateCandles } from "../src/lib/bitget.js";
import { analyze } from "../src/lib/indicators.js";
let ok=0,no=0; const T=(n,c)=>{console.log((c?"✅":"❌"),n); c?ok++:no++;};

/* 1) 1D×3 → 3D 桶聚合 */
const D=86400e3, t0=Math.floor(1700000000000/(3*D))*(3*D);
const days=Array.from({length:6},(_,i)=>({t:t0+i*D,o:100+i,h:105+i,l:95+i,c:101+i,v:10}));
const agg=aggregateCandles(days,3*D);
T("6日K→2根3日K", agg.length===2);
T("聚合OHLCV正确", agg[0].o===100&&agg[0].h===107&&agg[0].l===95&&agg[0].c===103&&agg[0].v===30&&agg[1].o===103&&agg[1].c===106);

/* 2) 3D/1M 为分析级 (不出方向) + tfLabel 中文 */
function mkCandles(){const cs=[];let c=60000;for(let i=0;i<80;i++){const o=c;c=o+(i%3?-120:200);cs.push({t:1700000000000+i*3600e3,o,h:Math.max(o,c)+80,l:Math.min(o,c)-80,c,v:100});}return cs;}
const nd=(candles)=>({ticker:{last:candles[candles.length-1].c,high:62000,low:58000,change:0.01,vol:5000,oi:5000,bid:0,ask:0,t:Date.now()},candles,book:{bids:[[59000,1]],asks:[[61000,1]]},derivs:{},sentiment:null,divMap:null,trendMap:null});
const s3=analyze(nd(mkCandles()),"3D","均衡").signal;
const s1m=analyze(nd(mkCandles()),"1M","均衡").signal;
T("3D=分析级+中文名", s3.dirType==="flat"&&s3.gateNote==="分析级别"&&s3.timeframe==="3日线");
T("1M=分析级+中文名", s1m.dirType==="flat"&&s1m.gateNote==="分析级别"&&s1m.timeframe==="月线");

/* 3) 策略级仍为 1h/2h/4h */
const s4=analyze(nd(mkCandles()),"4h","均衡").signal;
T("4h 仍为策略级", s4.gateNote!=="分析级别");
console.log(`\n${ok} 通过 / ${no} 失败`); if(no) process.exit(1);
