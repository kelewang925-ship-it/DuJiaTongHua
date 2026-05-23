import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Grid3x3, List, Plus, Search } from 'lucide-react';
import { photos } from '../../api';
import { UnboundBanner } from '../components/BindingState';
import { Card, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function PhotoAlbum() {
  const navigate = useNavigate();
  const { hasPartner } = useCouple();
  const [mode, setMode] = useState('grid');
  return <div className="app-page min-h-full"><section className="max-w-md mx-auto px-5 py-6 space-y-5 page-enter"><div className="flex justify-between"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><button onClick={() => navigate(hasPartner ? '/photo/upload' : '/invite')} className="text-primary"><Plus /></button></div><h1 className="text-3xl font-black">照片相册</h1>{!hasPartner && <UnboundBanner text="未绑定时展示个人相册，情侣共享相册会在绑定后开启。" />}<Card className="flex items-center gap-2 paper-panel"><Search className="w-4 h-4 text-muted-foreground" /><input className="input-story bg-transparent outline-none flex-1" placeholder="搜索照片、标签..." /></Card><div className="flex gap-2"><button onClick={() => setMode('grid')} className={`rounded-full px-4 py-2 ${mode === 'grid' ? 'bg-primary text-white' : 'bg-card border border-border'}`}><Grid3x3 className="inline w-4 h-4 mr-1" />网格</button><button onClick={() => setMode('timeline')} className={`rounded-full px-4 py-2 ${mode === 'timeline' ? 'bg-primary text-white' : 'bg-card border border-border'}`}><List className="inline w-4 h-4 mr-1" />时间线</button></div>{mode === 'grid' ? <div className="grid grid-cols-3 gap-3">{photos.map((p) => <div key={p.id} className="aspect-square rounded-3xl bg-gradient-to-br from-accent to-secondary/40 grid place-items-center text-primary font-bold shadow-sm">{p.id}</div>)}</div> : <div className="space-y-4">{['2026-04-15', '2026-04-14'].map((date) => <Card key={date} className="paper-panel"><h2 className="font-bold mb-3">{date}</h2><div className="grid grid-cols-3 gap-2">{photos.filter((p) => p.date === date).map((p) => <div key={p.id} className="aspect-square rounded-2xl bg-accent/50" />)}</div></Card>)}</div>}<div className="flex gap-2"><SoftBadge>共 {photos.length} 张</SoftBadge><SoftBadge>{hasPartner ? '共享空间' : '个人空间'} 2.3GB / 10GB</SoftBadge></div></section></div>;
}
