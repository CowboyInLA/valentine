import { useState, useEffect, useRef } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import HeartBackground from './components/HeartBackground';
import { Heart } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [noButtonPosition, setNoButtonPosition] = useState({ top: '400px', left: '880px' });
  const [isNoButtonMoving, setIsNoButtonMoving] = useState(false);

  const moveNoButton = () => {
    if (isNoButtonMoving) return;
    
    setIsNoButtonMoving(true);
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 60;
    
    const newTop = Math.random() * maxY;
    const newLeft = Math.random() * maxX;
    
    setNoButtonPosition({
      top: `${newTop}px`,
      left: `${newLeft}px`
    });
    
    setTimeout(() => setIsNoButtonMoving(false), 300);
  };

  const handleContinue = () => {
    navigate('/valentine');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#1a0505' }}>
      <HeartBackground />
      <div className="vignette-overlay" />
      <div className="texture-overlay" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-2xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="mb-8"
        >
          <Heart className="w-20 h-20 mx-auto text-[#E6C288] heart-float" fill="#E6C288" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl font-bold mb-4 text-[#F5E6D3]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Hai Sayang
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-2xl md:text-3xl mb-12 text-[#D4B4B4] font-handwritten"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Mau lanjut ga nih?
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex gap-6 justify-center items-center relative"
          style={{ minHeight: '80px' }}
        >
          <button
            data-testid="lanjut-button"
            onClick={handleContinue}
            className="gold-shine bg-[#E6C288] text-[#2A0A0A] hover:bg-[#D4AF37] rounded-full px-10 py-4 font-serif text-xl shadow-[0_0_30px_rgba(230,194,136,0.4)] transform hover:scale-105 active:scale-95 z-20"
            style={{ fontFamily: "'Playfair Display', serif", transition: 'all 0.3s ease' }}
          >
            Lanjut
          </button>

          <button
            data-testid="tidak-button"
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            className="escape-button bg-transparent border border-[#5C1B1B] text-[#D4B4B4] hover:bg-[#5C1B1B]/20 rounded-full px-8 py-4 font-sans text-sm backdrop-blur-sm"
            style={{
              position: 'absolute',
              top: noButtonPosition.top,
              left: noButtonPosition.left,
              transform: 'translate(-50%, -50%)',
              transition: 'all 0.3s ease'
            }}
          >
            Tidak
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

const ValentinePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/slideshow');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#1a0505' }}>
      <HeartBackground />
      <div className="vignette-overlay" />
      <div className="texture-overlay" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-8 max-w-3xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="bg-[#2A0A0A]/60 backdrop-blur-xl border border-[#E6C288]/20 shadow-2xl rounded-3xl p-10 md:p-14"
        >
          <Heart className="w-16 h-16 mx-auto mb-8 text-[#E6C288] pulse-soft" fill="#E6C288" />
          
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-8 text-[#E6C288]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Selamat Hari Valentine, Sayang
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg md:text-xl leading-relaxed text-[#F5E6D3] font-light"
            style={{ fontFamily: "'Manrope', sans-serif", lineHeight: '1.8' }}
          >
            Aku cuma mau bilang terima kasih karena sudah jadi orang yang paling percaya sama aku, bahkan di saat aku sendiri ragu. Kehadiran kamu bukan cuma pelengkap, tapi penyemangat terbesarku. Semoga kita bisa terus saling menjaga dan tumbuh bareng selamanya. I love you more than words can say.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
};

const SlideshowPage = () => {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isAudioReady, setIsAudioReady] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1658851866325-49fb8b7fbcb2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZSUyMGFlc3RoZXRpYyUyMHN1bnNldHxlbnwwfHx8fDE3NzA5OTU5OTB8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1647843702104-daa0ed3ff740?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwyfHxyb21hbnRpYyUyMGNvdXBsZSUyMGFlc3RoZXRpYyUyMHN1bnNldHxlbnwwfHx8fDE3NzA5OTU5OTB8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1715614177635-8d1f3917671d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwzfHxyb21hbnRpYyUyMGNvdXBsZSUyMGFlc3RoZXRpYyUyMHN1bnNldHxlbnwwfHx8fDE3NzA5OTU5OTB8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1699726256380-d1e393507b4b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHw0fHxyb21hbnRpYyUyMGNvdXBsZSUyMGFlc3RoZXRpYyUyMHN1bnNldHxlbnwwfHx8fDE3NzA5OTU5OTB8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1760102994369-14f5751fb64f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHw0fHxhZXN0aGV0aWMlMjBmbG93ZXJzJTIwbG92ZSUyMHJvbWFuY2V8ZW58MHx8fHwxNzcwOTk2MDAxfDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1579287582449-194c5c4bf429?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHxhZXN0aGV0aWMlMjBmbG93ZXJzJTIwbG92ZSUyMHJvbWFuY2V8ZW58MHx8fHwxNzcwOTk2MDAxfDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1697497343916-a46b3df84328?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBmbG93ZXJzJTIwbG92ZSUyMHJvbWFuY2V8ZW58MHx8fHwxNzcwOTk2MDAxfDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1671190569884-d8e829254262?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwyfHxhZXN0aGV0aWMlMjBmbG93ZXJzJTIwbG92ZSUyMHJvbWFuY2V8ZW58MHx8fHwxNzcwOTk2MDAxfDA&ixlib=rb-4.1.0&q=85"
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/closing');
    }, 50000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center" style={{ background: '#1a0505' }}>
      <div className="vignette-overlay" />
      <div className="texture-overlay" />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="relative z-10 w-full h-screen overflow-hidden"
      >
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full">
          <div className="slideshow-container">
            {[...images, ...images].map((img, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-96 h-96 mx-4"
              >
                <img
                  src={img}
                  alt={`Romantic ${index + 1}`}
                  className="w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-[#E6C288]/30"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-[#2A0A0A]/80 backdrop-blur-lg border border-[#E6C288]/30 rounded-full px-8 py-4">
            <p className="text-[#E6C288] font-handwritten text-2xl" style={{ fontFamily: "'Great Vibes', cursive" }}>
              Kenangan indah kita bersama...
            </p>
          </div>
        </div>
      </motion.div>

      <iframe
        ref={audioRef}
        allow="autoplay"
        src="https://embed.music.apple.com/id/album/aku-ada-untukmu/1830230456?i=1830231042&amp;autoplay=1"
        height="0"
        width="0"
        style={{ opacity: 0, position: 'absolute', pointerEvents: 'none' }}
        onLoad={() => setIsAudioReady(true)}
      />
    </div>
  );
};

const ClosingPage = () => {
  useEffect(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min, max) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#E6C288', '#D4AF37', '#F5E6D3', '#FF69B4', '#FFB6C1']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#E6C288', '#D4AF37', '#F5E6D3', '#FF69B4', '#FFB6C1']
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#1a0505' }}>
      <HeartBackground />
      <div className="vignette-overlay" />
      <div className="texture-overlay" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, type: 'spring' }}
        className="relative z-10 text-center px-8 max-w-3xl"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mb-8"
        >
          <Heart className="w-28 h-28 mx-auto text-[#E6C288]" fill="#E6C288" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-5xl md:text-7xl font-bold mb-8 text-[#E6C288]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Terima Kasih, Sayang
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-2xl md:text-3xl text-[#F5E6D3] leading-relaxed mb-6"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Kamu adalah alasan aku tersenyum setiap hari. Setiap momen bersamamu adalah kenangan yang akan selalu aku jaga di hati.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-4xl md:text-5xl font-handwritten text-[#D4AF37] mt-8"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          I love you, always and forever ♥
        </motion.p>
      </motion.div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/valentine" element={<ValentinePage />} />
          <Route path="/slideshow" element={<SlideshowPage />} />
          <Route path="/closing" element={<ClosingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
