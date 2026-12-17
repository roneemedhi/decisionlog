import {validateDecision,buildMarkdown} from './logic.js';
const $=id=>document.getElementById(id);
function parse(){const criteria=$('criteria').value.split('\n').filter(Boolean).map(l=>{const[n,w]=l.split(':');return{name:(n||'').trim(),weight:Number(w)||1}});
const options=$('options').value.split('\n').filter(Boolean).map(l=>{const[n,s]=l.split('|');return{name:(n||'').trim(),scores:(s||'').split(',').map(x=>Math.min(5,Math.max(1,Number(x)||1)))}});
return{title:$('title').value,context:$('context').value,criteria,options,risks:$('risks').value,revisit:$('revisit').value};}
$('build').onclick=()=>{const d=parse();const err=validateDecision(d);$('err').textContent=err;if(err)return;const md=buildMarkdown(d);$('out').textContent=md;localStorage.setItem('decisionlog',md);};
$('sample').onclick=()=>{$('title').value='Pick onboarding flow';$('context').value='Most drop-off happens at step 2 of signup.';$('risks').value='Less profile data upfront, so personalisation starts thinner.';$('build').click();};
$('copy').onclick=async()=>{await navigator.clipboard.writeText($('out').textContent);$('msg').textContent='Markdown copied.';};
$('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('out').textContent],{type:'text/markdown'}));a.download='decision.md';a.click();};
$('theme').onclick=()=>document.body.classList.toggle('dark');
const saved=localStorage.getItem('decisionlog');if(saved)$('out').textContent=saved;
