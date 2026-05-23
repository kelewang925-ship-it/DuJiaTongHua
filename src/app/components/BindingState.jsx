import { Copy, HeartHandshake, KeyRound, QrCode, ScanLine, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCouple } from '../context/CoupleContext';
import { Card, IconBubble, PrimaryButton, SoftBadge } from './AppScreen';

export function BindingPrompt({ compact = false, title = '先把 TA 邀进你的童话书' }) {
  const navigate = useNavigate();
  const { inviteCode, bindWithCode, binding } = useCouple();

  const quickBind = async () => {
    await bindWithCode(inviteCode);
  };

  return (
    <Card className={`binding-card fairytale-hero relative overflow-hidden ${compact ? 'p-4' : ''}`}>
      <div className="binding-constellation" />
      <div className="relative flex items-start gap-4">
        <IconBubble name="couple" className="shrink-0" />
        <div className="flex-1 min-w-0">
          <SoftBadge><Sparkles className="w-3 h-3 mr-1" />未关联对象</SoftBadge>
          <h2 className={`${compact ? 'text-xl' : 'text-2xl'} font-black mt-3`}>{title}</h2>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">绑定后，日记、相册、纪念日和 AI 作品会进入双人空间；未绑定前你可以先单人记录，等 TA 加入后再同步。</p>
        </div>
      </div>

      <div className={`relative mt-5 ${compact ? 'grid grid-cols-[5.5rem_1fr] gap-3' : 'grid grid-cols-[6.5rem_1fr] gap-4'} items-center`}>
        <div className="qr-ticket grid place-items-center rounded-[1.6rem] bg-white/80 border border-primary/30 aspect-square">
          <QrCode className="w-12 h-12 text-primary" />
        </div>
        <div className="space-y-3 min-w-0">
          <div className="rounded-3xl bg-white/70 border border-border px-4 py-3">
            <p className="text-xs text-muted-foreground">邀请编码</p>
            <p className="font-black text-2xl tracking-[0.22em] text-primary truncate">{inviteCode}</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => navigate('/invite')} className="tap-soft rounded-full bg-primary text-white py-2.5 text-sm font-bold"><ScanLine className="inline w-4 h-4 mr-1" />扫码邀请</button>
            <button type="button" onClick={quickBind} className="tap-soft rounded-full border border-primary text-primary py-2.5 text-sm font-bold"><KeyRound className="inline w-4 h-4 mr-1" />{binding ? '绑定中' : '演示绑定'}</button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function UnboundBanner({ text = '当前还没有关联对象，内容会先保存在你的个人童话书里。' }) {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate('/invite')} className="unbound-banner tap-soft w-full text-left rounded-[1.4rem] border border-primary/30 bg-primary/10 px-4 py-3">
      <span className="flex items-center gap-3">
        <HeartHandshake className="w-5 h-5 text-primary shrink-0" />
        <span className="flex-1 text-sm text-foreground">{text}</span>
        <Copy className="w-4 h-4 text-primary" />
      </span>
    </button>
  );
}
