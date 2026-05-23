import { useNavigate } from 'react-router';
import { ArrowLeft, Home } from 'lucide-react';
import { PrimaryButton } from '../components/AppScreen';

export default function NotFound() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-background grid place-items-center px-6"><div className="max-w-sm text-center space-y-5"><div className="text-7xl">📖</div><h1 className="text-3xl font-black">页面走丢了</h1><p className="text-muted-foreground">这页童话还没有写好，我们先回到首页吧。</p><PrimaryButton onClick={() => navigate('/')}><Home className="inline w-5 h-5 mr-2" />返回首页</PrimaryButton><button onClick={() => navigate(-1)} className="text-muted-foreground"><ArrowLeft className="inline w-4 h-4 mr-1" />返回上一页</button></div></div>;
}

