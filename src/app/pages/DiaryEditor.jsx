import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Clock, Lock, Plus, Save, Users } from 'lucide-react';
import { UnboundBanner } from '../components/BindingState';
import { Card, PrimaryButton } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

const weather = ['开心', '想念', '平静', '难过', '梦幻'];

export default function DiaryEditor() {
  const navigate = useNavigate();
  const { hasPartner } = useCouple();
  const privacy = [
    { label: '仅自己可见', icon: Lock, disabled: false },
    { label: '情侣空间', icon: Users, disabled: !hasPartner },
    { label: '时光胶囊', icon: Clock, disabled: false },
  ];
  const [mood, setMood] = useState('开心');
  const [level, setLevel] = useState(0);
  return <div className="min-h-full bg-background"><section className="max-w-md mx-auto px-5 py-6 space-y-5 page-enter">
    <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button>
    <h1 className="text-3xl font-black">写下今天</h1>
    {!hasPartner && <UnboundBanner text="当前未关联对象，本篇默认仅自己可见；绑定后可改为情侣空间共享。" />}
    <Card><h2 className="font-bold mb-3">今日情绪天气</h2><div className="grid grid-cols-5 gap-2">{weather.map((item) => <button key={item} onClick={() => setMood(item)} className={`rounded-2xl py-3 text-sm ${mood === item ? 'bg-primary text-white' : 'bg-muted/50'}`}>{item}</button>)}</div></Card>
    <textarea className="input-story w-full min-h-64 rounded-[2rem] border border-border bg-card p-5 outline-none leading-8" placeholder="今天发生了什么甜甜的小事？" />
    <Card className="border-dashed text-center"><Plus className="mx-auto text-primary mb-2" /><p className="font-bold">添加照片</p><p className="text-sm text-muted-foreground">像空白宝丽来一样，把这一刻贴上来。</p></Card>
    <Card><h2 className="font-bold mb-3">可见范围</h2><div className="grid grid-cols-3 gap-2">{privacy.map((item, index) => { const Icon = item.icon; return <button key={item.label} disabled={item.disabled} onClick={() => !item.disabled && setLevel(index)} className={`rounded-2xl p-3 text-xs ${level === index ? 'bg-primary text-white' : 'bg-muted/50'} ${item.disabled ? 'opacity-45' : ''}`}><Icon className="w-4 h-4 mx-auto mb-1" />{item.label}</button>; })}</div></Card>
    <PrimaryButton onClick={() => navigate('/') }><Save className="inline w-5 h-5 mr-2" />保存日记</PrimaryButton>
  </section></div>;
}
