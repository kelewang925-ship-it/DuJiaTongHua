import { ArrowLeft, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';
import { fairytaleIcons } from '../../assets/image/icons';

export function MobileScreen({ title, subtitle, children, action, showBack = false }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-full bg-background text-foreground pb-24">
      <header className="sticky top-0 z-20 bg-background/85 backdrop-blur border-b border-border/50 px-5 py-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <button type="button" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-sm" aria-label="返回">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs uppercase tracking-[0.28em] text-primary font-semibold">Exclusive Fairytale</p>
            <h1 className="text-2xl font-bold truncate">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          {action}
        </div>
      </header>
      <main className="px-5 py-6 space-y-5 max-w-md mx-auto w-full">{children}</main>
    </div>
  );
}

export function Card({ children, className = '', onClick }) {
  return (
    <div onClick={onClick} className={`fairytale-card bg-card border border-border rounded-[1.75rem] shadow-sm p-5 ${onClick ? 'cursor-pointer hover:shadow-md transition' : ''} ${className}`}>
      {children}
    </div>
  );
}

export function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button type="button" className={`liquid-button w-full rounded-full bg-primary text-primary-foreground py-3.5 px-5 font-semibold shadow-lg shadow-pink-200/60 hover:translate-y-[-1px] transition ${className}`} {...props}>
      {children}
    </button>
  );
}

export function SoftBadge({ children, className = '' }) {
  return <span className={`inline-flex items-center rounded-full bg-secondary/50 px-3 py-1 text-xs text-foreground ${className}`}>{children}</span>;
}

export function FairytaleIcon({ name, size = 'md', className = '' }) {
  const icon = fairytaleIcons[name] || fairytaleIcons.heartBook;
  const sizeClass = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11';
  return <img src={icon} alt="" aria-hidden="true" className={`${sizeClass} object-contain ${className}`} />;
}

export function IconBubble({ name, className = '' }) {
  return (
    <div className={`icon-bubble rounded-3xl bg-[#fff8ee] border border-border/70 shadow-[0_10px_30px_rgba(255,138,138,0.14)] p-2 ${className}`}>
      <FairytaleIcon name={name} />
    </div>
  );
}

export function MagicIllustration({ label = 'AI Magic', icon }) {
  return (
    <div className="fairytale-card relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/20 via-accent/40 to-secondary/30 border border-border p-6 min-h-40 flex items-center justify-center">
      <div className="absolute -top-10 -right-8 w-32 h-32 rounded-full bg-white/40 blur-xl" />
      <div className="absolute bottom-4 left-5 text-primary/30"><Sparkles className="w-10 h-10" /></div>
      <div className="relative text-center">
        <div className="mx-auto mb-3 w-20 h-20 rounded-[2rem] bg-white/70 shadow-inner flex items-center justify-center text-4xl">{icon || '✨'}</div>
        <p className="font-bold text-lg">{label}</p>
      </div>
    </div>
  );
}

