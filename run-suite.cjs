const fs=require('fs'); const path=require('path'); const {spawnSync}=require('child_process');
const id=process.env.STUDENT_ID||'23120058'; const browsers=['chromium','firefox','webkit']; const features=['fr05','fr11','fr16']; const summary=[];
for(const f of features) for(const browser of browsers){
 const dir=path.join('reports',`${f}-${browser}`); fs.rmSync(dir,{recursive:true,force:true});
 const env={...process.env,STUDENT_ID:id,REPORT_DIR:dir};
 const result=spawnSync(process.execPath,['node_modules/@playwright/test/cli.js','test',`tests/${f}.spec.js`,`--project=${browser}`],{stdio:'inherit',env});
 const timestamp=new Date().toISOString(); const html=path.join(dir,'index.html');
 if(fs.existsSync(html)){let doc=fs.readFileSync(html,'utf8');const metadata=`<div style="position:fixed;bottom:0;left:0;right:0;background:#10233f;color:white;padding:8px 16px;font:14px Arial;z-index:99999">Run by: ${id} | Run timestamp: ${timestamp}</div>`;doc=doc.replace('</body>',`${metadata}</body>`);fs.writeFileSync(html,doc);}
 summary.push({feature:f,browser,exitCode:result.status,timestamp,report:html});
}
fs.writeFileSync('reports/execution-summary.json',JSON.stringify({runBy:id,generatedAt:new Date().toISOString(),runs:summary},null,2));
if(summary.some(x=>x.exitCode!==0)) process.exitCode=1;
const summarized=spawnSync(process.execPath,['summarize-reports.cjs'],{stdio:'inherit'});
if(summarized.status!==0) process.exitCode=1;
