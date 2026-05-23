import { useNavigate } from 'react-router';
import { ArrowLeft, Edit, Heart, Lock, Share2, Sparkles, Tag, Trash2 } from 'lucide-react';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';

export default function DiaryDetail() {
  const navigate = useNavigate();
  return <div className="min-h-full bg-background"><section className="max-w-md mx-auto px-5 py-6 space-y-5">
    <div className="flex items-center justify-between"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><div className="flex gap-3 text-muted-foreground"><Share2 className="w-5 h-5" /><Edit className="w-5 h-5" /><Trash2 className="w-5 h-5" /></div></div>
    <Card><div className="flex items-center gap-3 mb-5"><div className="w-12 h-12 rounded-full bg-primary/20 grid place-items-center font-bold">我</div><div><p className="font-bold">小甜心</p><p className="text-xs text-muted-foreground">2026-04-15 18:30</p></div></div><h1 className="text-2xl font-black">今天的约会真开心</h1><p className="leading-8 text-muted-foreground mt-4 whitespace-pre-line">今天我们一起去了海边，天气特别好，阳光洒在海面上波光粼粼。\n\n我们在沙滩上散步，捡贝壳，还堆了一个小沙堡。你说这是我们的城堡，要永远守护它。\n\n傍晚的时候，我们坐在海边看日落。夕阳把天空染成橙红色，特别美。</p><div className="flex gap-2 mt-5"><SoftBadge><Tag className="w-3 h-3 mr-1" />约会</SoftBadge><SoftBadge>海边</SoftBadge><SoftBadge><Lock className="w-3 h-3 mr-1" />情侣可见</SoftBadge></div></Card>
    <Card className="bg-gradient-to-br from-primary/10 to-accent/40"><Sparkles className="text-primary mb-2" /><h2 className="font-bold">把这篇日记变成漫画</h2><p className="text-sm text-muted-foreground mt-2">AI会提取日记情绪和场景，生成温柔分镜。</p><PrimaryButton className="mt-4" onClick={() => navigate('/ai/comic')}>开始创作</PrimaryButton></Card>
    <Card><button className="inline-flex items-center gap-2 text-primary font-bold"><Heart className="w-5 h-5 fill-primary" />已喜欢</button></Card>
  </section></div>;
}

