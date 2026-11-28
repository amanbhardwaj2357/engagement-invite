import fs from 'node:fs';
import path from 'node:path';
import { content } from '@/content/invitation';
import Invitation from '@/components/Invitation';

// Build-time check: which optional files has the couple actually added to /public?
const has = (p: string) => !!p && fs.existsSync(path.join(process.cwd(), 'public', p));

export default function Page() {
  const photos = content.gallery.photos.map((p) => ({ ...p, exists: has(p.src) }));
  const assets = {
    ganesha: has(content.assets.ganesha) ? content.assets.ganesha : '',
    music: has(content.assets.music) ? content.assets.music : '',
  };
  return <Invitation photos={photos} assets={assets} />;
}
