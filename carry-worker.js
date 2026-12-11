/* Local Web Worker: no account credentials, server calls, or storage mutations. */
importScripts('./xt-training.js?v=6','./treasure-guide.js?v=2','./area-guide.js?v=3','./pick-stats.js?v=11','./battle-planner.js?v=18','./carry-planner.js?v=7');
self.onmessage=event=>{
 try{const result=friendaCarryPlan(event.data,info=>self.postMessage({type:'progress',...info}));self.postMessage({type:'result',result});}
 catch(e){self.postMessage({type:'error',message:String(e?.message||e)});}
};
