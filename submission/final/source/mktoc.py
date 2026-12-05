import json,subprocess,re
heads=json.load(open('heads.json'))
f='CryptoBench_Final_Thesis.pdf'
n=int(re.search(r'Pages:\s+(\d+)',subprocess.check_output(['pdfinfo',f]).decode()).group(1))
pages=[subprocess.check_output(['pdftotext','-f',str(i),'-l',str(i),'-layout',f,'-']).decode() for i in range(1,n+1)]
def find(t,start):
    for i in range(start,n):
        if any(l.strip()==t.strip() for l in pages[i].split('\n')): return i+1
toc=[];start=5
for lv,t in heads:
    p=find(t,start-1);toc.append([lv,t,p])
    if lv==1:start=p
for t in ['References','Appendix A. Evidence index','Appendix B. AI log','Appendix C. Package and presentation readiness record']:
    toc.append([1,t,find(t,start-1)])
json.dump(toc,open('toc.json','w'))
print([x for x in toc if x[2] is None]); print([x for x in toc if x[0]==1])
