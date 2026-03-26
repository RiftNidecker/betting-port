import React, { useState, useEffect } from 'react';
import { ArrowRight, Trophy, Shield, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingBall = ({ delay = 0, x = "0%", y = "0%", size = 20 }) => (
  <motion.div
    className="absolute pointer-events-none select-none"
    style={{ left: x, top: y, fontSize: size }}
    animate={{
      y: [0, -40, 0],
      rotate: [0, 360],
      opacity: [0.05, 0.15, 0.05],
    }}
    transition={{
      duration: 12 + Math.random() * 5,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  >
    ⚽
  </motion.div>
);

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const distance = new Date(targetDate).getTime() - Date.now();
      if (distance <= 0) return;
      setTimeLeft({
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="flex gap-1.5 items-end">
      {[
        { val: timeLeft.days, label: 'Д' },
        { val: timeLeft.hours, label: 'Ч' },
        { val: timeLeft.minutes, label: 'М' },
        { val: timeLeft.seconds, label: 'С' },
      ].map(({ val, label }, i) => (
        <React.Fragment key={label}>
          {i > 0 && <span className="text-sporting-green font-black text-xl mb-2 leading-none">:</span>}
          <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-lg px-2 py-1 min-w-[42px]">
            <span className="text-xl font-black font-mono text-sporting-green leading-none">{pad(val)}</span>
            <span className="text-[8px] font-bold text-gray-500 tracking-widest mt-0.5">{label}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const App = () => {
  return (
    <div className="h-screen bg-[#0a0a0a] text-white font-sans selection:bg-sporting-green selection:text-white relative overflow-hidden flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,128,93,0.12)_0%,rgba(10,10,10,1)_70%)]">
        <FloatingBall x="5%" y="15%" size={20} delay={0} />
        <FloatingBall x="88%" y="10%" size={26} delay={2} />
        <FloatingBall x="12%" y="78%" size={18} delay={4} />
        <FloatingBall x="92%" y="72%" size={22} delay={1} />
        <FloatingBall x="50%" y="88%" size={16} delay={3} />
      </div>

      {/* Header */}
      <header className="z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5 py-2.5 flex-shrink-0">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="text-sporting-green drop-shadow-[0_0_6px_rgba(0,128,93,0.6)]" size={20} />
            <div className="text-xl font-serif font-black tracking-tighter italic">
              PORT<span className="text-sporting-green">-</span>BET
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sporting-green/10 border border-sporting-green/30 text-[10px] font-black text-sporting-green tracking-widest uppercase">
            <Shield size={10} />
            Ставка защищена
          </div>
        </div>
      </header>

      <main className="flex-1 relative z-10 flex flex-col justify-center items-center gap-3 px-4 py-3 min-h-0">

        {/* Match Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-3xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.8)] p-4 md:p-6"
        >
          {/* Match date badge */}
          <div className="text-center mb-3">
            <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">
              🏆 Лига Чемпионов · 8 апреля 2026 · 22:00
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            {/* Sporting */}
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-sporting-green/40 bg-black flex items-center justify-center p-2">
                <img
                  src="/sporting_new.png"
                  alt="Sporting CP"
                  className="w-full h-full object-contain scale-125 group-hover:scale-[1.35] transition-transform duration-500"
                />
              </div>
              <div className="text-[11px] md:text-sm font-serif font-black tracking-[0.2em] text-white text-center">СПОРТИНГ</div>
            </div>

            {/* VS + Timer */}
            <div className="flex flex-col items-center gap-3 flex-shrink-0">
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-4xl md:text-6xl font-black italic text-sporting-green tracking-tighter leading-none drop-shadow-[0_0_20px_rgba(0,128,93,0.4)]"
              >
                VS
              </motion.div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex items-center gap-1 text-[9px] font-bold text-gray-500 tracking-widest uppercase">
                  <Clock size={9} className="text-sporting-green" />
                  До матча
                </div>
                <Countdown targetDate="2026-04-08T22:00:00" />
              </div>
            </div>

            {/* Arsenal */}
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-red-600/50 bg-black flex items-center justify-center p-2">
                <div className="absolute inset-0 bg-red-900/10 blur-xl" />
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg"
                  alt="Arsenal FC"
                  className="relative w-full h-full object-contain scale-110 group-hover:scale-125 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/arsenal_fixed.png';
                  }}
                />
              </div>
              <div className="text-[11px] md:text-sm font-serif font-black tracking-[0.2em] text-white text-center">АРСЕНАЛ</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-center w-full max-w-3xl"
        >
          <h1 className="text-2xl md:text-4xl font-serif font-bold mb-2 leading-tight tracking-tighter">
            СТАВЬ НА <span className="text-sporting-green italic">ПОБЕДУ</span> БЕЗ РИСКА
          </h1>

          <p className="text-xs md:text-sm text-gray-400 mb-4 max-w-xl mx-auto leading-snug">
            Ставка <span className="text-white font-bold border-b border-sporting-green/50 italic">20€</span> на Лигу Чемпионов.{' '}
            Проиграешь — вернём всю сумму за 15 минут.
          </p>

          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 20px 50px rgba(0, 128, 93, 0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="bg-sporting-green text-[#0a0a0a] inline-flex items-center gap-3 text-base md:text-xl px-10 py-3.5 md:px-14 md:py-4 rounded-2xl font-black shadow-xl group transition-all duration-300"
          >
            АКТИВИРОВАТЬ
            <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="z-10 py-2 border-t border-white/5 flex-shrink-0">
        <div className="text-center text-[9px] text-gray-600 font-bold tracking-widest uppercase opacity-50">
          Играйте ответственно. Только для новых пользователей. © 2026 Port-Bet
        </div>
      </footer>
    </div>
  );
};

export default App;
