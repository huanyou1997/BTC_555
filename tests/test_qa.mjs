/* 答疑助手: 动态上下文回答 + 静态知识库命中 + 兜底 */
global.localStorage = { _m:{}, getItem(k){return this._m[k]??null;}, setItem(k,v){this._m[k]=String(v);}, removeItem(k){delete this._m[k];} };
const { answerQuestion, QUICK, WELCOME } = await import("../src/lib/qa.js");
let ok=0,no=0; const T=(n,c)=>{console.log((c?"✅":"❌"),n); c?ok++:no++;};
const A=(q,ctx)=>answerQuestion(q,ctx).text;

const condsWait=[{id:1,tier:"前瞻",ok:true,name:"空间",desc:"9%"},{id:2,tier:"前瞻",ok:false,name:"量能趋势",desc:"2波(需≥3)"},{id:3,tier:"前瞻",ok:true,name:"K线过程",desc:"长下影3x"},{id:4,tier:"前瞻",ok:false,name:"订单簿",desc:"无异常"},{id:5,tier:"决策",ok:true,name:"量价背离",desc:"-54%"},{id:6,tier:"决策",ok:false,name:"K线组合",desc:"1根(需≥2)"}];
const ctxWait={data:{score:9,price:62800,rsi:31,regime:"过渡/转折",trend:"空头趋势",signal:{dirType:"flat",gateNote:"",watchDir:"long",timeframe:"1小时",conditions:condsWait,confluence:{bull:3,bear:2}},theory:{agree:{text:"2/4 看空"},dow:{trend:"下降趋势"},elliott:{note:"疑似第3浪"},wyckoff:{phase:"下跌行进段"},chan:{pos:"笔数不足",signal:null}}},tf:"1h",risk:"均衡",hist:[]};
T("为什么观望→引用分数门与六条件", /17/.test(A("为什么现在是观望?",ctxWait))&&/1✓|监视/.test(A("为什么一直观望",ctxWait)));
const ctxCons={...ctxWait,data:{...ctxWait.data,signal:{...ctxWait.data.signal,gateNote:"因子共识不足"}}};
T("共识不足→解释净差规则", /净差\s*≥?2|净差 ≥2/.test(A("怎么不出信号",ctxCons)));
const ctxAna={...ctxWait,data:{...ctxWait.data,signal:{...ctxWait.data.signal,gateNote:"分析级别",timeframe:"月线"}}};
T("分析级→指路策略级", /1h \/ 2h \/ 4h|策略级/.test(A("为什么没有策略",ctxAna)));

const sigConf={dirType:"long",dir:"做多",tier:"确认",timeframe:"1小时",entryLow:62000,entryHigh:62400,sl:61300,tp1:63500,tp2:64800,rr1:2.1,riskPct:1,batches:[{k:"批1·试仓",v:"回踩进场"},{k:"批2",v:"…"},{k:"批3",v:"…"}],conditions:condsWait,confluence:{bull:6,bear:1}};
const ctxConf={...ctxWait,data:{...ctxWait.data,signal:sigConf}};
T("确认态→复述完整计划", /62,000|62000/.test(A("现在怎么操作",ctxConf).replace(/,/g,""))&&/批1/.test(A("怎么操作",ctxConf)));
const ctxProbe={...ctxWait,data:{...ctxWait.data,signal:{...sigConf,tier:"预备",riskPct:0.5,setup:{missing:["⑥连续2根阳线或★2组合形态 (现1根)"]}}}};
T("试探态→半仓解释", /一半|半仓|试探/.test(A("现在能做多吗",ctxProbe)));
T("还差什么→透传missing", /⑥/.test(A("还差什么条件",ctxProbe)));
T("胜率→空记录引导", /还没有|积累/.test(A("胜率怎么样",ctxWait)));
const ctxHist={...ctxWait,hist:[{pnlR:2.3,pnlPct:2.3},{pnlR:-1,pnlPct:-1}]};
T("胜率→统计汇总", /50%|盈利因子/.test(A("我的战绩如何",ctxHist)));

T("静态: 三段式背离", /枢轴|逐级/.test(A("什么是三段式背离",ctxWait)));
T("静态: 威科夫Spring", /假跌破|收回/.test(A("威科夫的spring是什么",ctxWait)));
T("静态: 缠论三买", /中枢|上沿/.test(A("缠论三买",ctxWait)));
T("静态: 六维条件", /前瞻|决策/.test(A("六维条件分别是什么",ctxWait)));
T("静态: RR门", /1.8/.test(A("盈亏比要求多少",ctxWait)));
T("静态: 切级别保留", /8 小时|独立/.test(A("切换级别计划会丢吗",ctxWait)));
T("兜底: 未知问题给主题清单", /主题|可以问/.test(A("今天天气怎么样",ctxWait)));
T("导出: WELCOME/QUICK", typeof WELCOME==="string"&&Array.isArray(QUICK)&&QUICK.length>=4);
console.log(`\n${ok} 通过 / ${no} 失败`); if(no) process.exit(1);
