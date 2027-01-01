// Audit #5: common.js satu-satunya sumber bersama; game.js tidak boleh
// menduplikasi, dan 23 halaman game harus memuat common.js sebelum game.js.
const fs=require("fs"),path=require("path");
let fail=0;
const common=fs.readFileSync("common.js","utf8"),game=fs.readFileSync("game.js","utf8");
for(const name of ["SUPABASE_URL","SUPABASE_KEY","GAME_LINKS","GAME_PAGES"]){
  if(!new RegExp("var "+name+" =").test(common)){console.error(name,"tidak ada di common.js");fail=1;}
  if(new RegExp("var "+name+" =").test(game)){console.error(name,"masih duplikat di game.js");fail=1;}
}
const pages=fs.readdirSync(".").filter(d=>fs.existsSync(path.join(d,"index.html"))&&fs.readFileSync(path.join(d,"index.html"),"utf8").includes("game.js"));
if(pages.length!==23){console.error("halaman game",pages.length,"bukan 23");fail=1;}
for(const p of pages){
  const h=fs.readFileSync(path.join(p,"index.html"),"utf8");
  const ci=h.indexOf("../common.js"),gi=h.indexOf("../game.js");
  if(ci<0||gi<0||ci>gi){console.error(p,"common.js tidak sebelum game.js");fail=1;}
  if(!h.includes("Content-Security-Policy")){console.error(p,"tanpa CSP");fail=1;}
  if(h.includes('src="//gc.zgo.at')){console.error(p,"goatcounter protocol-relative");fail=1;}
}
console.log(fail?"DRIFT":"shared OK ("+pages.length+" halaman)");process.exit(fail);
