import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, mockUser } from '../../api';

const STORAGE_KEY = 'exclusive_fairytale_couple_bound';
const CoupleContext = createContext(null);

function readStoredBinding() {
  if (typeof window === 'undefined') return mockUser.hasPartner;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === null) return Boolean(mockUser.hasPartner);
  return saved === 'true';
}

export function CoupleProvider({ children }) {
  const [hasPartner, setHasPartner] = useState(readStoredBinding);
  const [inviteCode, setInviteCode] = useState('A7B9X2');
  const [binding, setBinding] = useState(false);

  useEffect(() => {
    authApi.getInviteCode().then((res) => {
      if (res.ok && res.data?.code) setInviteCode(res.data.code);
    });
  }, []);

  const persistBinding = (value) => {
    setHasPartner(value);
    window.localStorage.setItem(STORAGE_KEY, String(value));
  };

  const bindWithCode = async (code) => {
    setBinding(true);
    const res = await authApi.bindCouple({ code: code || inviteCode });
    setBinding(false);
    if (res.ok) persistBinding(true);
    return res;
  };

  const value = useMemo(() => ({
    user: mockUser,
    hasPartner,
    inviteCode,
    partnerName: hasPartner ? mockUser.partnerName : '',
    binding,
    bindWithCode,
    unbindForDemo: () => persistBinding(false),
  }), [hasPartner, inviteCode, binding]);

  return <CoupleContext.Provider value={value}>{children}</CoupleContext.Provider>;
}

export function useCouple() {
  const context = useContext(CoupleContext);
  if (!context) throw new Error('useCouple must be used inside CoupleProvider');
  return context;
}
