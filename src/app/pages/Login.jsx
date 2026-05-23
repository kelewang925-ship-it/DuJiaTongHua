import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Heart, Sparkles } from 'lucide-react';
import { authApi } from '../../api';
import { PrimaryButton } from '../components/AppScreen';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await authApi.loginWithWechat();
    setLoading(false);
    navigate('/invite');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/25 to-secondary/35 grid place-items-center px-6">
      <div className="max-w-sm w-full text-center space-y-8 page-enter">
        <div className="relative mx-auto w-28 h-28 rounded-[2.5rem] bg-primary/15 grid place-items-center shadow-inner">
          <Heart className="w-14 h-14 text-primary fill-primary" />
          <Sparkles className="absolute -right-2 -top-2 text-primary" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-primary font-semibold">Exclusive Fairytale</p>
          <h1 className="text-4xl font-black mt-3">独家童话</h1>
          <p className="text-muted-foreground mt-3">记录你们的甜蜜时光，用爱收藏每一个瞬间。</p>
        </div>
        <PrimaryButton onClick={handleLogin}>{loading ? '登录中...' : '微信一键登录'}</PrimaryButton>
        <p className="text-xs text-muted-foreground">登录即代表同意《用户协议》和《隐私政策》</p>
      </div>
    </div>
  );
}

