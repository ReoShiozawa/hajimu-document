'use strict';
// node scripts/catalog.cjs /path/to/hajimu [--check]
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(process.argv[2] || '../jp');
const registry=require(path.join(root,'registry/index.json')).packages;
const api=require(path.join(root,'tools/api.json'));
const en={
  jp_cel:'Read and edit XLSX sheets, CSV, cells and ranges',
  engine_core:'ECS, render graph, virtual file system, input and tasks',
  engine_2d:'2D physics and tile maps', engine_3d:'OpenGL 3D engine',
  engine_audio:'Music and sound effects',engine_physics:'Rigid bodies, colliders and joints',
  engine_render:'SDL2 and OpenGL 2D rendering',engine_rpg:'Battles, dialogue and saves',
  engine_ui:'In-game interfaces',hajimu_gui:'Desktop applications',
  hajimu_web:'HTTP routes, sessions and templates',hajimu_discord:'Discord Gateway and REST API',
  hajimu_sqlite:'Local SQLite databases',hajimu_postgres:'PostgreSQL connections and queries',
  hajimu_image:'Create, convert and resize PNG and JPEG images',
  hajimu_plot:'SVG and PNG charts and scatter plots',hajimu_dataframe:'Joins, missing values and pivot tables',
  hajimu_test:'Assertions, test summaries and JUnit XML',hajimu_zip:'Create ZIP archives and extract individual entries',
  hajimu_python:'Call CPython functions',hajimu_ml:'Scaling, linear regression, k-NN and model evaluation',
  hajimu_serial:'Read and write serial ports',hajimu_camera:'Capture still frames with FFmpeg',
  hajimu_pdf:'A4 PDF reports',hajimu_browser:'Drive a local WebDriver session'
};
assert.deepEqual(Object.keys(en).sort(),Object.keys(registry).sort());
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const rows=Object.keys(registry).sort().map(id=>{
  const p=registry[id], info=api.packages[id];
  assert.equal(p.version,info.version);
  assert.match(p.source,/^[\w.-]+\/[\w.-]+$/);
  assert.match(p.commit,/^[0-9a-f]{40}$/);
  const targets=['macos-arm64','linux-x64','windows-x64'].filter(k=>p[k]).join(', ');
  return '                            <tr><th scope="row"><a href="https://github.com/'+p.source+'/tree/'+p.commit+'">'+escape(id)+'</a></th>'+
    '<td>'+escape(p.version)+'</td><td>'+info.names.length+'</td><td><span class="i18n-ja">'+escape(p.description)+
    '</span><span class="i18n-en">'+escape(en[id])+'</span></td><td>'+targets+'</td></tr>';
});
const file=path.join(__dirname,'../pages/packages.html');
const text=fs.readFileSync(file,'utf8');
const start='<!-- registry:start -->',end='<!-- registry:end -->';
const i=text.indexOf(start),j=text.indexOf(end);
assert(i>=0 && j>i);
const updated=text.slice(0,i+start.length)+'\n'+rows.join('\n')+'\n                            '+text.slice(j);
if (process.argv.includes('--check')) assert(text===updated,'Package catalog is out of date');
else fs.writeFileSync(file,updated);
console.log(rows.length+' packages');
