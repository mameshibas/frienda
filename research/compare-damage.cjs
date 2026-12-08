/* node research/compare-damage.cjs diagnostic.json [model] [all|et,sn,...]
 * Input stays local; no uploads, no writes to the app.
 */
const fs=require('node:fs'),path=require('node:path');
const {compare}=require('./damage-models.cjs');
const root=path.resolve(__dirname,'..');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
console.log(JSON.stringify(compare(read,data,process.argv[3]||'current',process.argv[4]||'all'),null,2));
