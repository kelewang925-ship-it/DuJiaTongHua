import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Download, RotateCcw, Share2 } from 'lucide-react';
import { PrimaryButton } from '../components/AppScreen';

const tips = ['正在把第134次约会画进漫画书...', '给回忆撒一点桃粉色魔法...', '整理你们的甜蜜镜头...', '快好了，童话正在装订中...'];

export default function GeneratingProgress() {
  const navigate = useNavigate();
  const location = useLocation();
  const { type = 'comic' } = location.state || {};
  const [progress, setProgress] = useState(8);
  useEffect(() => { const id = setInterval(() => setProgress((p) => Math.min(100, p + 8)), 350); return () => clearInterval(id); }, []);
  const done = progress >= 100;
  return <div className="min-h-screen bg-gradient-to-br from-primary to-[#8f6b63] text-white grid place-items-center px-6"><div className="max-w-sm w-full text-center space-y-6">
    {!done ? <><div className="relative mx-auto w-44 h-44 rounded-[3rem] bg-white/20 grid place-items-center text-7xl animate-pulse">🧸</div><h1 className="text-2xl font-black">AI正在创作</h1><p className="tracking-[0.18em] text-sm opacity-90">{tips[progress % tips.length]}</p><div className="h-4 rounded-full bg-white/25 overflow-hidden"><div className="h-full bg-white rounded-full transition-all" style={{ width: `${progress}%` }} /></div><p>{progress}%</p></> : <><div className="w-52 h-52 rounded-[3rem] bg-white/20 mx-auto grid place-items-center text-7xl">✨</div><h1 className="text-3xl font-black">生成完成</h1><p className="opacity-90">你的{type === 'comic' ? '漫画' : '视频'}已经准备好了。</p><div className="grid grid-cols-2 gap-3"><button className="rounded-full bg-white/20 py-3"><Download className="inline w-4 h-4 mr-1" />下载</button><button className="rounded-full bg-white/20 py-3"><Share2 className="inline w-4 h-4 mr-1" />分享</button></div><PrimaryButton className="bg-white text-primary shadow-none" onClick={() => navigate('/ai-studio')}><RotateCcw className="inline w-4 h-4 mr-1" />返回工坊</PrimaryButton></>}
  </div></div>;
}

