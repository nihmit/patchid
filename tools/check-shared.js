// Cek GAME_LINKS/GAME_PAGES common.js vs game.js tetap sama (temuan audit #5).
const fs=require("fs");
function block(file,name){const s=fs.readFileSync(file,"utf8");const m=s.match(new RegExp("var "+name+" = (\\{[\\s\\S]*?\\n\\});"));if(!m)throw new Error(name+" tidak ada di "+file);return eval("("+m[1]+")");}
let fail=0;
for(const name of ["GAME_LINKS","GAME_PAGES"]){
  const a=block("common.js",name),b=block("game.js",name);
  const ka=Object.keys(a).sort(),kb=Object.keys(b).sort();
  if(JSON.stringify(ka)!==JSON.stringify(kb)){console.error(name,"kunci beda");fail=1;continue;}
  for(const k of ka)if(a[k]!==b[k]){console.error(name,k,"beda");fail=1;}
}
console.log(fail?"DRIFT":"shared OK");process.exit(fail);
