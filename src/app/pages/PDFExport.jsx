import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Download, FileText, Image } from 'lucide-react';
import { userApi } from '../../api';
import { UnboundBanner } from '../components/BindingState';
import { Card, PrimaryButton, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function PDFExport() {
  const navigate = useNavigate();
  const { hasPartner } = useCouple();
  const [range, setRange] = useState('30');
  const [exporting, setExporting] = useState(false);
  const start = async () => {
    setExporting(true);
    await userApi.exportChronicle({ range, mode: hasPartner ? 'couple' : 'personal' });
    setExporting(false);
  };
  return <div className="app-page min-h-full"><section className="max-w-md mx-auto px-5 py-6 space-y-5 page-enter"><button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-muted-foreground"><ArrowLeft className="w-4 h-4" />返回</button><h1 className="text-3xl font-black">童话纪念册导出</h1>{!hasPartner && <UnboundBanner text="未绑定时会导出个人纪念册；绑定后可导出双人互动版本。" />}<Card className="fairytale-hero"><div className="mx-auto w-56 h-36 rounded-[2rem] bg-card shadow-2xl rotate-[-3deg] border border-border p-5"><FileText className="text-primary mb-3" /><h2 className="font-black">{hasPartner ? 'Our Fairytale Chronicle' : 'My Fairytale Draft'}</h2><p className="text-xs text-muted-foreground mt-2">日记、评论、照片和AI作品合集</p></div></Card><Card className="paper-panel"><h2 className="font-bold mb-3">导出范围</h2><div className="grid grid-cols-3 gap-2">{['30', '90', 'all'].map((item) => <button key={item} onClick={() => setRange(item)} className={`rounded-2xl py-3 ${range === item ? 'bg-primary text-white' : 'bg-muted/50'}`}>{item === 'all' ? '全部' : `${item}天`}</button>)}</div></Card><Card className="paper-panel"><h2 className="font-bold mb-3">包含内容</h2><div className="flex gap-2 flex-wrap"><SoftBadge><FileText className="w-3 h-3 mr-1" />日记</SoftBadge><SoftBadge><Image className="w-3 h-3 mr-1" />照片</SoftBadge><SoftBadge><Calendar className="w-3 h-3 mr-1" />纪念日</SoftBadge><SoftBadge>{hasPartner ? '互动评论' : '个人备注'}</SoftBadge></div></Card><PrimaryButton onClick={start}><Download className="inline w-5 h-5 mr-2" />{exporting ? '导出中...' : '开始导出'}</PrimaryButton><p className="text-xs text-muted-foreground text-center">导出链接有效 24 小时，可分享给微信好友。</p></section></div>;
}
