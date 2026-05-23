import { Outlet, useLocation, useNavigate } from 'react-router';
import { fairytaleIcons } from '../../assets/image/icons';
import { useCouple } from '../context/CoupleContext';

const tabs = [
  { path: '/', icon: fairytaleIcons.heartBook, label: '首页' },
  { path: '/couple-space', icon: fairytaleIcons.couple, label: '情侣空间', relationAware: true },
  { path: '/diary/new', icon: fairytaleIcons.diary, label: '记录' },
  { path: '/ai-studio', icon: fairytaleIcons.magic, label: 'AI创作' },
  { path: '/profile', icon: fairytaleIcons.profile, label: '我的' },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { hasPartner } = useCouple();
  const isActive = (path) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path));

  return (
    <div className="storybook-shell h-screen flex flex-col bg-background">
      <div className="flex-1 overflow-auto"><Outlet /></div>
      <nav className="tab-bar bg-card/95 backdrop-blur border-t border-border safe-area-bottom shadow-[0_-12px_30px_rgba(74,62,61,0.06)]">
        <div className="max-w-md mx-auto h-[4.6rem] grid grid-cols-5">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            const showDot = tab.relationAware && !hasPartner;
            return (
              <button key={tab.path} onClick={() => navigate(tab.path)} className={`tab-item ${active ? 'tab-item-active' : ''} flex flex-col items-center justify-center gap-1.5`}>
                <span className={`relative rounded-2xl p-1 transition ${active ? 'bg-primary/15 scale-110' : 'bg-transparent opacity-70'}`}>
                  <img src={tab.icon} alt="" aria-hidden="true" className="w-7 h-7 object-contain" />
                  {showDot && <span className="relation-dot" />}
                </span>
                <span className={`text-[11px] ${active ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
