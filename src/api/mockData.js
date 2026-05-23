export const mockUser = {
  id: 'user_001',
  nickname: '小甜心',
  memberLevel: 'Premium Fairytale Member',
  hasPartner: false,
  partnerName: '大宝贝',
  daysTogether: 520,
  memoryCount: 128,
  storageUsedGb: 2.3,
  storageTotalGb: 10,
};

export const recentMemories = [
  { id: 1, type: 'diary', title: '今天的约会真开心', content: '我们一起去了海边，看日落、捡贝壳，还把风装进口袋里。', date: '2026-04-15', icon: 'diary', tags: ['约会', '海边'] },
  { id: 2, type: 'photo', title: '周末的早餐', content: '三张宝丽来小相片，都是热腾腾的日常。', date: '2026-04-14', icon: 'camera', tags: ['美食', '日常'] },
  { id: 3, type: 'anniversary', title: '纪念日快到了', content: '今天是我们在一起的第 500 天，偷偷准备一个小惊喜。', date: '2026-04-13', icon: 'anniversary', tags: ['纪念日'] },
];

export const coupleActivities = [
  { id: 1, user: '小甜心', avatar: '我', title: '今天的约会好开心', content: '把海风和落日都存进这里。', time: '2小时前', likes: 12, comments: 3, type: '日记', icon: 'diary' },
  { id: 2, user: '大宝贝', avatar: 'TA', title: '早餐相册更新', content: '你说这杯拿铁像一朵云。', time: '5小时前', likes: 9, comments: 2, type: '照片', icon: 'camera' },
  { id: 3, user: '小甜心', avatar: '我', title: 'AI生成的漫画', content: '我们的故事变成了漫画分镜。', time: '昨天', likes: 18, comments: 6, type: 'AI作品', icon: 'magic' },
];

export const aiWorks = [
  { id: 1, title: '海边的约会', type: '漫画', meta: '水彩风' },
  { id: 2, title: '我们的一天', type: '视频', meta: '28秒' },
  { id: 3, title: '纪念日快乐', type: '漫画', meta: '复古分镜' },
  { id: 4, title: '早餐时光', type: '视频', meta: '32秒' },
];

export const anniversaries = [
  { id: 1, title: '宝贝生日', subtitle: '准备一份小惊喜', days: 3, icon: 'gift', progress: 85 },
  { id: 2, title: '恋爱纪念日', subtitle: '第 520 天快乐', days: 12, icon: 'anniversary', progress: 60 },
  { id: 3, title: '第一次约会', subtitle: '海边和晚风', days: 28, icon: 'heartBook', progress: 35 },
];

export const capsules = [
  { id: 1, title: '给一年后的我们', content: '希望一年后的我们还像现在一样幸福。', unlock: '2027-04-15', days: 328, locked: true },
  { id: 2, title: '第500天的约定', content: '今天是我们在一起的第500天，要一直幸福下去。', unlock: '2026-05-20', days: 0, locked: false },
];

export const photos = Array.from({ length: 9 }, (_, i) => ({ id: i + 1, date: i < 4 ? '2026-04-15' : '2026-04-14', tag: i % 2 ? '日常' : '约会' }));

export const backups = ['今天 18:20', '昨天 21:08', '2026-05-20 09:30'];

