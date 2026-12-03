'use client';

import { useEffect } from 'react';

export function VisitorTracker() {
  useEffect(() => {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const sessionKey = `binca_session_${todayKey}`;
      if (sessionStorage.getItem(sessionKey)) {
        return;
      }
      sessionStorage.setItem(sessionKey, '1');

      const lastVisitDate = localStorage.getItem('binca_last_visit_date');
      const isUniqueToday = lastVisitDate !== todayKey;
      localStorage.setItem('binca_last_visit_date', todayKey);

      fetch('/api/analytics/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isUniqueToday }),
      }).catch(() => {});
    } catch {
      // Ignore storage errors in restricted browsers
    }
  }, []);

  return null;
}
