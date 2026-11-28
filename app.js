try { localStorage.removeItem('dc-job'); } catch (_) {}
if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('./sw.js').catch(() => {}); }
