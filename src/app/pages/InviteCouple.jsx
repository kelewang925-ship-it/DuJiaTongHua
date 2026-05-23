import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Copy, Heart, QrCode, Sparkles } from 'lucide-react';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function InviteCouple() {
  const navigate = useNavigate();
  const { inviteCode, bindWithCode, binding } = useCouple();
  const [inputCode, setInputCode] = useState('');

  const bind = async () => {
    await bindWithCode(inputCode || inviteCode);
    navigate('/couple-space');
  };

  return (
    <div className="app-page min-h-screen">
      <section className="max-w-md mx-auto px-5 py-8 space-y-5 page-enter">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button>
        <div className="text-center">
          <Heart className="mx-auto w-12 h-12 text-primary fill-primary" />
          <h1 className="text-3xl font-black mt-3">邀请你的爱人</h1>
          <p className="text-muted-foreground mt-2">扫码或输入 6 位童话暗号，完成后你们将拥有一个只属于彼此的情侣空间。</p>
        </div>
        <Card className="fairytale-hero relative overflow-hidden">
          <Sparkles className="absolute right-6 top-6 text-primary/40" />
          <p className="text-sm text-muted-foreground">童话暗号</p>
          <div className="text-4xl font-black tracking-[0.25em] my-5">{inviteCode}</div>
          <div className="flex gap-4 items-center">
            <div className="qr-ticket w-24 h-24 rounded-3xl bg-white border-2 border-primary/40 grid place-items-center"><QrCode className="w-12 h-12 text-primary" /></div>
            <button className="tap-soft flex-1 rounded-full bg-primary text-white py-3 font-bold"><Copy className="inline w-4 h-4 mr-1" />复制暗号</button>
          </div>
          <div className="mt-4 flex gap-2 flex-wrap"><SoftBadge>24小时有效</SoftBadge><SoftBadge>仅双方可见</SoftBadge></div>
        </Card>
        <PrimaryButton onClick={bind}>{binding ? '正在建立双人空间...' : '分享给我的爱人'}</PrimaryButton>
        <Card className="paper-panel">
          <label className="text-sm font-bold">输入对方的邀请码</label>
          <input value={inputCode} onChange={(e) => setInputCode(e.target.value.toUpperCase())} maxLength={6} className="input-story mt-3 w-full rounded-2xl bg-muted/50 border border-border px-4 py-3 outline-none tracking-[0.2em]" placeholder="例如 A7B9X2" />
          <button onClick={bind} className="tap-soft mt-3 w-full rounded-full border border-primary text-primary py-3 font-bold">{binding ? '绑定中...' : '完成绑定'}</button>
        </Card>
      </section>
    </div>
  );
}
