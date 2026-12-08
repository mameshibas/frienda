/* Local Web Worker: no account credentials, server calls, or storage mutations. */
importScripts('./xt-training.js?v=5','./treasure-guide.js?v=2','./area-guide.js?v=2','./pick-stats.js?v=10','./battle-planner.js?v=13','./carry-planner.js?v=4');
self.onmessage=event=>{
 try{const result=friendaCarryPlan(event.data,info=>self.postMessage({type:'progress',...info}));self.postMessage({type:'result',result});}
 catch(e){self.postMessage({type:'error',message:String(e?.message||e)});}
};
