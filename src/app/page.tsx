"use client";

import { useEffect, useState, useRef } from "react";

const videos = [
  "/videos/grok-video-1a5aebf4-085d-4a9e-aa70-d1a017fb05b7.mp4",
  "/videos/grok-video-6c427256-c87f-4bc5-871b-715aeab199b6.mp4",
  "/videos/grok-video-a235408e-5b52-48b5-9475-bd6064c6cbf1.mp4",
  "/videos/grok-video-cb3d18f0-fe2b-473c-84f2-368a2e3af6d1.mp4",
  "/videos/grok-video-f44baa31-6aa9-41d2-bfdd-3d9e580b988d.mp4",
  "/videos/grok-video-fc6844a1-2bb7-44f9-94d2-017872880898.mp4",
];

const emojis = ["🎂", "🎁", "🎈", "🎉", "💖", "✨", "🌸", "💐", "🦋", "🌺", "💝", "🎀", "🌷", "💕", "🥳", "🍰", "🧁", "🎊"];

interface Particle {
  id: number;
  emoji: string;
  left: number;
  animationDuration: number;
  delay: number;
  size: number;
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
}

export default function Home() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 4,
        delay: Math.random() * 5,
        size: 20 + Math.random() * 30,
      });
    }
    setParticles(newParticles);

    const sparkleInterval = setInterval(() => {
      const newSparkle: Sparkle = {
        id: Date.now(),
        left: Math.random() * 100,
        top: Math.random() * 100,
      };
      setSparkles((prev) => [...prev.slice(-20), newSparkle]);
    }, 200);

    return () => clearInterval(sparkleInterval);
  }, []);

  const playMusic = () => {
    setIsPlaying(true);
    setShowConfetti(true);
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const nextVideo = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Falling particles */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute animate-fall"
            style={{
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              animation: `fall ${p.animationDuration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>

      {/* Sparkles */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {sparkles.map((s) => (
          <div
            key={s.id}
            className="absolute text-4xl sparkle"
            style={{ left: `${s.left}%`, top: `${s.top}%` }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Confetti explosion */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-20">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-10px",
                backgroundColor: ["#ff69b4", "#ffd700", "#00ffff", "#ff1493", "#7fff00", "#ff4500"][
                  Math.floor(Math.random() * 6)
                ],
                animation: `confetti ${2 + Math.random() * 3}s ease-out forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Main content */}
      <main className="relative z-0 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        {/* Marquee banner */}
        <div className="w-full overflow-hidden bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 py-4 mb-8 border-y-8 border-dashed border-yellow-300">
          <div className="marquee whitespace-nowrap text-3xl md:text-4xl font-bold">
            🎂🎁🎈 С ДНЁМ РОЖДЕНИЯ, МАМОЧКА!!! 🎈🎁🎂 САМАЯ ЛУЧШАЯ МАМА НА СВЕТЕ!!! 💖💖💖 С ДНЁМ РОЖДЕНИЯ!!! 🎉🎉🎉
          </div>
        </div>

        {/* Giant title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-8xl font-bold rainbow-text mb-4 bounce" style={{ textShadow: "4px 4px 0 #ffd700, 8px 8px 0 #ff69b4" }}>
            🎂 С ДНЁМ РОЖДЕНИЯ 🎂
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold glitter pulse">
            💖 МАМОЧКА 💖
          </h2>
        </div>

        {/* Spinning hearts */}
        <div className="flex justify-center gap-4 mb-8">
          {["💖", "💝", "💕", "💗", "💓"].map((heart, i) => (
            <span
              key={i}
              className="text-5xl md:text-7xl"
              style={{
                animation: `spin ${2 + i * 0.5}s linear infinite`,
                display: "inline-block",
              }}
            >
              {heart}
            </span>
          ))}
        </div>

        {/* Video carousel */}
        <div className="w-full max-w-4xl mx-auto mb-8">
          <div className="relative bg-gradient-to-r from-pink-400 via-purple-500 to-pink-400 p-4 md:p-8 rounded-3xl border-8 border-yellow-400 shadow-2xl">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-yellow-400 px-8 py-2 rounded-full border-4 border-pink-500">
              <span className="text-2xl font-bold text-pink-600 blink">📹 ВИДЕО ДЛЯ МАМЫ 📹</span>
            </div>
            
            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border-4 border-white mt-4">
              <video
                key={currentVideo}
                src={videos[currentVideo]}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>

            {/* Video navigation */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={prevVideo}
                className="bg-yellow-400 hover:bg-yellow-300 text-pink-600 font-bold text-2xl px-6 py-3 rounded-full border-4 border-pink-500 transform hover:scale-110 transition-transform shake"
              >
                ⬅️ НАЗАД
              </button>
              <span className="text-white text-2xl font-bold bg-pink-600 px-4 py-2 rounded-full">
                {currentVideo + 1} / {videos.length}
              </span>
              <button
                onClick={nextVideo}
                className="bg-yellow-400 hover:bg-yellow-300 text-pink-600 font-bold text-2xl px-6 py-3 rounded-full border-4 border-pink-500 transform hover:scale-110 transition-transform shake"
              >
                ВПЕРЁД ➡️
              </button>
            </div>
          </div>
        </div>

        {/* Cringe message */}
        <div className="max-w-3xl mx-auto text-center mb-8 bg-white/90 p-8 rounded-3xl border-8 border-dashed border-pink-400 shadow-2xl transform hover:rotate-1 transition-transform">
          <p className="text-2xl md:text-3xl text-pink-600 font-bold leading-relaxed">
            🌸 Дорогая мамочка! 🌸
          </p>
          <p className="text-xl md:text-2xl text-purple-600 mt-4 leading-relaxed">
            Ты самая лучшая, самая красивая, самая добрая и самая замечательная мама на всём белом свете!!! 
          </p>
          <p className="text-xl md:text-2xl text-pink-500 mt-4 leading-relaxed">
            💐 Желаю тебе океан счастья, море любви, горы здоровья и вагон хорошего настроения!!! 💐
          </p>
          <p className="text-xl md:text-2xl text-purple-500 mt-4 leading-relaxed">
            🎁 Пусть каждый день приносит радость, улыбки и исполнение всех-всех желаний!!! 🎁
          </p>
          <p className="text-3xl md:text-4xl text-pink-600 font-bold mt-6 rainbow-text">
            ЛЮБЛЮ ТЕБЯ БЕЗУМНО!!! 💖💖💖
          </p>
        </div>

        {/* Floating decorations */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {["🎂", "🎁", "🎈", "🌸", "🦋", "🌺", "🎀", "🌷", "🧁", "🍰"].map((emoji, i) => (
            <span
              key={i}
              className="text-5xl md:text-6xl float"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* Big button */}
        {!isPlaying && (
          <button
            onClick={playMusic}
            className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-white text-3xl md:text-4xl font-bold px-12 py-6 rounded-full border-8 border-white shadow-2xl transform hover:scale-110 transition-transform pulse"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            🎉 НАЖМИ ДЛЯ СЮРПРИЗА!!! 🎉
          </button>
        )}

        {/* Background music */}
        <audio ref={audioRef} src="/music.mp3" loop />

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-2xl md:text-3xl text-white font-bold" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
            С любовью от твоего ребёнка 💝
          </p>
          <div className="flex justify-center gap-2 mt-4">
            {["💖", "💝", "💕", "💗", "💓", "💖", "💝", "💕", "💗", "💓"].map((heart, i) => (
              <span key={i} className="text-3xl pulse" style={{ animationDelay: `${i * 0.1}s` }}>
                {heart}
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0.5;
          }
        }
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
