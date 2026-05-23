import { aiWorks, anniversaries, backups, capsules, coupleActivities, mockUser, photos, recentMemories } from './mockData';

const wait = (data, ms = 180) => new Promise((resolve) => setTimeout(() => resolve({ ok: true, data }), ms));

export const authApi = {
  loginWithWechat: () => wait({ user: mockUser, needInvite: !mockUser.hasPartner }),
  getInviteCode: () => wait({ code: 'A7B9X2', qrPayload: 'exclusive-fairytale://invite/A7B9X2', expiresInHours: 24 }),
  bindCouple: ({ code }) => wait({ relationId: 'rel_520', code, partnerName: mockUser.partnerName, status: 'BOUND' }),
  getRelationStatus: () => wait({ hasPartner: mockUser.hasPartner, partnerName: mockUser.partnerName, inviteCode: 'A7B9X2' }),
};

export const memoryApi = {
  listRecentMemories: () => wait(recentMemories),
  getDiaryDetail: (id) => wait({ id, title: '今天的约会真开心', content: '今天我们一起去了海边，天气特别好，阳光洒在海面上波光粼粼。\n\n我们在沙滩上散步，捡贝壳，还堆了一个小沙堡。你说这是我们的城堡，要永远守护它。\n\n傍晚的时候，我们坐在海边看日落。夕阳把天空染成橙红色，特别美。', tags: ['约会', '海边', '开心'] }),
  createDiary: (payload) => wait({ id: Date.now(), ...payload }),
  listPhotos: () => wait(photos),
  uploadPhotos: (payload) => wait({ uploaded: payload?.length || 0 }),
};

export const coupleApi = {
  getCoupleSummary: () => wait({ hasPartner: mockUser.hasPartner, daysTogether: mockUser.daysTogether, partnerName: mockUser.partnerName }),
  listActivities: () => wait(coupleActivities),
};

export const aiApi = {
  listWorks: () => wait(aiWorks),
  createComic: (payload) => wait({ jobId: 'comic_job_001', ...payload }),
  createVideo: (payload) => wait({ jobId: 'video_job_001', ...payload }),
  getGenerationProgress: () => wait({ progress: 100, status: 'success' }),
};

export const anniversaryApi = {
  listAnniversaries: () => wait(anniversaries),
  saveAnniversary: (payload) => wait({ id: Date.now(), ...payload }),
};

export const userApi = {
  getProfile: () => wait(mockUser),
  listBackups: () => wait(backups),
  createBackup: () => wait({ createdAt: new Date().toISOString() }),
  restoreBackup: (backupId) => wait({ backupId }),
  exportChronicle: (payload) => wait({ downloadUrl: '/mock/fairytale-chronicle.pdf', expiresInHours: 24, ...payload }),
  listTimeCapsules: () => wait(capsules),
};
