// Reads the previous design: run "git show 82b7a94:ai/index.html" to get that file first.
// data for the city comes straight out of the live AI page, so the two never drift apart
const fs=require('fs'),vm=require('vm');const A='/home/claude/aisite/ai/';
const L=fs.readFileSync(A+'index.html','utf8').split('\n');const a=L.findIndex(x=>/^const T=\{/.test(x)),z=L.findIndex(x=>/^const WHENS=/.test(x));
const names='T SIX SB SBSOON SBM TD TDSOON TDM TDCANS EB STORM SEVEN PROMPTS BRANDS FILMS REELS STILLS SERVICES STEPS DOCS COMPARE PACKS FAQS NEEDS WHENS'.split(' ');
const D=vm.runInNewContext('(()=>{'+L.slice(a,z+1).join('\n')+'\n;return {'+names.join(',')+'}})()',{});
D.T.en.ebC2=`${D.EB.length} episodes produced · all 10 written`;D.T.ar.ebC2='٥ حلقات منتَجة · ١٠ حلقات مكتوبة';
fs.writeFileSync('/home/claude/city/data.json',JSON.stringify(D));for(const n of names)console.log(n,Array.isArray(D[n])?D[n].length:Object.keys(D[n]).length);
const ids=[...D.FILMS.map(f=>f.id),...D.REELS.map(f=>f.id),'sb-hook','td-hook','eb-hook','sp-hook','sixseconds','sevenlives','onewish'];const st=D.STILLS.map(s=>s[0]);
fs.writeFileSync('/home/claude/city/thumbs.json',JSON.stringify([...ids.map(i=>[i,`p/${i}.jpg`]),...st.map(i=>[i,`i/${i}.jpg`])]));
