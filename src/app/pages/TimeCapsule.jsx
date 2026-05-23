import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Clock, Lock } from 'lucide-react';
import { capsules } from '../../api';
import { Card, IconBubble, PrimaryButton, SoftBadge } from '../components/AppScreen';

export default function TimeCapsule() {
  const navigate = useNavigate();
  return <div className="app-page min-h-full"><section className="max-w-md mx-auto px-5 py-6 space-y-5 page-enter"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><Card className="fairytale-hero"><IconBubble name="capsule" className="mb-8 inline-flex" /><h1 className="text-3xl font-black">时光胶囊</h1><p className="mt-2 text-muted-foreground">记录此刻，解锁未来。</p></Card><p className="text-muted-foreground">写下想对未来的自己或 TA 说的话，让时间见证你们的爱。</p>{capsules.map((item) => <Card key={item.id} className="paper-panel"><div className="flex items-start gap-3"><div className="w-12 h-12 rounded-2xl bg-primary/10 grid place-items-center">{item.locked ? <Lock className="text-primary" /> : <Clock className="text-primary" />}</div><div className="flex-1"><div className="flex justify-between"><h2 className="font-bold">{item.title}</h2><SoftBadge>{item.locked ? `${item.days}天后` : '已解锁'}</SoftBadge></div><p className="text-sm text-muted-foreground mt-2">{item.locked ? '内容将在解锁日显示' : item.content}</p><p className="text-xs text-muted-foreground mt-3"><Calendar className="inline w-3 h-3 mr-1" />解锁日 {item.unlock}</p></div></div></Card>)}<PrimaryButton onClick={() => navigate('/diary/new')}>创建新的时光胶囊</PrimaryButton></section></div>;
}

