import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../App';
import { Download, X, Share } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSettings } from '../context/SettingsContext';

export default function PWAInstall() {
  const { pwa } = useContext(AuthContext);
  const { settings: appSettings } = useSettings();
  const [isDismissed, setIsDismissed] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream);
  }, []);

  const isStandalone = typeof window !== 'undefined' && 
                        (window.matchMedia('(display-mode: standalone)').matches || 
                        (window.navigator as any).standalone === true);

  if (pwa?.isInstalled || isStandalone || isDismissed) return null;

  // For Android/Chrome where deferredPrompt is supported
  if (!isIOS && pwa?.deferredPrompt) {
    return (
      <AnimatePresence>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 z-[100] bg-white border border-[#D50000]/10 p-4 rounded-[2rem] flex items-center justify-between shadow-2xl md:max-w-md md:left-auto md:right-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#D50000]/5 border border-[#D50000]/10 rounded-2xl flex items-center justify-center shrink-0">
              {appSettings.logo ? (
                  <img src={appSettings.logo} className="w-8 h-8 object-contain" alt="Logo" />
              ) : (
                  <img src="/logo.png" className="w-8 h-8 object-contain" alt="Logo" />
              )}
            </div>
            <div>
              <h4 className="text-gray-900 font-bold text-sm leading-tight">সদাই ভাই এ্যাপ</h4>
              <p className="text-gray-500 text-[10px] leading-tight">সেরা অভিজ্ঞতার জন্য ইনস্টল করুন</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
              <button 
                onClick={pwa.install}
                className="bg-[#D50000] text-white px-5 py-2.5 rounded-xl text-[11px] font-bold transition-all active:scale-95"
              >
                ইনস্টল
              </button>
              <button 
                onClick={() => setIsDismissed(true)}
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-full"
              >
                <X size={20} />
              </button>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // For iOS where we show instructions
  if (isIOS) {
    return (
      <AnimatePresence>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 z-[100] bg-white border border-[#D50000]/10 p-4 rounded-[2rem] shadow-2xl md:max-w-md md:left-auto md:right-8"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D50000]/5 border border-[#D50000]/10 rounded-xl flex items-center justify-center shrink-0">
                    <img src="/logo.png" className="w-6 h-6 object-contain" alt="Logo" />
                  </div>
                  <h4 className="text-gray-900 font-bold text-sm">ইনস্টল নির্দেশিকা (iOS)</h4>
                </div>
                <button onClick={() => setIsDismissed(true)} className="text-gray-400">
                  <X size={20} />
                </button>
            </div>
            
            <div className="space-y-2 py-2">
                <div className="flex items-center gap-3 text-[11px] text-gray-600">
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">1</div>
                  <span>নিচের <Share size={14} className="inline text-blue-500" /> আইকনে ক্লিক করুন</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-gray-600">
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">2</div>
                  <span>এরপর <span className="font-bold font-mono text-[9px] px-1 bg-gray-50 border rounded uppercase">Add to Home Screen</span> অপশনটি বেছে নিন</span>
                </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return null;
}
