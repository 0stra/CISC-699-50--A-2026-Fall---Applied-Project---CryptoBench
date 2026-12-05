import re,sys,subprocess,os
D='/home/claude/final/'
src={'c1':open('/home/claude/a12/c1.txt').read(),'c2':open('/home/claude/a12/c2.txt').read()}
def section(f,head):
    t=src[f]; parts=re.split(r'(?m)^## ',t)
    for p in parts:
        first=p.split('\n',1)[0].strip()
        if first==head.strip():
            body=p.split('\n',1)[1] if '\n' in p else ''
            return body.strip('\n')
    raise SystemExit('missing section '+f+' '+head)
def renum(txt):
    def one(n):
        a,b=n.split('.');a=int(a);b=int(b)
        if a==3:return '4.%d'%b
        if a==4:return '6.%d'%b
        if a==5:
            if b<=4:return '7.%d'%b
            if b==5:return '8'
            if b==6:return '7.5'
        if a==6:return '10'
        if a==7:return '11.%d'%b
        return n
    def sec(m):
        word=m.group(1);rest=m.group(2)
        rest=re.sub(r'\d+\.\d+',lambda x:one(x.group(0)),rest)
        return word+' '+rest
    txt=re.sub(r'(Sections?) (\d+\.\d+(?:(?:,| and|;) ?\d+\.\d+)*)',sec,txt)
    cm={'3':'4','4':'6','5':'7','6':'10','7':'11'}
    txt=re.sub(r'Chapter (\d)',lambda m:'Chapter '+cm.get(m.group(1),m.group(1)),txt)
    return txt
def expand(text):
    out=[]
    for line in text.split('\n'):
        m=re.match(r'@copy (c1|c2) (.*)',line)
        if m:
            body=section(m.group(1),m.group(2))
            out.append(renum(body))
        else: out.append(line)
    return '\n'.join(out)

REPL=[
("so this draft does not use it","so this thesis does not use it"),
("(Ami et al., 2026, year to be confirmed)†","(Ami et al., 2026)†"),
("This draft fills a smaller one:","This thesis fills a smaller one:"),
("Its JSON validity was checked once. Its CycloneDX schema validity was not checked (claim K7, limit L5).","Its JSON validity was checked once (claim K7). The candidate inventory has since been validated against the CycloneDX 1.6 schema (Section 4.3)."),
("K4 remains provisional: the variants were run by Claude, and I have not yet read the rule file myself or re-run them (ISSUE-14).","K4 conclusions 1 and 2 are supported: the variants were first run by Claude, and I have since read the rule file, re-run all twelve in Docker (P9, 5 December, Semgrep 1.186.0, all twelve outcomes as predicted) and explained the rule in my own words (EV-53 to EV-55). Conclusion 3 stays open (ISSUE-14, narrowed)."),
("Four environments were used:","Five environments were used:"),
("(19 November, for the twelve variants).","(19 November, for the twelve variants); my own re-run of the variants used the Semgrep 1.186.0 Docker image on the MacBook (5 December)."),
("Version 3 of the register and the Assignment 11 figures are kept unchanged.","Version 3 of the register and the Assignment 11 figures are kept unchanged. (7) The final-stage commits (28 November to 5 December) added the Assignment 13 records (checklist, manifest audit, question notes, decision pack), my K4 re-run and explanation, my inventory decisions and candidate v2, the paper review, the rehearsal and delivery records, the resource measurement and the agreement statistics, and the sources of this thesis; the record commit cited here is `{{REC}}`."),
("Five things changed after it","Seven things changed after it"),
("**R4** is Claude’s run of the twelve variants (19 November);","**R4** is Claude’s run of the twelve variants (19 November); **P9** is my own re-run of the twelve variants (5 December);"),
]
parts=['p_ch1','p_ch2','p_ch3','p_ch4','p_ch5','p_ch6','p_ch7','p_ch8','p_ch10','p_ch11']
final=''
for p in parts: final+=expand(open(D+p+'.md').read()).rstrip('\n')+'\n\n'
for a,b in REPL:
    if a not in final: print('REPL MISSING:',a[:60])
    final=final.replace(a,b)
FM={'1':'F2','2':'F3','3':'F4','4':'F5','5':'F6','6':'F1'}
final=re.sub(r'Figure ([1-6])\b',lambda m:'Figure '+FM[m.group(1)][1:],final)
open(D+'final_raw.md','w').write(final)
print(len(final.split()),'words')
