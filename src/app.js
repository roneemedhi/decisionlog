import {validateDecision,buildMarkdown,sanitizeDecision} from './logic.js';
const $=id=>document.getElementById(id);
function parse(){const criteria=$('criteria').value.split('\n').filter(Boolean).map(l=>{const[n,w]=l.split(':');return{name:(n||'').trim(),weight:Number(w)}});
const options=$('options').value.split('\n').filter(Boolean).map(l=>{const[n,s]=l.split('|');return{name:(n||'').trim(),scores:(s||'').split(',').map(x=>Number(x))}});
return{title:$('title').value,context:$('context').value,criteria,options,risks:$('risks').value,revisit:$('revisit').value};}
$('build').onclick=()=>{const{decision:d,notes}=sanitizeDecision(parse());const err=validateDecision(d);$('err').textContent=err||notes.join(' ');if(err)return;const md=buildMarkdown(parse());$('out').textContent=md;localStorage.setItem('decisionlog',md);};
$('sample').onclick=()=>{$('title').value='Pick onboarding flow';$('context').value='Most drop-off happens at step 2 of signup.';$('risks').value='Less profile data upfront, so personalisation starts thinner.';$('build').click();};
$('copy').onclick=async()=>{await navigator.clipboard.writeText($('out').textContent);$('msg').textContent='Markdown copied.';};
$('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('out').textContent],{type:'text/markdown'}));a.download='decision.md';a.click();};
const saved=localStorage.getItem('decisionlog');if(saved)$('out').textContent=saved;
