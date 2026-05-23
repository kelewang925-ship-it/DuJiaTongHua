import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check, Tag, Upload, X } from 'lucide-react';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';

const photos = Array.from({ length: 6 }, (_, i) => i + 1);

export default function PhotoUpload() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([1, 2]);
  const toggle = (id) => setSelected((list) => list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  return <div className="min-h-full bg-background"><section className="max-w-md mx-auto px-5 py-6 space-y-5"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><h1 className="text-3xl font-black">上传照片</h1><Card className="border-dashed text-center"><Upload className="mx-auto text-primary mb-2" /><p className="font-bold">单次最多10张，每张不超过5MB</p></Card><div className="grid grid-cols-3 gap-3">{photos.map((id) => <button key={id} onClick={() => toggle(id)} className="relative aspect-square rounded-3xl bg-gradient-to-br from-accent to-secondary/40 overflow-hidden"><span className="absolute inset-0 grid place-items-center text-primary font-black">照片{id}</span>{selected.includes(id) && <span className="absolute right-2 top-2 w-7 h-7 rounded-full bg-primary text-white grid place-items-center"><Check className="w-4 h-4" /></span>}</button>)}</div><Card><h2 className="font-bold mb-3"><Tag className="inline w-4 h-4 mr-1" />推荐标签</h2><div className="flex gap-2 flex-wrap"><SoftBadge>约会</SoftBadge><SoftBadge>开心</SoftBadge><SoftBadge>日常</SoftBadge><SoftBadge>海边</SoftBadge></div></Card><PrimaryButton onClick={() => navigate('/photo/album')}>上传（{selected.length}）</PrimaryButton><button className="w-full text-muted-foreground inline-flex justify-center gap-1"><X className="w-4 h-4" />取消选择</button></section></div>;
}

