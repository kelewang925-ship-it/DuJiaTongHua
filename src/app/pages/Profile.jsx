import { useNavigate } from 'react-router';
import { ChevronRight, Gem, LogOut, Shield, UserPlus } from 'lucide-react';
import { BindingPrompt, UnboundBanner } from '../components/BindingState';
import { Card, FairytaleIcon, IconBubble, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

const menus = [
  { title: '纪念日管理', sub: '生日、恋爱日、自定义提醒', icon: 'anniversary', path: '/anniversary' },
  { title: '导出与备份', sub: '纪念册PDF与云端备份', icon: 'exportBook', path: '/export/pdf' },
  { title: '存储空间管理', sub: '照片、视频、AI作品容量', icon: 'backup', path: '/data/backup' },
  { title: '应用设置', sub: '通知、隐私、主题与帮助', icon: 'settings', path: '/settings' },
];

export default function Profile() {
  const navigate = useNavigate();
  const { user, hasPartner, partnerName, unbindForDemo } = useCouple();
  return (
    <div className="app-page min-h-full pb-24">
      <section className="max-w-md mx-auto px-5 py-7 space-y-5 page-enter">
        <Card className="fairytale-hero text-center">
          <div className="mx-auto flex justify-center"><FairytaleIcon name="profile" size="lg" /></div>
          <h1 className="text-2xl font-black mt-4">{user.nickname}</h1>
          <SoftBadge className="mt-3"><Gem className="w-3 h-3 mr-1" />{user.memberLevel}</SoftBadge>
          <div className="mt-4 flex justify-center">
            <SoftBadge>{hasPartner ? `已关联 ${partnerName}` : '暂未关联另一半'}</SoftBadge>
          </div>
        </Card>

        {!hasPartner && <BindingPrompt compact title="在个人中心完成关联" />}
        {hasPartner && <button type="button" onClick={unbindForDemo} className="tap-soft w-full rounded-full border border-border py-3 text-muted-foreground">演示切换为未绑定状态</button>}

        <div className="grid grid-cols-2 gap-3">
          <Card className="text-center paper-panel"><p className="text-2xl font-black text-primary">{hasPartner ? user.daysTogether : '--'}</p><p className="text-xs text-muted-foreground">在一起天数</p></Card>
          <Card className="text-center paper-panel"><p className="text-2xl font-black text-primary">{hasPartner ? user.memoryCount : 0}</p><p className="text-xs text-muted-foreground">共享回忆</p></Card>
        </div>

        {!hasPartner && <UnboundBanner text="绑定前，导出、相册、纪念日会以个人模式运行，之后可同步为双人内容。" />}

        {menus.map((item) => <Card key={item.title} onClick={() => navigate(item.path)} className="paper-panel"><div className="flex items-center gap-3"><IconBubble name={item.icon} className="shrink-0" /><div className="flex-1"><h2 className="font-bold">{item.title}</h2><p className="text-sm text-muted-foreground">{item.sub}</p></div><ChevronRight className="text-muted-foreground" /></div></Card>)}
        <Card><div className="flex items-center gap-3 text-muted-foreground">{hasPartner ? <Shield className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}{hasPartner ? '你们的记录默认仅双方可见' : '当前记录默认仅自己可见，绑定后可选择共享'}</div></Card>
        <button className="w-full rounded-full border border-border py-3 text-muted-foreground"><LogOut className="inline w-4 h-4 mr-1" />退出登录</button>
      </section>
    </div>
  );
}
