"use client"

// pages/for-ahlam.tsx
import { useState, useEffect, useRef, ReactElement } from 'react';
import Head from 'next/head';

interface Poem {
  arabic: string;
  poet: string;
  translation: string;
  theme: string;
}

interface QuranVerse {
  arabic: string;
  translation: string;
  surah: string;
}

interface Memory {
  date: string;
  description: string;
  emoji: string;
  color: string;
}

interface PoemWord {
  type: string;
  word: string;
}

export default function ForAhlam() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isForgiven, setIsForgiven] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentPoem, setCurrentPoem] = useState<number>(0);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [moonPhase, setMoonPhase] = useState<number>(0);
  const [poemWords, setPoemWords] = useState<PoemWord[]>([]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Classic Arabic love poems
  const arabicPoems: Poem[] = [
    {
      arabic: "إذا الشعب يوماً أراد الحياة فلا بد أن يستجيب القدر",
      poet: "أبو القاسم الشابي",
      translation: "If the people will to live, destiny must respond",
      theme: "hope"
    },
    {
      arabic: "أحبك أكثر من أي شيء.. وأكثر من كل شيء",
      poet: "نزار قباني",
      translation: "I love you more than anything.. and more than everything",
      theme: "love"
    },
    {
      arabic: "عيناك غابتا نخيل ساعة السحر.. أو شرفتان راح ينأى عنهما القمر",
      poet: "بدر شاكر السياب",
      translation: "Your eyes are two palm trees at the dawn, or two balconies from which the moon recedes",
      theme: "beauty"
    },
    {
      arabic: "سألتكِ يا حياتي هل في الحبِّ إثم؟.. فقلتِ: وما الحبُّ إلا أنتِ والإثمُ",
      poet: "أحمد شوقي",
      translation: "I asked you, my life, is there sin in love? You said: Love is nothing but you and sin",
      theme: "passion"
    }
  ];

  // Quranic verses about love
  const quranicVerses: QuranVerse[] = [
    {
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا",
      translation: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them",
      surah: "Ar-Rum 30:21"
    },
    {
      arabic: "وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation: "And He placed between you affection and mercy",
      surah: "Ar-Rum 30:21"
    }
  ];

  // Words for interactive poetry
  const poetryWords: Record<string, string[]> = {
    start: ["يا", "إن", "لو", "ما", "أيها"],
    adjective: ["قمر", "شمس", "روح", "قلب", "حلم", "نور"],
    verb: ["يسكن", "يضيء", "يعشق", "يسبح", "يغني", "يرقص"],
    end: ["في عينيك", "بقلبي", "لأجلك", "معك", "لحبيبتي"]
  };

  // Memories timeline
  const memories: Memory[] = [
    { date: "First Meet", description: "The day your smile captured my heart", emoji: "✨", color: "from-purple-500 to-pink-500" },
    { date: "First Project", description: "When we became coding partners", emoji: "💻", color: "from-blue-500 to-cyan-500" },
    { date: "Coffee Talks", description: "Our best conversations over coffee", emoji: "☕", color: "from-amber-500 to-orange-500" },
    { date: "Today", description: "Working to deserve your love", emoji: "🌹", color: "from-rose-500 to-red-500" }
  ];

  // Floating elements background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class FloatingElement {
      x: number;
      y: number;
      size: number;
      speed: number;
      type: string;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
      emoji: string;
      canvas: HTMLCanvasElement;

      constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 25 + 15;
        this.speed = Math.random() * 1.5 + 0.5;
        this.type = Math.random() > 0.3 ? 'arabic' : 'heart';
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.emoji = this.type === 'heart' ? '💖' : ['🌙', '✨', '💫', '🕌'][Math.floor(Math.random() * 4)];
      }

      update() {
        this.y -= this.speed;
        this.rotation += this.rotationSpeed;
        if (this.y < -50) {
          this.y = this.canvas.height + 50;
          this.x = Math.random() * this.canvas.width;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.font = `${this.size}px Arial`;
        ctx.fillText(this.emoji, 0, 0);
        ctx.restore();
      }
    }

    const elements: FloatingElement[] = [];

    for (let i = 0; i < 30; i++) {
      elements.push(new FloatingElement(canvas));
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      elements.forEach(element => {
        element.update();
        element.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Poem rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPoem((prev) => (prev + 1) % arabicPoems.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [arabicPoems.length]);

  // Moon phase animation
  useEffect(() => {
    const interval = setInterval(() => {
      setMoonPhase((prev) => (prev + 1) % 8);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const moonPhases = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];

  const addPoemWord = (type: string, word: string): void => {
    setPoemWords([...poemWords, { type, word }]);
  };

  const clearPoem = (): void => {
    setPoemWords([]);
  };

  const NavigationDots = (): ReactElement => {
    const sections = ['hero', 'poetry', 'letter', 'memories', 'quran', 'interactive', 'forgiveness'];
    
    return (
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 space-y-3">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => {
              setActiveSection(section);
              const element = document.getElementById(section);
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`block w-2 h-2 rounded-full transition-all duration-300 ${
              activeSection === section 
                ? 'bg-amber-400 scale-150' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    );
  };

  const MusicPlayer = (): ReactElement => (
    <div className="fixed bottom-6 left-6 z-50 bg-black/40 backdrop-blur-lg rounded-full p-3 border border-amber-500/40 shadow-lg">
      <button
        onClick={() => {
          setIsPlaying(!isPlaying);
          if (audioRef.current) {
            isPlaying ? audioRef.current.pause() : audioRef.current.play();
          }
        }}
        className="flex items-center space-x-2 text-amber-200 hover:text-amber-100 transition-colors"
      >
        <span className="text-xl">{isPlaying ? '⏸️' : '🎵'}</span>
        <span className="text-sm">{isPlaying ? 'إيقاف' : 'موسيقى'}</span>
      </button>
      <audio ref={audioRef} loop src="/romantic-oud.mp3" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-rose-900 to-amber-900 text-white overflow-x-hidden">
      <Head>
        <title>إلى حبيبتي أحلام - To My Beloved Ahlam</title>
        <link href="https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@400;700&display=swap" rel="stylesheet" />
      </Head>

      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-30" />
      
      <NavigationDots />
      <MusicPlayer />

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-8xl mb-8 animate-pulse">
            {moonPhases[moonPhase]}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-amber-200" style={{ fontFamily: 'Scheherazade New, serif' }}>
            لعزيزتي أحلام
          </h1>
          
          <p className="text-xl md:text-2xl opacity-90 mb-8 text-rose-200">
            إلى من تسكن قلبي وروحي
          </p>
          
          <p className="text-lg italic opacity-80 mb-12">
            To the one who inhabits my heart and soul
          </p>

          <div className="animate-bounce mt-8">
            <div className="text-sm opacity-70">إقرأي اعتذاري</div>
            <div className="text-xl mt-2">↓</div>
          </div>
        </div>
      </section>

      {/* Poetry Carousel */}
      <section id="poetry" className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-amber-300" style={{ fontFamily: 'Scheherazade New, serif' }}>
            بكلمات أعظم الشعراء
          </h2>
          
          <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 border border-amber-500/40 shadow-2xl">
            <div className="text-center mb-8">
              <div 
                className="text-3xl md:text-4xl leading-relaxed mb-8 text-amber-100 min-h-[200px] flex items-center justify-center px-4"
                style={{ fontFamily: 'Scheherazade New, serif', lineHeight: '2' }}
              >
                {arabicPoems[currentPoem]?.arabic}
              </div>
              
              <p className="text-amber-400 text-xl mb-6">— {arabicPoems[currentPoem]?.poet}</p>
              
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="px-6 py-3 bg-amber-500/30 hover:bg-amber-500/40 rounded-xl transition-all duration-300 border border-amber-400/30"
              >
                {showTranslation ? 'إخفاء الترجمة' : 'Show Translation'}
              </button>
            </div>

            {showTranslation && (
              <div className="mt-6 p-6 bg-amber-500/20 rounded-xl border border-amber-500/30 animate-fade-in">
                <p className="text-lg italic text-center text-amber-200">
                  &quot;{arabicPoems[currentPoem]?.translation}&quot;
                </p>
              </div>
            )}

            <div className="flex justify-center space-x-3 mt-8">
              {arabicPoems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPoem(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentPoem === index ? 'bg-amber-400 scale-125' : 'bg-amber-400/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Love Letter */}
      <section id="letter" className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-rose-300" style={{ fontFamily: 'Scheherazade New, serif' }}>
            رسالة حب
          </h2>
          
          <div className="bg-amber-50 text-amber-900 rounded-3xl p-8 transform rotate-1 shadow-2xl hover:rotate-0 transition-transform duration-500">
            <div className="border-2 border-amber-300 rounded-xl p-6 bg-gradient-to-br from-amber-100 to-amber-50">
              <p className="text-right text-xl mb-6 font-bold" style={{ fontFamily: 'Scheherazade New, serif' }}>
                عزيزتي أحلام،
              </p>
              
              <div className="space-y-4 text-amber-800 text-lg leading-relaxed">
                <p>كلما قرأت الشعر العربي، أرى صورتك في كل بيت.</p>
                <p>عيناك كالنجوم في ليلة مقمرة، وقلبك كالبحر في عطائه.</p>
                <p>أسفاً لأنني خيبت ظنك، وأعدك بأن أكون أفضل.</p>
                <p>أنت القصيدة التي لم أكتبها بعد، واللوحة التي لم أرسمها.</p>
                <p>حبي لك أكبر من أن يحويه بيت شعر، وأعظم من أن ترويه قصة.</p>
              </div>
              
              <p className="text-right mt-8 text-xl font-bold" style={{ fontFamily: 'Scheherazade New, serif' }}>
                إلى الأبد،<br />
                حبيبك
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Memories Timeline */}
      {/* <section id="memories" className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-purple-300" style={{ fontFamily: 'Scheherazade New, serif' }}>
            مسيرة حبنا
          </h2>
          
          <div className="space-y-8 relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-amber-500 transform -translate-x-1/2 z-0"></div>
            
            {memories.map((memory, index) => (
              <div key={index} className="flex items-center relative z-10">
                <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg bg-gradient-to-r ${memory.color}`}>
                  {memory.emoji}
                </div>
                <div className="ml-8 bg-black/30 backdrop-blur-lg rounded-2xl p-6 flex-1 border border-purple-500/30 transform hover:scale-105 transition-transform duration-300">
                  <h3 className="font-bold text-xl text-purple-300 mb-2">{memory.date}</h3>
                  <p className="text-purple-100 text-lg">{memory.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Quranic Verses */}
      <section id="quran" className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-green-300" style={{ fontFamily: 'Scheherazade New, serif' }}>
            من القرآن الكريم
          </h2>
          
          <div className="space-y-8">
            {quranicVerses.map((verse, index) => (
              <div key={index} className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 border border-green-500/30 transform hover:scale-105 transition-transform duration-300">
                <p 
                  className="text-3xl text-center mb-6 leading-relaxed text-green-100"
                  style={{ fontFamily: 'Scheherazade New, serif' }}
                >
                  {verse.arabic}
                </p>
                <p className="text-center text-green-300 text-xl italic mb-4">&quot;{verse.translation}&quot;</p>
                <p className="text-center text-green-400 opacity-90 text-lg">{verse.surah}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Poetry */}
      <section id="interactive" className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-cyan-300" style={{ fontFamily: 'Scheherazade New, serif' }}>
            اكتبي قصيدتك
          </h2>
          
          {/* Generated Poem Display */}
          <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-cyan-500/30 min-h-[200px] flex items-center justify-center">
            {poemWords.length > 0 ? (
              <p className="text-3xl text-center text-cyan-100" style={{ fontFamily: 'Scheherazade New, serif', lineHeight: '2' }}>
                {poemWords.map(item => item.word).join(' ')}
              </p>
            ) : (
              <p className="text-center text-cyan-300 opacity-60 text-xl">إختاري الكلمات لبناء القصيدة</p>
            )}
          </div>

          {/* Word Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(poetryWords).map(([type, wordList]) => (
              <div key={type} className="bg-black/20 rounded-2xl p-4 border border-cyan-500/20">
                <h4 className="text-cyan-300 mb-4 text-center text-lg font-bold capitalize">{type}</h4>
                <div className="space-y-2">
                  {wordList.map(word => (
                    <button
                      key={word}
                      onClick={() => addPoemWord(type, word)}
                      className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 rounded-xl p-3 transition-all duration-300 hover:scale-105 text-cyan-100"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Clear Button */}
          {poemWords.length > 0 && (
            <div className="text-center mt-8">
              <button
                onClick={clearPoem}
                className="px-6 py-3 bg-rose-500/30 hover:bg-rose-500/40 rounded-xl transition-all duration-300 border border-rose-400/30 text-rose-200"
              >
                مسح القصيدة
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Forgiveness Section */}
      <section id="forgiveness" className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-rose-300" style={{ fontFamily: 'Scheherazade New, serif' }}>
            أغفرين لي؟
          </h2>
          
          <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 border border-rose-500/30 mb-8">
            <p className="text-xl mb-6 text-rose-100">
              I ask for your forgiveness not because I deserve it, but because our love deserves it.
            </p>
            
            <p className="text-2xl mb-4" style={{ fontFamily: 'Scheherazade New, serif' }}>
              قلبي بين يديك
            </p>
            <p className="text-rose-300 opacity-80 mb-6 text-lg">
              My heart is in your hands
            </p>

            <div className="text-6xl mt-6">
              {moonPhases[moonPhase]}
            </div>
          </div>

          {!isForgiven ? (
            <button
              onClick={() => setIsForgiven(true)}
              className="px-12 py-6 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 rounded-2xl font-bold text-2xl transition-all duration-300 hover:scale-110 border border-amber-400/30 shadow-2xl"
            >
              نعم، أغفر لك 💝
            </button>
          ) : (
            <div className="animate-pulse space-y-4">
              <div className="text-6xl">🌙 💖 ✨</div>
              <p className="text-3xl text-green-300 mb-2" style={{ fontFamily: 'Scheherazade New, serif' }}>!شكراً حبيبتي</p>
              <p className="text-xl text-amber-200">Thank you, my love! You made me the happiest!</p>
            </div>
          )}

          <div className="mt-12 text-sm opacity-60">
            <p>إلى الأبد وأنت في قلبي</p>
            <p className="mt-1">Forever in my heart</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}