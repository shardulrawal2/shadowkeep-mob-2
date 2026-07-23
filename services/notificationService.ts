
export const notificationService = {
  requestPermission: async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      console.warn("Notifications not supported in this environment");
      return false;
    }
    if (Notification.permission === 'granted') return true;
    try {
      const status = await Notification.requestPermission();
      return status === 'granted';
    } catch (e) {
      console.error("Error requesting notification permission:", e);
      return false;
    }
  },

  playChime: () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now); // D5
      gain1.gain.setValueAtTime(0.3, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.5);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880, now + 0.15); // A5
      gain2.gain.setValueAtTime(0.3, now + 0.15);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.15);
      osc2.stop(now + 0.8);
    } catch (e) {
      console.warn("Audio Context chime failed:", e);
    }
  },

  send: (title: string, body: string, playSound = true) => {
    if (playSound) {
      notificationService.playChime();
    }

    if (('Notification' in window) && Notification.permission === 'granted') {
      try {
        const n = new Notification(`SHADOWKEEP: ${title}`, { 
          body, 
          icon: 'https://img.icons8.com/ios-filled/100/ffffff/shield.png',
          silent: false,
          requireInteraction: false
        });
        
        n.onclick = () => {
          window.focus();
          n.close();
        };
      } catch (e) {
        console.warn("System notification display failed:", e);
      }
    } else {
      console.warn("Notification permission not granted. Triggering in-app audio/alert.");
    }
  }
};

