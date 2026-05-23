import { useNavigate } from 'react-router';
import { ArrowLeft, Plus } from 'lucide-react';
import { anniversaries } from '../../api';
import { UnboundBanner } from '../components/BindingState';
import { Card, IconBubble, PrimaryButton, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function AnniversaryList() {
  const navigate = useNavigate();
  const { hasPartner } = useCouple();
  const first = anniversaries[0];
  return <div className="app-page min-h-full"><section className="max-w-md mx-auto px-5 py-6 space-y-5 page-enter"><div className="flex justify-between"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><button onClick={() => navigate('/anniversary/new')} className="text-primary"><Plus /></button></div>{!hasPartner && <UnboundBanner text="未绑定时可先创建个人纪念日，绑定后再邀请 TA 共同维护。" />}<Card className="fairytale-hero"><IconBubble name="gift" className="mb-6 inline-flex" /><p className="text-sm text-muted-foreground">即将到来</p><h1 className="text-3xl font-black mt-2">{first.title}: {first.days} 天后</h1><p className="text-muted-foreground mt-2">{hasPartner ? first.subtitle : '先把重要日子收藏起来，等 TA 加入后一起倒计时。'}</p></Card><h2 className="section-title text-xl font-bold">纪念日清单</h2>{anniversaries.map((item) => <Card key={item.id} className="paper-panel"><div className="flex gap-3"><IconBubble name={item.icon} className="shrink-0" /><div className="flex-1"><div className="flex justify-between"><h3 className="font-bold">{item.title}</h3><SoftBadge>{item.days}天</SoftBadge></div><p className="text-sm text-muted-foreground mt-1">{item.subtitle}</p><div className="progress-glow h-2 bg-muted rounded-full mt-4 overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${item.progress}%` }} /></div></div></div></Card>)}<PrimaryButton onClick={() => navigate('/anniversary/new')}>添加纪念日</PrimaryButton></section></div>;
}
