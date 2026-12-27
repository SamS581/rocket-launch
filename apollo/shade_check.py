"""Compare fixed shadow and lit soil samples from plain_test.py's flag view."""
from PIL import Image, ImageStat
for prefix in ['plainNew','light']:
    frame = Image.open('evidence/'+prefix+'Flag.jpg').convert('L')
    assert frame.size == (1100,760)
    for label, bounds in [('shadow',(515,402,620,445)), ('sun',(839,334,988,363))]:
        patch = ImageStat.Stat(frame.crop(bounds))
        print(prefix, label, round(patch.mean[0],1), round(patch.stddev[0],1))
