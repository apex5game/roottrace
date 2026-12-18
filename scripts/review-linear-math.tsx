/** Render an offline worksheet. No candidate content is imported by the production web app. */
import fs from 'node:fs';
import { fingerprint, originalId } from './linear-review.ts';
import approvals from './seed/math-linear-approvals.json';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { QuestionSchema, type Question } from '../src/schema/index.ts';
import { MathDiagram } from '../src/web/components/MathDiagram.tsx';
import { LINEAR_PARALLELS } from './seed/math-linear-parallels.ts';

const originals = new Map<string, Question>();
for (const row of JSON.parse(fs.readFileSync('data/questions.json', 'utf8'))) {
  if (row.role !== 'practice') originals.set(row.id, QuestionSchema.parse(row));
}

// Native MathML keeps the document portable without a font server or CDN.
function Formula({ text }: { text: string }) {
  return <>{text.split('$').map((part, i) => i % 2
    ? <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(part, { output: 'mathml' }) }} />
    : part.replaceAll('**', ''))}</>;
}

function Prompt({ q }: { q: Question }) {
  return <>
    <p><Formula text={q.prompt} /></p>
    {q.diagram && <MathDiagram diagram={q.diagram} />}
    {q.question_type === 'choice' && <ol type="A">
      {q.options.map((o) => <li key={o.key}><Formula text={o.label} /></li>)}
    </ol>}
  </>;
}

function Item({ q, n }: { q: Question; n: number }) {
  if (q.question_type !== 'choice' && q.question_type !== 'numeric_or_fraction') throw Error(q.id);
  const id = originalId(q);
  const original = originals.get(id)!;
  const approved = (approvals as { id: string }[]).some((item) => item.id === q.id);
  return <article data-id={q.id} data-content={fingerprint(original, q)}>
    <small>{n} / {LINEAR_PARALLELS.length}　{q.diagnostic_parallel_of === 'primary' ? '探查题' : '确认题'}　{q.id}</small>
    <Prompt q={q} />
    {approved && <p>已纳入正式题库</p>}
    <label>我的答案 <input className="answer" placeholder={q.question_type === 'choice' ? '填选项字母' : '数字或分数，不带单位'} aria-label={'第' + n + '题答案'} /></label>
    <details>
      <summary>核对答案、解析与原题</summary>
      <h3>参考答案　{q.question_type === 'choice' ? q.correct_option : q.correct_value + (q.unit ?? '')}</h3>
      <p><Formula text={q.solving_tip ?? ''} /></p>
      <p><Formula text={q.explanation} /></p>
      <p><Formula text={q.pitfall_summary ?? ''} /></p>
      <p><Formula text={q.core_understanding ?? ''} /></p>
      <p><Formula text={q.extension_tip ?? ''} /></p>
      <h3>对照原题　{id}</h3>
      <Prompt q={original} />
      <label>审核意见 <select><option>待核对</option><option>通过</option><option>退回修改</option></select></label>
      <textarea aria-label="差异与修改建议" placeholder="记录考点、难度、答案或讲解中的差异" rows={2} />
    </details>
  </article>;
}

const cards = renderToStaticMarkup(<>{LINEAR_PARALLELS.map((q, i) =>
  <Item key={q.id} q={q} n={i + 1} />)}</>);
const html = `<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>一次函数 · 平行题复核</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:800px;padding:0 16px 80px;background:#f6f6f0;color:#203634;font:16px/1.75 system-ui,sans-serif}
h1{font-size:26px;margin:32px 0 4px}small,summary,h3{color:#11665a;font-weight:650}h3{font-size:15px;margin-bottom:0}
header{display:flex;gap:10px;flex-wrap:wrap;align-items:center;position:sticky;top:0;background:#f6f6f0;padding:10px 0;border-bottom:1px solid #d7e0d9}
header span{margin-right:auto}article{background:white;border:1px solid #dee5df;padding:clamp(14px,4vw,28px);border-radius:14px;margin-top:16px;overflow-wrap:anywhere;scroll-margin-top:140px}
details{margin-top:14px;padding-top:12px;border-top:1px solid #dce6e1}summary,button{cursor:pointer}
input,select,button,textarea{border:1px solid #a9c5bc;font:inherit;border-radius:7px;padding:4px 9px;max-width:100%}
input{width:145px}.answer{width:220px}textarea{width:100%;margin-top:12px}button{background:#115b52;color:white;border:0;padding:7px 15px}
#restore{width:100%}#notice{color:#8a371d}header{z-index:1}
p{white-space:pre-line}figure{margin:8px 0}svg{width:100%;max-width:460px}figcaption{font-size:13px;color:#526562}
math{font-size:1.1em}li{margin:6px 0}ol{padding-left:25px}
@media print{header,summary,input,select,textarea,label{display:none}article{break-inside:avoid}}
</style>
<h1>一次函数 · 平行题复核</h1>
<p>请先独立作答，再展开核对答案、干扰项和讲解。考点相同、难度未增加时再选“通过”。可分批导出，打开本页后用记录文件接着审核。导出不会更改正式题库。</p>
<label>恢复已导出的审核记录 <input type="file" id="restore" accept=".json,application/json"></label>
<p id="notice" role="status"></p>
<header><span id="progress" aria-live="polite"></span><label>复核人 <input id="name" placeholder="个人或小组署名"></label><button>导出审核记录</button></header>
<main>${cards}</main>
<script>
const list = [...document.querySelectorAll('article')];
const records = () => list.map(a => ({
  id:a.dataset.id, sha256:a.dataset.content, answer:a.querySelector('input').value,
  decision:a.querySelector('select').value, note:a.querySelector('textarea').value
}));
function update(){
  const done=records().filter(r=>r.decision!=='待核对').length;
  document.getElementById('progress').textContent='已核对 '+done+' / '+list.length;
}
const notice=document.getElementById('notice');
let dirty=false;
document.addEventListener('input',event=>{if(event.target.id!=='restore') dirty=true;});
window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
document.getElementById('restore').onchange=async(event)=>{
  const file=event.target.files[0];
  if(!file)return;
  event.target.value='';
  if(dirty){notice.textContent='请先导出当前修改，再恢复其他记录。';return;}
  try{
    const data=JSON.parse(await file.text());
    if(!Array.isArray(data.items)||typeof data.reviewer!=='string')throw Error();
    const items=new Map(data.items.map(row=>[row.id,row]));
    if(items.size!==list.length||data.items.length!==list.length)throw Error();
    const rows=list.map(a=>{
      const row=items.get(a.dataset.id);
      if(!row||row.sha256!==a.dataset.content||typeof row.answer!=='string'||typeof row.note!=='string'||
          !['通过','退回修改','待核对'].includes(row.decision))throw Error();
      return row;
    });
    if(dirty){notice.textContent='页面已有新修改，未恢复记录。';return;}
    list.forEach((a,i)=>{
      a.querySelector('input').value=rows[i].answer;
      a.querySelector('select').value=rows[i].decision;
      a.querySelector('textarea').value=rows[i].note;
      a.querySelector('details').open=false;
    });
    document.getElementById('name').value=data.reviewer;
    update();
    notice.textContent='已恢复审核记录，未提交到题库。';
  }catch{notice.textContent='文件格式或题目版本不匹配，当前作答保持不变。';}
};
document.addEventListener('change',update);
update();
document.querySelector('button').onclick=()=>{
  const now=new Date();
  const content={reviewer:document.getElementById('name').value.trim(),exportedAt:now.toISOString(),items:records()};
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(content,null,2)],{type:'application/json'}));
  a.download='linear-math-review.json';
  a.click();
  dirty=false;
  notice.textContent=content.reviewer?'请核对下载的 JSON 文件。正式入库前会再次检查署名、题面版本和作答。':'已导出草稿。填写复核人署名后再提交审核记录。';
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
</script></html>`;
fs.mkdirSync('.tmp', { recursive: true });
fs.writeFileSync('.tmp/linear-math-review.html', html);
console.log(`Generated .tmp/linear-math-review.html (${LINEAR_PARALLELS.length} items)`);
