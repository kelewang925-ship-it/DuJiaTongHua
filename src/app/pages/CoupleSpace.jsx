import { useNavigate } from 'react-router';
import { Heart, MessageCircle, ThumbsUp } from 'lucide-react';
import { coupleActivities } from '../../api';
import { BindingPrompt } from '../components/BindingState';
import { Card, IconBubble, SoftBadge } from '../components/AppScreen';
import { useCouple } from '../context/CoupleContext';

export default function CoupleSpace() {
  const navigate = useNavigate();
  const { hasPartner, user, partnerName } = useCouple();

  if (!hasPartner) {
    return (
      <div className="app-page min-h-full pb-24">
        <section className="max-w-md mx-auto px-5 py-7 space-y-5 page-enter">
          <BindingPrompt title="情侣空间还在等另一位主角" />
          <Card className="paper-panel text-center">
            <IconBubble name="heartBook" className="mx-auto inline-flex mb-4" />
            <h2 className="text-xl font-black">绑定后这里会亮起来</h2>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">Day Counter、双人动态流、互相点赞评论和共同纪念日，都会在 TA 加入后解锁。</p>
          </Card>
        </section>
      </div>
    );
  }

  return (
    <div className="app-page min-h-full pb-24">
      <section className="max-w-md mx-auto px-5 py-7 space-y-5 page-enter">
        <Card className="fairytale-hero relative overflow-hidden text-center">
          <div className="absolute right-7 top-7"><IconBubble name="couple" /></div>
          <p className="text-sm text-muted-foreground">我们已经在一起</p>
          <h1 className="text-6xl font-black text-primary my-2">Day {user.daysTogether}</h1>
          <div className="flex items-center justify-between mt-6">
            <div><div className="w-16 h-16 rounded-full bg-primary/20 mx-auto grid place-items-center font-bold">我</div><p className="text-sm mt-2">{user.nickname}</p></div>
            <Heart className="w-10 h-10 text-primary fill-primary" />
            <div><div className="w-16 h-16 rounded-full bg-secondary/40 mx-auto grid place-items-center font-bold">TA</div><p className="text-sm mt-2">{partnerName}</p></div>
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <h2 className="section-title text-xl font-bold">双人动态流</h2>
          <button onClick={() => navigate('/diary/new')} className="text-sm text-primary font-semibold">写一条</button>
        </div>

        {coupleActivities.map((item) => (
          <Card key={item.id} className="paper-panel">
            <div className="flex items-start gap-3">
              <IconBubble name={item.icon} className="shrink-0" />
              <div className="flex-1">
                <div className="flex items-center justify-between"><p className="font-bold">{item.user}</p><span className="text-xs text-muted-foreground">{item.time}</span></div>
                <SoftBadge className="mt-2">{item.type}</SoftBadge>
                <h3 className="text-lg font-bold mt-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{item.content}</p>
                <div className="flex justify-end gap-4 mt-4 text-primary">
                  <span className="inline-flex items-center gap-1"><ThumbsUp className="w-4 h-4" />{item.likes}</span>
                  <span className="inline-flex items-center gap-1"><MessageCircle className="w-4 h-4" />{item.comments}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
