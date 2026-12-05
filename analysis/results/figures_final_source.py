# Figures 1 and 7 of the final thesis. Drawn by Claude, 5 December 2026.
import json, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
R='/home/claude/cb/'
def items(f):
    j=json.load(open(R+'data/reference_inventory/'+f))
    return [len({o['line'] for o in c['evidence']['occurrences']}) for c in j['components']]
v1=items('reference_inventory_v1_candidate_2026-11-19.json'); v2=items('reference_inventory_v2_candidate_2026-12-05.json')
print(v1,sum(v1),v2,sum(v2))
# Figure 7
fig,ax=plt.subplots(1,2,figsize=(10,4),gridspec_kw={'width_ratios':[1,1.5]})
a=ax[0]; lab=['Both passes','Pass 1 only','Pass 2 only']; val=[47,13,26]
a.bar(lab,val,color=['#2b6cb0','#a0aec0','#a0aec0'])
for i,v in enumerate(val): a.text(i,v+1,str(v),ha='center',fontsize=10)
a.set_ylabel('Lines marked'); a.set_title('Two manual passes (361 lines)\nkappa 0.64, Jaccard 0.55',fontsize=10)
a.tick_params(axis='x',labelsize=8)
b=ax[1]; x=range(10); w=0.38
b.bar([i-w/2 for i in x],v1,w,label='Candidate v1 (53 lines)',color='#a0aec0')
b.bar([i+w/2 for i in x],v2,w,label='Candidate v2 (58 lines)',color='#2b6cb0')
b.set_xticks(list(x)); b.set_xticklabels(['%02d'%(i+1) for i in x]); b.set_xlabel('Inventory item (CB-INV-nn)')
b.set_ylabel('Supporting lines'); b.set_title('Lines per item, v1 and v2\n(items 01-03 = the three MD5 creations)',fontsize=10); b.legend(fontsize=8,frameon=False)
for s in ('top','right'):
    a.spines[s].set_visible(False); b.spines[s].set_visible(False)
plt.tight_layout(); plt.savefig(R+'analysis/results/figure_12_pass_agreement_and_items_2026-12-05.png',dpi=200); plt.close()
# Figure 1 architecture
fig,ax=plt.subplots(figsize=(10,4.6)); ax.set_xlim(0,100); ax.set_ylim(0,50); ax.axis('off')
def box(x,y,w,h,t,solid=True):
    ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle='round,pad=0.4',fc='#ebf4ff' if solid else 'white',ec='#2b6cb0' if solid else '#718096',lw=1.6,ls='-' if solid else '--'))
    ax.text(x+w/2,y+h/2,t,ha='center',va='center',fontsize=7.5)
def arr(x1,y1,x2,y2,solid=True):
    ax.annotate('',xy=(x2,y2),xytext=(x1,y1),arrowprops=dict(arrowstyle='->',lw=1.3,color='#2d3748',ls='-' if solid else '--'))
box(1,36,16,9,'1 Inputs\npinned files\nand rules')
box(22,36,17,9,'2 Methods\nSemgrep (ran)')
box(22,24,17,9,'Sonar plugin\n(not run)',False)
box(22,12,17,9,'TLS scanner\n(not run)',False)
box(44,30,17,9,'3 Findings\nraw outputs\nper run')
box(44,12,17,9,'4 Reference\ninventory\n(v2 candidate)')
box(66,30,15,9,'5 Reading of a\nzero: controls,\nvariants')
box(66,12,15,9,'6 Scoring\n(proposed)',False)
box(86,21,13,12,'Claims,\nstatus,\nlimits')
arr(17,40,22,40); arr(17,40,22,28,False); arr(17,40,22,16,False)
arr(39,40,44,36); arr(39,28,44,34,False); arr(39,16,44,32,False)
arr(61,34,66,34); arr(61,16,66,16,False); arr(53,21,53,30,False); arr(81,34,86,28); arr(74,30,74,21,False)
ax.text(1,3,'Solid boxes exist and were used. Dashed boxes are not run or only proposed.',fontsize=8)
plt.savefig(R+'analysis/results/figure_11_architecture_2026-12-05.png',dpi=200,bbox_inches='tight'); plt.close()
