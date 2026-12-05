const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,AlignmentType,Footer,PageNumber,PageBreak,ImageRun,ExternalHyperlink,LevelFormat,ShadingType,BorderStyle,HeadingLevel,TabStopType}=require('docx');
const c3=require('/home/claude/a12/c3.js');
const REC=process.env.REC, TAG=process.env.TAG||'final-v1';
const BASE='https://github.com/0stra/CISC-699-50--A-2026-Fall---Applied-Project---CryptoBench/blob/'+REC+'/';
const FS=24, FONT='Times New Roman', IMG='/home/claude/cb/analysis/results/';
const N={N_TOTAL:process.env.N_TOTAL,N_COMMITS:process.env.N_COMMITS,N_DOCS:'37',N_RAW:'20',N_RESULTS:'21',N_TEST:'17',N_INV:'15',N_JOURNAL:'12'};
const FIG={gates:['figure_7_gate_status_2026-11-19.png',7.4,5.0],variants:['figure_10_k4_variants_2026-11-19.png',7.2,4.8],zero:['figure_9_zero_classification_2026-11-19.png',7.4,4.6],rules:['figure_3_rule_results_2026-11-05.png',7.2,3.5],claims:['figure_8_claim_record_map_2026-11-19.png',7.4,4.3],arch:['figure_11_architecture_2026-12-05.png',10,4.6],inv:['figure_12_pass_agreement_and_items_2026-12-05.png',10,4]};
function runs(t,base={}){const out=[];const re=/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;let last=0,m;
 while((m=re.exec(t))){if(m.index>last)out.push(new TextRun({text:t.slice(last,m.index),size:FS,...base}));const tok=m[0];
  if(tok.startsWith('**'))out.push(new TextRun({text:tok.slice(2,-2),bold:true,size:FS,...base}));
  else if(tok.startsWith('`'))out.push(new TextRun({text:tok.slice(1,-1),font:'Courier New',size:(base.size||FS)-4}));
  else out.push(new TextRun({text:tok.slice(1,-1),italics:true,size:FS,...base}));last=m.index+tok.length;}
 if(last<t.length)out.push(new TextRun({text:t.slice(last),size:FS,...base}));return out;}
const P=(t,o={})=>new Paragraph({children:runs(t),spacing:{after:130,line:288},...o});
const H1=(t,pb=true)=>new Paragraph({heading:HeadingLevel.HEADING_1,pageBreakBefore:pb,children:[new TextRun({text:t,bold:true,size:32,font:FONT})],spacing:{before:240,after:160},keepNext:true});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:t,bold:true,size:26,font:FONT})],spacing:{before:220,after:90},keepNext:true});
const BL=t=>new Paragraph({numbering:{reference:'bul',level:0},children:runs(t),spacing:{after:80,line:276}});
function FIGB(key,cap){const [f,w,h]=FIG[key];const W=key==='arch'||key==='inv'?600:560;const H=Math.round(W*h/w);
 return [new Paragraph({alignment:AlignmentType.CENTER,keepNext:true,spacing:{before:120,after:60},children:[new ImageRun({type:'png',data:fs.readFileSync(IMG+f),transformation:{width:W,height:H},altText:{title:key,description:cap.slice(0,200),name:key}})]}),
 new Paragraph({children:[new TextRun({text:cap.replace(/`/g,''),size:19})],spacing:{after:220,line:250}})];}
function sub(t){t=t.replace(/\{\{REC\}\}/g,REC).replace(/\{\{TAG\}\}/g,TAG);for(const k in N)t=t.split('{{'+k+'}}').join(N[k]);return t;}
function render(md,heads){const o=[];for(let line of sub(md).split('\n')){if(!line.trim())continue;let m;
 if((m=line.match(/^## (\d+)\. (.*)/))){heads.push([1,m[1]+'. '+m[2]]);o.push(H1(m[1]+'. '+m[2]));}
 else if((m=line.match(/^## (\d+\.\d+) (.*)/))){heads.push([2,m[1]+' '+m[2]]);o.push(H2(m[1]+' '+m[2]));}
 else if((m=line.match(/^\[FIG (\w+)\] (.*)/)))o.push(...FIGB(m[1],m[2]));
 else if(line.startsWith('- '))o.push(BL(line.slice(2)));
 else if((m=line.match(/^(\d+)\. (.*)/)))o.push(new Paragraph({children:runs(m[1]+'. '+m[2]),indent:{left:540,hanging:360},spacing:{after:90,line:276}}));
 else o.push(P(line));}return o;}
const C=(t,sz,o={})=>new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:o.after||120},children:[new TextRun({text:t,size:sz,bold:o.bold,font:FONT})]});
const toc=process.env.TOC?JSON.parse(fs.readFileSync(process.env.TOC)):null;
const heads=[];
const body=render(fs.readFileSync('final_raw.md','utf8'),heads);
const kids=[];
kids.push(new Paragraph({spacing:{before:1600},children:[]}),
 C('CryptoBench: A Feasibility Study of Static Cryptographic Discovery for Post-Quantum Migration Readiness',40,{bold:true,after:360}),
 C('Final Thesis (HU14, CISC 699)',30,{after:300}),
 C('Nitin Prakash',26,{after:60}),C('CISC 699, Harrisburg University',24,{after:60}),C('Supervisor: Dr. Majid Shaalan',24,{after:60}),C('6 December 2026',24,{after:360}),
 new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F2F4F7'},spacing:{after:120,line:276},children:runs('**Status of this thesis.** A feasibility study. Only the Semgrep method has been run, on one public Java file; the three-method comparison is the design target and is not answered. The reference inventory is a reviewed candidate and is not frozen. Dr. Shaalan suggested this title and has not approved the thesis, the scope, the inventory or any claim in it. An AI assistant (Claude) took part in the work; see Section 9 and Appendix B.')}),
 new Paragraph({spacing:{after:120,line:276},children:runs('**Research record cited.** Repository `0stra/CISC-699-50--A-2026-Fall---Applied-Project---CryptoBench`, record commit `'+REC+'`, tag `'+TAG+'`. Audited Assignment 10 release: tag `a10-rc6`. Package contents are listed in Appendix C and in `README.md`.')}));
kids.push(H1('Abstract'));
fs.readFileSync('p_abstract.md','utf8').split('\n').filter(x=>x.trim()&&!x.startsWith('#')).forEach(t=>kids.push(P(sub(t))));
kids.push(P('**Key words:** post-quantum migration; cryptographic inventory; cryptographic discovery; static analysis; CBOM; feasibility study.'));
kids.push(H1('Acknowledgements'));
kids.push(P('I thank Dr. Majid Shaalan for his feedback on every stage of this project and for the suggestion that gave the thesis its title. I thank Gaurav Sharma, who volunteered as a reviewer and made one run of the procedure and one independent source pass; his statements about how he worked (that he used no AI and received no help) are his own and I have not verified them. Claude, an AI assistant made by Anthropic, took part in the work as described in Appendix B. Any errors are mine.'));
// contents
kids.push(H1('Contents'));
if(toc){toc.forEach(([lv,t,pg])=>kids.push(new Paragraph({tabStops:[{type:TabStopType.RIGHT,position:9300,leader:'dot'}],indent:{left:lv==1?0:360},spacing:{after:lv==1?60:30},children:[new TextRun({text:t+'\t'+pg,size:lv==1?22:20,bold:lv==1})]})));}
else heads.forEach(([lv,t])=>kids.push(new Paragraph({indent:{left:lv==1?0:360},children:[new TextRun({text:t,size:20})]})));
kids.push(...body);
// references
const refs=c3.refs.map(r=>{
 if(r.startsWith('Ami, A. S., et al. (2022)'))return 'Ami, A. S., Cooper, N., Kafle, K., Moran, K., Poshyvanyk, D., & Nadkarni, A. (2022). Why crypto-detectors fail: A systematic evaluation of cryptographic misuse detection techniques. *2022 IEEE Symposium on Security and Privacy.* https://doi.org/10.1109/SP46214.2022.00024 † (authors, venue and DOI checked at NSF PAR and the authors’ listing; pages 397–414 in one listing and 614–631 in another, not resolved, so no pages are given)';
 if(r.startsWith('Ami, A. S., Marsden'))return 'Ami, A. S., Marsden, S., Moran, K., Poshyvanyk, D., & Nadkarni, A. (2026). Mutation-based evaluation of cryptographic API misuse detectors. *ACM Transactions on Privacy and Security.* † (authors, venue and year checked at arXiv 2107.07065v6 and NSF PAR; volume 29(2), article 13 and DOI 10.1145/3796221 come from the ACM reference format that I supplied and Claude could not confirm them)';
 return r;});
kids.push(H1('References'));
kids.push(P('† Checked by Claude against a publisher, repository or standards-body page (14 November and 5 December 2026); not shown in the record as read by me in my own words. ‡ Carried over from my earlier assignments and not rechecked. I report having read the key papers, but because the record does not show my notes, every source keeps its mark. Details: `docs/CITATION_CHECK_2026-11-14.md`, `docs/PAPER_REVIEW_2026-12-05.md`.'));
refs.forEach(t=>kids.push(new Paragraph({children:runs(t),indent:{left:720,hanging:720},spacing:{after:110,line:264}})));
// appendix A
const EVX=[
['EV-53','analysis/raw/semgrep_K4_variants_PERSONAL_2026-12-05.txt','my re-run of the twelve variants (P9), raw output, Docker, Semgrep 1.186.0','K4'],
['EV-54','analysis/raw/semgrep_K4_variants_PERSONAL_2026-12-05_compare.txt','comparison of P9 with the predicted outcomes: 12 of 12 matched','K4'],
['EV-55','docs/K4_STUDENT_EXPLANATION_2026-12-05.md','my explanation of the rule and of the zero, with the three conclusions','K4'],
['EV-56','docs/INVENTORY_DECISIONS_STUDENT_2026-12-05.md','my item-by-item inventory decisions','ISSUE-09'],
['EV-57','data/reference_inventory/reference_inventory_v2_candidate_2026-12-05.json','candidate inventory v2, 10 items, 58 lines, not frozen','ISSUE-09'],
['EV-58','docs/REHEARSAL_LOG_2026-12-05.md','timed rehearsal log, student-reported','presentation'],
['EV-59','docs/DELIVERY_ACCESS_TEST_2026-12-05.md','offline opening test, steps 1 to 3 reported, 4 to 6 not done','presentation'],
['EV-60','docs/PAPER_REVIEW_2026-12-05.md','bibliographic checks, Ami et al. corrections, reading status','citations'],
['EV-61','analysis/raw/cyclonedx_schema_validation_REFERENCE_v2_2026-12-05.txt','CycloneDX 1.6 validation of candidate v2','ISSUE-09'],
['EV-62','analysis/raw/semgrep_resource_measurement_REFERENCE_2026-12-05.txt','ten timed runs, median 1.73 s, 113 MB','resources'],
['EV-63','analysis/results/pass_agreement_stats_2026-12-05.md','kappa 0.641, Jaccard 0.547 for my two passes (computed by Claude)','inventory'],
['EV-64','docs/MANIFEST_AUDIT_A13.md','manifest audit for Assignment 13','package'],
['EV-65','docs/A13_REHEARSAL_AND_PACKAGE_CHECKLIST.md','rehearsal and package checklist','presentation'],
['EV-66','docs/QUESTION_NOTES_A13.md','notes on the questions Dr. Shaalan raised','presentation'],
['EV-67','docs/K4_VARIANTS_RERUN_STEPS.md','steps given to me for the K4 re-run','K4'],
['EV-68','docs/CLOSEOUT_REFLECTION_DRAFT.md','closeout reflection (Claude draft for me to rewrite)','closeout'],
['EV-69','analysis/results/figures_final_source.py','source of Figures 1 and 7','figures'],
['EV-70','analysis/results/figure_11_architecture_2026-12-05.png','Figure 1','figures'],
['EV-71','analysis/results/figure_12_pass_agreement_and_items_2026-12-05.png','Figure 7','figures'],
['EV-72','docs/RESPONSE_LOG.md','responses to supervisor feedback, entries H1 to H10','feedback']];
kids.push(H1('Appendix A. Evidence index'));
kids.push(P('All links point to the record commit `'+REC+'`. The audited Assignment 10 release is tag `a10-rc6` (commit `e4c46874f17ebc6c05c501e4ef48fe9ea2ee4d8c`). The thesis file itself is submitted in Canvas and is also stored in the repository under `submission/final/` in a later commit.'));
c3.evidence.concat(EVX).forEach(([id,p,d,cl])=>kids.push(new Paragraph({spacing:{after:70,line:252},indent:{left:360,hanging:360},children:[new TextRun({text:id+'  ',size:20,bold:true}),new ExternalHyperlink({link:BASE+p,children:[new TextRun({text:p,size:18,style:'Hyperlink',color:'1F4E9C',underline:{}})]}),new TextRun({text:' — '+d+' ['+cl+']',size:20})]})));
// appendix B
kids.push(H1('Appendix B. AI log'));
const extra=[
'**28 November to 5 December 2026, Assignment 13 package.** Claude read Dr. Shaalan’s feedback on the Assignment 12 package and wrote the rehearsal and package checklist, the manifest audit, the question notes, the closeout reflection draft, the K4 re-run steps, the decision pack, the speaking script and the editable deck. I ran the re-run, the rehearsal and the offline steps myself; Claude recorded what I reported and marked what was not done.',
'**5 December 2026, K4 re-run.** My first attempt produced no Semgrep output (Semgrep was not installed on my Mac and the shell commands Claude supplied had faults); I did not count it. I then ran the twelve variants in Docker (P9). Claude saved the raw output, compared it with the predictions and recorded the result. I wrote the explanation of the rule; Claude reworded two of its three sentences before I adopted them.',
'**5 December 2026, inventory review.** I gave decisions for each of the ten items; Claude applied them to a candidate v2 (10 items, 58 lines), validated it against CycloneDX 1.6 and hashed it. I decided that wrapper-level prefix operations and the hand-over of the password and salt are out of scope. The candidate was not frozen.',
'**5 December 2026, paper review.** Claude checked the bibliographic details of the papers I listed, found that the DOI I supplied for Ami et al. (2022) was an IEEE Xplore document number, and recorded the page-range conflict. Claude did not read the papers for me; every source keeps its mark.',
'**5 December 2026, measurements.** Claude measured the resource use of the scan (ten runs) and computed the agreement statistics for my two passes from my line lists.',
'**5 and 6 December 2026, this thesis.** Claude restructured the Assignment 12 draft into the final chapter plan, wrote the new chapters (requirements, architecture and models, implementation, the quantitative analysis, threats to validity, ethics and future directions), updated the numbers to the final records, drew Figures 1 and 7, built the file and checked the counts against the repository. I approved the title, the reference style, the framing as a feasibility study and the acknowledgements. I have not read every line of the new text, and the checks that remain mine are listed in Section 1.6 and Section 11.6.',
'**Statements by others that are not verified.** Gaurav Sharma’s statements (no AI use, no help, the times he reported) and my report of my rehearsal timings are recorded as reported.'];
c3.ailog.map(b=>b[1]).forEach(t=>kids.push(P(t)));
extra.forEach(t=>kids.push(P(t)));
// appendix C
kids.push(H1('Appendix C. Package and presentation readiness record'));
[
'**Package.** The final package has this report (PDF), the repository at the record commit with `README.md` as the artefact guide, the dependency documentation in Section 5.2 and `docs/ENVIRONMENT.md`, the presentation deck (editable file and PDF backup), the speaking script, the closeout reflection and an archive of the repository at the tag, named with the release identifier `'+TAG+'`.',
'**Presentation format.** A recorded video, as I chose. The video shown in the earlier package covered sampled frames only in the supervisor’s review. The deck and script were updated to the final title and framing; the video must be re-recorded or confirmed by me against the final deck before it is relied on, and the record does not say that this has happened.',
'**Rehearsal.** My timed rehearsal on 5 December is recorded in `docs/REHEARSAL_LOG_2026-12-05.md` as student-reported. The contradictory 28 November entries are superseded by it, with the correction recorded.',
'**Offline fallback.** Steps 1 to 3 (the deck PDF, the thesis PDF and the evidence files opened with Wi-Fi off) are reported as working on my machine. Steps 4 to 6 and an online test of a live evidence link were not done and remain open. The test must be repeated on the final files.',
'**What is still mine to do.** Repeat the offline test on the final files; confirm the video against the final deck; write my reading of each key paper in my own words; and ask Dr. Shaalan to confirm the unit and the inventory. None of these is claimed as done.'].forEach(t=>kids.push(P(t)));
const doc=new Document({creator:'Nitin Prakash',title:'CryptoBench final thesis',
 styles:{default:{document:{run:{font:FONT,size:FS}}},paragraphStyles:[{id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{size:32,bold:true,font:FONT},paragraph:{spacing:{before:240,after:160},outlineLevel:0}},{id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{size:26,bold:true,font:FONT},paragraph:{spacing:{before:220,after:90},outlineLevel:1}}]},
 numbering:{config:[{reference:'bul',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1440,right:1440,bottom:1300,left:1440}}},
 footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'CryptoBench final thesis, 6 December 2026   |   page ',size:18}),new TextRun({children:[PageNumber.CURRENT],size:18})]})]})},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/final/CryptoBench_Final_Thesis.docx',b);fs.writeFileSync('/home/claude/final/heads.json',JSON.stringify(heads));console.log('ok')});
