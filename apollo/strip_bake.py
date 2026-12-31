"""Run with the raw layers written by wax_export.js, before wax_bake.sh blurs them."""
import base64,sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageFilter

layers=np.fromfile(sys.argv[1],np.uint8).reshape(18,256,192)
v,u=np.mgrid[0:144,0:96]
z=14.8-7*(v+.5)/144
U=(u+.5)/96
bands=[]
for side in (0,-1,1):
    x=2.295*side if side else (U-.5)*4.9
    y=.749+2.328*U if side else .557+0*u
    energy=np.zeros_like(z)
    total=np.zeros_like(z)
    for center in (9.2,12.75):
        weight=1/(1+((center-z)/2.2)**2)**2
        # Stratified samples across each long diffuser
        for a in np.linspace(-.48,.48,5):
            for b in np.linspace(-.74,.74,9):
                visible=np.ones_like(z,dtype=bool)
                for j,layer in enumerate(layers):
                    t=(.60+.1*j-y)/(3.41-y).clip(.2)
                    i=(96+39*(x+t*(a-x))).astype(int).clip(0,191)
                    k=(36*(z+t*(center+b-z)-7.8)).astype(int).clip(0,255)
                    visible &= (t<=.012)|(layer[k,i]==0)
                energy+=visible*weight
                total+=weight
    field=Image.fromarray(np.rint(255*energy/total).astype('uint8'))
    bands.append(field.filter(ImageFilter.GaussianBlur(1.25)).tobytes())
Path('strip_visibility.js').write_text('export default "'+base64.b64encode(b''.join(bands)).decode()+'"\n')
