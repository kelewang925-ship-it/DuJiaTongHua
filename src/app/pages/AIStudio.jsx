import { useNavigate } from 'react-router';
import { Sparkles } from 'lucide-react';
import { aiWorks } from '../../api';
import { UnboundBanner } from '../components/BindingState';
import { Card, FairytaleIcon, IconBubble, MagicIllustration, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function AIStudio() {
  const navigate = useNavigate();
  const { hasPartner } = useCouple();
  return (
    <div className="app-page min-h-full pb-24">
      <section className="max-w-md mx-auto px-5 py-7 space-y-5 page-enter">
        <Card className="fairytale-hero"><div className="flex items-center gap-4"><IconBubble name="magic" /><div><p className="text-xs uppercase tracking-[0.32em] text-primary font-semibold">AI Workshop</p><h1 className="text-3xl font-black mt-1">AI创作工坊</h1><p className="text-muted-foreground mt-1">{hasPartner ? '让记录轻轻变成漫画和电影。' : '可先用个人素材创作，绑定后再生成双人故事。'}</p></div></div></Card>
        {!hasPartner && <UnboundBanner text="未绑定时仅开放个人素材创作；情侣合照角色一致性将在绑定后启用。" />}
        <div className="grid grid-cols-2 gap-4">
          <Card onClick={() => navigate('/ai/comic')} className="paper-panel"><FairytaleIcon name="diary" className="mb-5" /><h2 className="font-bold">AI漫画工坊</h2><p className="text-xs text-muted-foreground mt-2">照片或日记生成漫画</p></Card>
          <Card onClick={() => navigate('/ai/video')} className="paper-panel"><FairytaleIcon name="album" className="mb-5" /><h2 className="font-bold">AI影像剧场</h2><p className="text-xs text-muted-foreground mt-2">自动剪辑纪念视频</p></Card>
        </div>
        <MagicIllustration label={hasPartner ? '今日灵感：把第134次约会画成漫画' : '今日灵感：先生成你的童话头像贴纸'} icon="🎨" />
        <h2 className="section-title text-xl font-bold">{hasPartner ? '创作历史' : '个人创作预览'}</h2>
        <div className="grid grid-cols-2 gap-4">{aiWorks.map((work) => <Card key={work.id} className="p-3 paper-panel"><div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/15 to-secondary/30 grid place-items-center mb-3"><FairytaleIcon name="magic" size="lg" /></div><p className="font-bold text-sm">{work.title}</p><div className="flex gap-2 mt-2"><SoftBadge>{work.type}</SoftBadge><SoftBadge>{work.meta}</SoftBadge></div></Card>)}</div>
        <Card className="bg-foreground text-background"><Sparkles className="mb-3" /><h3 className="font-bold">高级童话会员</h3><p className="text-sm opacity-80 mt-2">无限生成、去水印导出、专属角色一致性。</p></Card>
      </section>
    </div>
  );
}
