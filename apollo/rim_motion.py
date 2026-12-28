"""Sequential comparisons through the same entry point. Run with root on 8158."""
from pathlib import Path
import subprocess,sys
for tag in ['Earlier','Current']:
    bundle=subprocess.check_output(['git','show','3a15eec:apollo/app.js']) if tag=='Earlier' else Path('app.js').read_bytes()
    sys.argv=['plain_motion.py','index.html','Rim'+tag]
    exec(Path('plain_motion.py').read_text().replace(' page.goto(',''' page.route('**/app.js*',lambda route:route.fulfill(body=bundle,content_type='application/javascript'))
 page.goto('''))
