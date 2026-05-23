import { useNavigate } from 'react-router';
import { ArrowLeft, Bell, ChevronRight, Globe, Heart, HelpCircle, Lock, Mail, Palette } from 'lucide-react';
import { Card, SoftBadge } from '../components/AppScreen';

const groups = [
  { title: '通知设置', items: [{ icon: Bell, label: '互动通知' }, { icon: Heart, label: '纪念日提醒' }] },
  { title: '隐私与安全', items: [{ icon: Lock, label: '隐私权限' }, { icon: Globe, label: '内容可见范围' }] },
  { title: '外观', items: [{ icon: Palette, label: '童话主题' }] },
  { title: '帮助与反馈', items: [{ icon: HelpCircle, label: '帮助中心' }, { icon: Mail, label: '意见反馈' }] },
];

export default function Settings() {
  const navigate = useNavigate();
  return <div className="min-h-full bg-background"><section className="max-w-md mx-auto px-5 py-6 space-y-5"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><h1 className="text-3xl font-black">设置</h1>{groups.map((group) => <Card key={group.title}><h2 className="font-bold mb-3">{group.title}</h2>{group.items.map((item) => { const Icon = item.icon; return <button key={item.label} className="w-full flex items-center gap-3 py-3 border-b last:border-0 border-border text-left"><Icon className="w-5 h-5 text-primary" /><span className="flex-1">{item.label}</span><ChevronRight className="w-4 h-4 text-muted-foreground" /></button>; })}</Card>)}<div className="text-center text-xs text-muted-foreground"><SoftBadge>独家童话 V1.0</SoftBadge><p className="mt-3">用爱记录每一个瞬间。</p></div></section></div>;
}

