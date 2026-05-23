import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sparkles } from 'lucide-react';
import { recentMemories } from '../../api';
import { BindingPrompt, UnboundBanner } from '../components/BindingState';
import { Card, FairytaleIcon, IconBubble, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function Home() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { hasPartner, user, partnerName } = useCouple();

  return (
    <div className="app-page min-h-full pb-24 text-foreground">
      <section className="max-w-md mx-auto px-5 pt-7 space-y-6 page-enter">
        <div className="fairytale-hero relative overflow-hidden rounded-[2rem] p-5">
          <div className="hero-orbit" /><div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-primary/15 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <IconBubble name={hasPartner ? 'heartBook' : 'couple'} />
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-primary font-semibold">Record Center</p>
              <h1 className="text-3xl font-black mt-1">Hi，{user.nickname}</h1>
              <p className="text-muted-foreground mt-1">{hasPartner ? `把今天也写进你和${partnerName}的独家童话。` : '先写下你的故事，再邀请 TA 一起续写。'}</p>
            </div>
          </div>
        </div>

        {!hasPartner && <BindingPrompt title="关联另一半，开启双人童话" />}
        {hasPartner && <UnboundBanner text="已和 TA 关联，今天的新记录会自动进入双人空间。" />}

        <button onClick={() => navigate('/diary/new')} className="cloud-entry w-full relative overflow-hidden p-6 text-left" style={{ borderRadius: '58% 42% 32% 68% / 55% 35% 65% 45%' }}>
          <FairytaleIcon name="diary" size="lg" className="absolute right-5 top-4 opacity-90" />
          <p className="font-black text-xl">{hasPartner ? '云朵快速记录' : '先写一篇个人草稿'}</p>
          <p className="text-sm text-muted-foreground mt-2 pr-20">{hasPartner ? '3 秒开始写，记录今天和 TA 的小童话。' : '未绑定前默认仅自己可见，绑定后可一键同步给 TA。'}</p>
        </button>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title text-xl font-bold">{hasPartner ? '最近回忆' : '绑定后将解锁'}</h2>
            <button onClick={() => navigate(hasPartner ? '/photo/album' : '/invite')} className="text-primary text-sm font-semibold">{hasPartner ? '查看全部' : '去邀请'}</button>
          </div>
          <div className="stagger-list space-y-4">{recentMemories.map((record) => (
              <Card key={record.id} onClick={() => navigate(hasPartner ? `/diary/${record.id}` : '/invite')} className={`paper-panel ${!hasPartner ? 'opacity-85' : ''}`}>
                <div className="flex gap-3">
                  <IconBubble name={record.icon} className="shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold truncate">{hasPartner ? record.title : `绑定后共享：${record.title}`}</h3>
                      <span className="text-xs text-muted-foreground shrink-0">{record.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{hasPartner ? record.content : '这类双人回忆会在完成绑定后展示给双方，现在先作为功能预览。'}</p>
                    <div className="flex gap-2 mt-3">{record.tags.map((tag) => <SoftBadge key={tag}>{tag}</SoftBadge>)}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="fixed right-6 bottom-24 z-40 flex flex-col items-end gap-3">
        {open && (
          <div className="space-y-2">
            <button onClick={() => navigate('/diary/new')} className="fab-option"><FairytaleIcon name="diary" size="sm" />写日记</button>
            <button onClick={() => navigate(hasPartner ? '/photo/upload' : '/invite')} className="fab-option"><FairytaleIcon name="camera" size="sm" />{hasPartner ? '传照片' : '先绑定'}</button>
            <button onClick={() => navigate('/ai-studio')} className="fab-option"><FairytaleIcon name="magic" size="sm" />AI魔法</button>
          </div>
        )}
        <button onClick={() => setOpen(!open)} className="magic-fab w-16 h-16 rounded-full bg-primary text-white shadow-xl shadow-pink-300/60 flex items-center justify-center"><Sparkles className="w-7 h-7" /></button>
      </div>
    </div>
  );
}
