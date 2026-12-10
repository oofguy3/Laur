import sys
from PIL import Image, ImageDraw, ImageFont
# usage: sheet.py out.jpg t1 t2 t3 t4  (2x2 grid, 960x540 each, labelled)
out=sys.argv[1]; ts=sys.argv[2:]
cols=2; rows=(len(ts)+1)//2
S=Image.new('RGB',(1920,540*rows),(0,0,0))
d=ImageDraw.Draw(S)
for i,t in enumerate(ts):
    im=Image.open(f'prev/f_{float(t):.2f}.jpg').resize((960,540),Image.LANCZOS)
    x=(i%cols)*960; y=(i//cols)*540
    S.paste(im,(x,y))
    d.rectangle([x,y,x+110,y+34],fill=(0,0,0))
    d.text((x+8,y+6),f't={float(t):.2f}',fill=(255,255,0))
S.save(out,quality=88)
