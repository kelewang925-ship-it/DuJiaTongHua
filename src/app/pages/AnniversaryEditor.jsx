import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Cake, Calendar, Gift, Heart, Save, Star } from 'lucide-react';
import { Card, PrimaryButton } from '../components/AppScreen';

const types = [
  { id: 'love', name: '恋爱日', icon: Heart },
  { id: 'birthday', name: '生日', icon: Cake },
  { id: 'custom', name: '自定义', icon: Gift },
  { id: 'special', name: '特别日', icon: Star },
];

export default function AnniversaryEditor() {
  const navigate = useNavigate();
  const [type, setType] = useState('love');
  return <div className="min-h-full bg-background"><section className="max-w-md mx-auto px-5 py-6 space-y-5"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><h1 className="text-3xl font-black">添加纪念日</h1><Card><label className="font-bold">纪念日类型</label><div className="grid grid-cols-2 gap-3 mt-3">{types.map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => setType(item.id)} className={`rounded-3xl border p-4 ${type === item.id ? 'border-primary bg-primary/10 text-primary' : 'border-border'}`}><Icon className="mx-auto mb-2" />{item.name}</button>; })}</div></Card><Card className="space-y-4"><label className="block"><span className="font-bold">纪念日名称</span><input className="mt-2 w-full rounded-2xl bg-muted/50 border border-border px-4 py-3 outline-none" placeholder="例如：我们的恋爱纪念日" /></label><label className="block"><span className="font-bold">日期</span><div className="mt-2 flex items-center gap-2 rounded-2xl bg-muted/50 border border-border px-4 py-3"><Calendar className="w-4 h-4 text-primary" /><input type="date" className="input-story bg-transparent outline-none flex-1" /></div></label></Card><Card><label className="font-bold">提前提醒</label><select className="mt-2 w-full rounded-2xl bg-muted/50 border border-border px-4 py-3 outline-none"><option>提前 3 天</option><option>提前 7 天</option><option>当天提醒</option></select><p className="text-sm text-muted-foreground mt-3">设置后将在指定时间通过微信消息提醒你们。</p></Card><PrimaryButton onClick={() => navigate('/anniversary')}><Save className="inline w-5 h-5 mr-2" />保存纪念日</PrimaryButton></section></div>;
}

