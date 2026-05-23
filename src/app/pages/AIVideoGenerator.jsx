import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Music, Sparkles, Type, Video } from 'lucide-react';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';

export default function AIVideoGenerator() {
  const navigate = useNavigate();
  const [music, setMusic] = useState('甜蜜时光');
  return (
    <div className="min-h-full bg-background pb-8"><section className="max-w-md mx-auto px-5 py-6 space-y-5">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button>
      <h1 className="text-3xl font-black">AI视频剧场</h1>
      <Card className="bg-gradient-to-br from-foreground to-[#6b5552] text-background"><Video className="w-12 h-12 mb-8" /><h2 className="section-title text-xl font-bold">自动把日记和照片剪成纪念短片</h2><p className="text-sm opacity-80 mt-2">预计 15-60 秒，支持字幕和背景音乐。</p></Card>
      <Card><h2 className="font-bold mb-3">选择素材</h2>{['今天的约会真开心', '周末的早餐时光', '海边的浪漫时刻'].map((item) => <div key={item} className="flex items-center justify-between py-3 border-b last:border-0 border-border"><span>{item}</span><SoftBadge>5张照片</SoftBadge></div>)}</Card>
      <Card><h2 className="font-bold mb-3">背景音乐</h2>{['甜蜜时光', '温柔钢琴', '复古胶片'].map((item) => <button key={item} onClick={() => setMusic(item)} className={`w-full flex items-center gap-3 rounded-2xl p-3 mb-2 ${music === item ? 'bg-primary/10 text-primary' : 'bg-muted/40'}`}><Music className="w-4 h-4" />{item}</button>)}</Card>
      <Card><h2 className="font-bold mb-3">字幕样式</h2><div className="flex gap-2"><SoftBadge><Type className="w-3 h-3 mr-1" />手写体</SoftBadge><SoftBadge>奶油色</SoftBadge><SoftBadge>居中</SoftBadge></div></Card>
      <PrimaryButton onClick={() => navigate('/ai/generating', { state: { type: 'video', style: music } })}><Sparkles className="inline w-5 h-5 mr-2" />开始生成视频</PrimaryButton>
    </section></div>
  );
}

