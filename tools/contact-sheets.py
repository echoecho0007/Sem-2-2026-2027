# Contact sheets of component screenshots, driven by an inventory JSON.
# python3 tools/contact-sheets.py inventory.json shotdir outdir [--filter python_expr] [--cols 4 --rows 4]
import json,sys,os,argparse
from PIL import Image,ImageDraw
a=argparse.ArgumentParser();a.add_argument('inv');a.add_argument('shots');a.add_argument('out');a.add_argument('--filter',default='True');a.add_argument('--cols',type=int,default=4);a.add_argument('--rows',type=int,default=4);a.add_argument('--cell',type=int,default=390);a.add_argument('--height',type=int,default=340)
o=a.parse_args()
cs=[c for c in json.load(open(o.inv))['components'] if c.get('shot') and eval(o.filter,{},{'c':c})]
os.makedirs(o.out,exist_ok=True);n=o.cols*o.rows;W,H=o.cell,o.height
for s in range(0,len(cs),n):
    im=Image.new('RGB',(W*o.cols,H*o.rows),(70,0,70));d=ImageDraw.Draw(im)
    for i,c in enumerate(cs[s:s+n]):
        x,y=(i%o.cols)*W,(i//o.cols)*H
        p=Image.open(os.path.join(o.shots,c['shot'])).convert('RGB');p.thumbnail((W-6,H-20))
        im.paste(p,(x+3,y+17));d.text((x+4,y+3),str(s+i)+' '+c['id'].replace('/notes/',' n ').replace('/short/',' s ')+' '+c['kind'][:22],fill=(255,255,0))
    im.save(os.path.join(o.out,'sheet%03d.png'%(s//n)))
json.dump([c['id'] for c in cs],open(os.path.join(o.out,'index.json'),'w'))
print(len(cs),'components',(len(cs)+n-1)//n,'sheets')
