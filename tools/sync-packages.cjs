'use strict';
// 人手で書いた説明と検証記録は維持し、索引由来の版・参照先だけを同期する。
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const dir = path.resolve(process.argv[2] || '../jp');
const index = fs.readFileSync(path.join(dir,'registry/index.json'),'utf8');
const packages = JSON.parse(index).packages;
const git = (...args) => execFileSync('git',args,{cwd:dir,encoding:'utf8'});
const commit = git('rev-parse','HEAD').trim();
assert.equal(git('show','HEAD:registry/index.json'),index,'未コミットの索引です');
const file = path.join(__dirname,'../pages/packages.html');
const before = fs.readFileSync(file,'utf8');
const seen = new Set();
let html = before.replace(/(<tr data-package-row="([^"]+)"[^>]*>.*?<\/td><td><code>)[\d.]+/g,
  (_,prefix,id)=>prefix+packages[id].version);
html = html.replace(/<article class="package-entry" data-package="([^"]+)"[\s\S]*?<\/article>/g,(article,id)=>{
  const pkg = packages[id];
  assert.match(pkg.commit,/^[a-f0-9]{40}$/);
  assert.match(pkg.version,/^\d+\.\d+\.\d+$/);
  assert.match(pkg.source,/^[\w-]+\/[\w.-]+$/);
  assert.ok(!seen.has(id));
  seen.add(id);
  const root = 'https://github.com/'+pkg.source;
  const old = article.match(/\/tree\/([a-f0-9]{40})"/);
  assert.ok(old,id);
  const result = article.replaceAll(old[1],pkg.commit)
    .replaceAll('>'+old[1].slice(0,12)+'<','>'+pkg.commit.slice(0,12)+'<')
    .replace(/(<span class="package-version">)v[\d.]+/,'$1v'+pkg.version)
    .replace(/(<div><dt>.*?Standalone GitHub Release<\/span><\/dt><dd>).*?(<\/dd><\/div>)/,
      '$1<a href="'+root+'/releases/tag/v'+pkg.version+'">v'+pkg.version+'</a>$2');
  assert.ok(result.includes(root+'/tree/'+pkg.commit+'"') && result.includes(root+'/releases/tag/v'+pkg.version+'"'),id);
  return result;
});
assert.equal(seen.size,Object.keys(packages).length);
html = html.replace(/(hajimu\/blob\/)[0-9a-f]{40}(\/(?:registry\/index.json|docs\/PACKAGE_MANAGEMENT_V2.md))/g,(_,a,b)=>a+commit+b)
  .replace(/(Signed official registry<\/span><\/a> \(<code>)[a-f0-9]{12}/,(_,a)=>a+commit.slice(0,12));
const examples = path.join(__dirname,'../pages/examples.html');
const oldExamples = fs.readFileSync(examples,'utf8');
const repos = new Map(Object.values(packages).map(p=>[p.source,p]));
const newExamples = oldExamples
  .replace(/(https:\/\/github.com\/(ReoShiozawa\/[\w-]+)\/blob\/)[a-f0-9]{40}/g,
    (url,prefix,repo)=>repos.has(repo) ? prefix+repos.get(repo).commit : url)
  .replace(/(<code>(\w+)<\/code> )[\d.]+(?= · <code>hajimu pkg add)/g,
    (_,prefix,name)=>prefix+packages[name].version)
  .replace(/(https:\/\/github.com\/(ReoShiozawa\/[\w-]+)\/blob\/[a-f0-9]{40}\/README.md">[^<]+<\/a><\/td>\n<td>)[\d.]+/g,
    (_,prefix,repo)=>prefix+repos.get(repo).version);
for (const [filename,initial,updated] of [[file,before,html],[examples,oldExamples,newExamples]]) {
  if (process.argv.includes('--check')) assert.ok(initial===updated,filename+' に差分があります');
  else fs.writeFileSync(filename,updated);
}
console.log(seen.size+' packages at '+commit.slice(0,12));
