import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, FileText, Image, User, Wand2 } from 'lucide-react';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';

const styles = ['吉卜力童话', '复古漫画', '柔和水彩'];

export default function AIComicGenerator() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('text');
  const [style, setStyle] = useState(styles[0]);
  return (
    <div className="min-h-full bg-background pb-8"><section className="max-w-md mx-auto px-5 py-6 space-y-5">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button>
      <h1 className="text-3xl font-black">AI漫画配置</h1>
      <Card><div className="aspect-square rounded-[2rem] bg-gradient-to-br from-primary/20 to-secondary/30 grid place-items-center text-center"><Image className="w-14 h-14 text-primary mx-auto mb-3" /><p className="font-bold">原始照片 / 日记预览</p></div></Card>
      <div className="grid grid-cols-2 gap-3"><button onClick={() => setMode('text')} className={`rounded-3xl p-4 border ${mode === 'text' ? 'border-primary bg-primary/10' : 'border-border bg-card'}`}><FileText className="mx-auto mb-2" />日记转漫画</button><button onClick={() => setMode('photo')} className={`rounded-3xl p-4 border ${mode === 'photo' ? 'border-primary bg-primary/10' : 'border-border bg-card'}`}><Image className="mx-auto mb-2" />照片转漫画</button></div>
      <div><h2 className="font-bold mb-3">漫画风格</h2><div className="flex gap-3 overflow-x-auto pb-2">{styles.map((item) => <button key={item} onClick={() => setStyle(item)} className={`min-w-32 rounded-3xl border p-4 ${style === item ? 'border-primary bg-primary/10' : 'border-border bg-card'}`}><div className="h-20 rounded-2xl bg-gradient-to-br from-accent to-secondary/40 mb-3" /><span className="text-sm font-bold">{item}</span></button>)}</div></div>
      <Card><div className="flex items-center gap-3"><User className="text-primary" /><div><h3 className="font-bold">角色一致性追踪</h3><p className="text-sm text-muted-foreground">根据双方头像保持人物形象稳定。</p></div><SoftBadge>已开启</SoftBadge></div></Card>
      <PrimaryButton onClick={() => navigate('/ai/generating', { state: { type: 'comic', style } })}><Wand2 className="inline w-5 h-5 mr-2" />施展AI魔法（10秒）</PrimaryButton>
    </section></div>
  );
}

