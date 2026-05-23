import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check, Cloud, Database, RefreshCw } from 'lucide-react';
import { backups, mockUser, userApi } from '../../api';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';

export default function DataBackup() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const backup = async () => { setBusy(true); await userApi.createBackup(); setBusy(false); };
  const percent = Math.round((mockUser.storageUsedGb / mockUser.storageTotalGb) * 100);
  return <div className="app-page min-h-full"><section className="max-w-md mx-auto px-5 py-6 space-y-5 page-enter"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><h1 className="text-3xl font-black">数据备份</h1><Card className="fairytale-hero"><Cloud className="w-10 h-10 text-primary mb-5" /><h2 className="font-bold text-xl">云端同步正常</h2><p className="text-muted-foreground mt-2">数据已自动备份至腾讯云，安全可靠。</p><SoftBadge className="mt-4"><Check className="w-3 h-3 mr-1" />最近同步：2分钟前</SoftBadge></Card><PrimaryButton onClick={backup}><RefreshCw className="inline w-5 h-5 mr-2" />{busy ? '备份中...' : '立即备份'}</PrimaryButton><Card className="paper-panel"><h2 className="font-bold mb-3">历史备份</h2>{backups.map((item, index) => <div key={item} className="flex items-center justify-between py-3 border-b last:border-0 border-border"><span>{item}</span><button className="text-primary text-sm font-bold">恢复</button>{index === 0 && <SoftBadge>最新</SoftBadge>}</div>)}</Card><Card className="paper-panel"><Database className="text-primary mb-2" /><h2 className="font-bold">存储空间</h2><div className="h-3 bg-muted rounded-full overflow-hidden mt-4"><div className="h-full bg-primary rounded-full" style={{ width: `${percent}%` }} /></div><p className="text-sm text-muted-foreground mt-2">已使用 {mockUser.storageUsedGb}GB / {mockUser.storageTotalGb}GB。</p></Card></section></div>;
}



