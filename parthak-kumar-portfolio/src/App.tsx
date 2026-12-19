import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  FileText,
  Link2,
  Moon,
  Sun,
  ChevronUp,
  ArrowUpRight,
} from "lucide-react";

// Image Imports
import profileAvatar from "./assets/images/user_avatar_1780960461329.png";
import headerPortrait from "./assets/images/header-portrait.png";
import animePortrait from "./assets/images/anime.jpeg";
import spideyPortrait from "./assets/images/third-crop.jpeg";
import Waguri from "./components/Waguri";
import AsciiHands from "./components/AsciiHands";

const PixelGlobe = lazy(() => import("./components/PixelGlobe"));

export default function App() {
  // Dark/Light mode state (default to dark)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  
  // Custom states
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [navCompact, setNavCompact] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  
  const headerFaces = [headerPortrait, animePortrait, spideyPortrait];
  const [headerFace, setHeaderFace] = useState(0);

  const cycleHeaderFace = () => {
    setHeaderFace((i) => (i + 1) % headerFaces.length);
  };
  const [clickCount, setClickCount] = useState(0);
  const [showMusicPopup, setShowMusicPopup] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleAvatarClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 5) {
      setShowMusicPopup(true);
      setClickCount(0);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Scroll-top button + compact capsule nav after you leave the top
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setShowScrollTop(y > 400);
      setNavCompact(y > 48);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update theme on classList
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      root.style.backgroundColor = "#000000";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#f9fafb";
    }
  }, [isDarkMode]);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("parthak516@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // PARTHAK click counter for easter egg redirect
  const [parthakClicks, setParthakClicks] = useState(0);

  const handleParthakClick = () => {
    const next = parthakClicks + 1;
    setParthakClicks(next);
    if (next >= 3) {
      setParthakClicks(0);
      window.open("https://portfolio-parthak.vercel.app/", "_blank");
    }
  };

  // Smooth Scroll offset helper
  const handleScrollTo = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100; // offset to respect the sticky navigation bar
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div id="home" className={`relative min-h-screen font-sans transition-colors duration-500 selection:bg-neutral-800 selection:text-white ${isDarkMode ? "bg-black text-white" : "bg-gray-50 text-black"}`}>
      <Waguri />
      {/* HEADER: full bar at top, himxnshu capsule after scroll */}
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,backdrop-filter] duration-500 ease-out ${
          navCompact
            ? "bg-transparent"
            : isDarkMode
              ? "bg-black/80 backdrop-blur-md"
              : "bg-white/80 backdrop-blur-md"
        }`}
      >
        <div
          id="nav-container"
          className={`mx-auto flex items-center justify-between will-change-[height,margin,border-radius,background-color] transition-[height,margin,padding,border-radius,background-color,box-shadow,max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            navCompact
              ? `max-w-4xl w-[calc(100%-2rem)] sm:w-full mt-3 mb-2 h-12 rounded-full px-5 backdrop-blur-xl ${
                  isDarkMode ? "bg-black/45" : "bg-white/50"
                }`
              : "max-w-4xl px-4 sm:px-6 h-20 rounded-none bg-transparent"
          }`}
        >
          <div className="relative flex items-center">
            <button 
              onClick={() => { handleScrollTo("home"); handleParthakClick(); }}
              className={`font-serif cursor-pointer transition-all duration-500 ease-out ${
                navCompact
                  ? "text-base sm:text-lg font-normal tracking-tight hover:opacity-80"
                  : "text-base sm:text-xl font-normal tracking-normal uppercase hover:opacity-80 translate-y-[5px]"
              }`}
            >
              PARTHAK
            </button>
          </div>

          <nav className={`flex items-center font-serif text-xs sm:text-sm tracking-normal lowercase ${navCompact ? "gap-2 sm:gap-4 md:gap-5" : "gap-3 sm:gap-5 md:gap-6 translate-y-[5px]"}`}>
            {(["home", "skills", "projects", "contact"] as const).map((id) => (
              <button
                key={id}
                onClick={() => handleScrollTo(id)}
                className={`cursor-pointer transition-opacity duration-200 ${
                  navCompact
                    ? "opacity-60 hover:opacity-100"
                    : "hover:opacity-70"
                }`}
              >
                {id === "contact" ? "connect" : id === "home" ? "Home" : id}
              </button>
            ))}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`rounded-full cursor-pointer hover:scale-105 active:scale-95 transition-all duration-500 ease-out flex items-center justify-center ${
                navCompact
                  ? `size-9 ${isDarkMode ? "bg-white/5 text-neutral-200" : "bg-black/5 text-neutral-800"}`
                  : `p-1.5 sm:p-2 ${isDarkMode ? "bg-neutral-900 text-yellow-400" : "bg-gray-100 text-neutral-800"}`
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </nav>
        </div>
      </header>
      <div className="h-20" aria-hidden />

      {/* MAIN CONTAINER */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        
        {/* BANNER SECTION */}
        <section id="hero-banner" className="relative w-full rounded-2xl overflow-visible aspect-[21/9] md:aspect-[16/6] bg-black shadow-2xl">
          <AsciiHands />
          <div className="absolute -bottom-16 left-2 md:left-4">
            <button
              type="button"
              onClick={cycleHeaderFace}
              className={`w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden p-1 shadow-xl transition-colors duration-300 cursor-pointer ${isDarkMode ? "bg-black" : "bg-gray-50"}`}
              title="click to swap the photo"
            >
              <img
                src={headerFaces[headerFace]}
                alt="Parthak Kumar"
                className="w-full h-full object-cover rounded-full"
              />
            </button>
          </div>
        </section>

        {/* PROFILE INTRO SECTION */}
        <section className="mt-20 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <motion.h1 
              className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight font-normal leading-none text-white dark:text-white"
              style={{ color: isDarkMode ? "#ffffff" : "#111827" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              PARTHAK KUMAR
            </motion.h1>
            
            {/* Social Icons in line with name */}
            <motion.div 
              className={`flex items-center gap-4 transition-all duration-300 ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <a href="https://github.com/parthakk07" target="_blank" rel="me noopener noreferrer" className="hover:text-emerald-500 transition-colors" title="GitHub">
                <Github size={20} />
              </a>
              <a href="https://x.com/Parthak32315" target="_blank" rel="me noopener noreferrer" className="hover:text-emerald-500 transition-colors" title="X (Twitter)">
                <Twitter size={18} />
              </a>
              <button onClick={copyEmailToClipboard} className="hover:text-emerald-500 transition-colors cursor-pointer relative" title="Copy Email (parthak516@gmail.com)">
                <Link2 size={20} />
                {isCopied && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] py-1 px-2 rounded font-sans tracking-normal whitespace-nowrap">
                    email copied!
                  </span>
                )}
              </button>
              <a href="https://www.linkedin.com/in/parthak-kumar/" target="_blank" rel="me noopener noreferrer" className="hover:text-emerald-500 transition-colors" title="LinkedIn">
                <Linkedin size={20} />
              </a>
            </motion.div>
          </div>

          <motion.p 
            className={`intro max-w-[70ch] leading-relaxed text-base sm:text-[17px] ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            I'm a BTech student studying Computer Science and Engineering (AI) at Maharaja Agrasen Institute of Technology. I work with Python, machine learning, and full-stack tools to build apps and automate boring tasks.
          </motion.p>
        </section>

        {/* STACK SECTION — jagritgumber-style marquees */}
        <section id="skills" className="portfolio-section">
          <h2 className="font-serif text-[28px] sm:text-[34px] tracking-tight font-normal">
            Technologies I've worked with
          </h2>

          <div
            className="skill-marquee-group flex flex-col gap-2.5 overflow-hidden mt-5 max-w-full"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
            }}
          >
            <SkillMarquee
              reverse={false}
              isDarkMode={isDarkMode}
              items={[
                { name: "Python", icon: "python" },
                { name: "C", icon: "c" },
                { name: "C++", icon: "cpp" },
                { name: "HTML", icon: "html" },
                { name: "CSS", icon: "css" },
              ]}
            />
            <SkillMarquee
              reverse={true}
              isDarkMode={isDarkMode}
              items={[
                { name: "pandas", icon: "pandas" },
                { name: "NumPy", icon: "numpy" },
                { name: "matplotlib", icon: "viz" },
                { name: "seaborn", icon: "seaborn" },
                { name: "scikit-learn", icon: "sklearn" },
                { name: "EDA", icon: "eda" },
              ]}
            />
            <SkillMarquee
              reverse={false}
              isDarkMode={isDarkMode}
              items={[
                { name: "Git", icon: "git" },
                { name: "GitHub", icon: "github" },
                { name: "MySQL", icon: "mysql" },
                { name: "Linux", icon: "linux" },
                { name: "data viz", icon: "viz" },
              ]}
            />
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="portfolio-section">
          <div className="flex items-center justify-between gap-3 mb-2">
            <h2 className="font-serif text-[28px] sm:text-[34px] tracking-tight font-normal">
              Selected projects
            </h2>
            <a
              href="https://github.com/parthakk07"
              target="_blank"
              rel="noopener noreferrer"
              className="detail shrink-0 hover:underline"
            >
              GitHub ↗
            </a>
          </div>

          <div className={`flex flex-col divide-y ${isDarkMode ? "divide-neutral-800/80" : "divide-neutral-300"}`}>
            {[
              {
                title: "Delhi Next-Day AQI",
                description: "Predicts Delhi's PM2.5 category for tomorrow using air quality and weather data.",
                href: "https://github.com/parthakk07/delhi-aqi-classifier",
              },
              {
                title: "Employee Churn Prediction",
                description: "Uses HR data to predict which employees are likely to leave.",
                href: "https://github.com/parthakk07/employee-churn-prediction",
              },
              {
                title: "YouTube Summarizer",
                description: "Turns a YouTube link into a transcript and a Gemini summary.",
                href: "https://github.com/parthakk07/YouTube-Video-Summarizer",
              },
            ].map((project) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-serif text-[22px] sm:text-2xl tracking-tight group-hover:text-blue-500 transition-colors">{project.title}</h3>
                  <p className="detail">
                    {project.description}
                  </p>
                </div>
                <ArrowUpRight aria-hidden size={18} className="shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="portfolio-section">
          <h2 className="font-serif text-[28px] sm:text-[34px] tracking-tight font-normal">Education</h2>

          <div className="flex flex-col gap-5 mt-6">
            
            <motion.div 
              className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 group"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex-1">
                <h3 className={`font-serif text-[22px] sm:text-2xl font-normal transition-colors ${isDarkMode ? "text-white group-hover:text-blue-400" : "text-black group-hover:text-blue-600"}`}>
                  Maharaja Agrasen Institute Of Technology (MAIT)
                </h3>
                <p className="detail mt-1">
                  Bachelor of Technology in Computer Science and Engineering - AI
                </p>
              </div>
              <div className="sm:text-right flex-shrink-0">
                <span className={`font-mono text-xs px-3 py-1 rounded-full border ${isDarkMode ? "bg-neutral-950 border-neutral-800 text-neutral-400" : "bg-neutral-50 border-neutral-200 text-neutral-600"}`}>
                  2025 — 2029
                </span>
              </div>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 group"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex-1">
                <h3 className={`font-serif text-[22px] sm:text-2xl font-normal transition-colors ${isDarkMode ? "text-white group-hover:text-blue-400" : "text-black group-hover:text-blue-600"}`}>
                  Kendriya Vidyalaya
                </h3>
                <p className="detail mt-1">
                  Higher Secondary Education
                </p>
              </div>
              <div className="sm:text-right flex-shrink-0">
                <span className={`font-mono text-xs px-3 py-1 rounded-full border ${isDarkMode ? "bg-neutral-950 border-neutral-800 text-neutral-400" : "bg-neutral-50 border-neutral-200 text-neutral-600"}`}>
                  2024 — 2025
                </span>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="portfolio-section">
          <h2 className="font-serif text-[28px] sm:text-[34px] tracking-tight font-normal text-left">About me</h2>
          <p className={`mt-3 intro max-w-[70ch] leading-relaxed text-base sm:text-[17px] ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}>
            I like experimenting with APIs and building tools that make everyday tasks simpler. Right now I'm exploring large language models and cloud technologies, and sharing what I learn along the way.
          </p>
        </section>

        {/* CONTACT / FOOTER SECTION */}
        <section id="contact" className="portfolio-section pb-6">
          <div className="flex items-center justify-between gap-6">
            <div className="flex flex-col gap-2 min-w-0">
              <h3 className="font-serif text-[28px] sm:text-[34px] tracking-tight">Let's connect</h3>
              <p className="detail">Find me on these platforms</p>
            </div>
            <div className="relative size-24 sm:size-32 shrink-0">
              <Suspense
                fallback={
                  <img
                    src={profileAvatar}
                    alt="Parthak Kumar Portrait"
                    className="w-full h-full object-cover rounded-full"
                  />
                }
              >
                <PixelGlobe onTap={handleAvatarClick} className="w-full h-full" />
              </Suspense>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-2 font-serif text-lg tracking-normal lowercase">
            <a 
              href="https://github.com/parthakk07" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`flex items-center gap-2 hover:opacity-70 transition-opacity ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              <Github size={14} /> github
            </a>
            
            <a 
              href="https://x.com/Parthak32315" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`flex items-center gap-2 hover:opacity-70 transition-opacity ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              <Twitter size={14} /> twitter
            </a>

            <a 
              href="https://www.linkedin.com/in/parthak-kumar/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`flex items-center gap-2 hover:opacity-70 transition-opacity ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              <Linkedin size={14} /> linkedin
            </a>

            <button 
              onClick={copyEmailToClipboard}
              className={`flex items-center gap-2 hover:opacity-70 transition-opacity cursor-pointer ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
              title="Copy Email (parthak516@gmail.com)"
            >
              <Mail size={14} /> mail
            </button>

            <span
              className={`flex items-center gap-2 ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              <FileText size={14} /> resume
            </span>
          </div>

          <div className="detail mt-10 pt-4">
            <p>© 2026 Parthak.</p>
          </div>
        </section>

      </main>

      {/* BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`max-lg:hidden fixed bottom-8 right-6 p-3 rounded-full shadow-lg cursor-pointer ${isDarkMode ? "bg-neutral-900 text-white border border-neutral-800 hover:bg-neutral-800" : "bg-white text-black border border-gray-200 hover:bg-gray-100"}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ y: -3 }}
            title="Back to top"
          >
            <ChevronUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    {/* MUSIC POPUP */}
    {showMusicPopup && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        onClick={() => setShowMusicPopup(false)}
      >
        <div
          className={`relative w-80 p-6 rounded-2xl shadow-2xl border transition-colors ${isDarkMode ? "bg-black border-neutral-800 text-white" : "bg-white border-gray-200 text-black"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => { audioRef.current?.pause(); setIsPlaying(false); setShowMusicPopup(false); }}
            className={`absolute top-3 right-3 text-sm cursor-pointer ${isDarkMode ? "text-neutral-500 hover:text-white" : "text-gray-400 hover:text-black"}`}
          >
            ✕
          </button>

          <h3 className="font-serif text-lg mb-4 tracking-wide">🎵 hidden track</h3>

          <audio ref={audioRef} src="/hidden-track.mp3" loop />

          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={togglePlay}
              className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${isDarkMode ? "bg-neutral-800 text-white hover:bg-neutral-700" : "bg-gray-100 text-black hover:bg-gray-200"}`}
            >
              {isPlaying ? "⏸ Pause" : "▶ Play"}
            </button>
            <span className="text-xs opacity-60">{isPlaying ? "playing..." : "paused"}</span>
          </div>

          <div className="border-t border-dashed mt-4 pt-4 space-y-3">
            <a
              href="https://music.youtube.com/playlist?list=PL2dARRFsLCBMdr9281IJbx7sH8kE8jMAP&si=4YnzQHX5QtbjGC56"
              target="_blank"
              rel="noopener noreferrer"
              className={`block text-sm hover:opacity-70 transition-opacity ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              🎧 english playlist
            </a>
            <a
              href="https://music.youtube.com/playlist?list=PLxlEmaYUUetvx7sW4CnTBQ7gg_CC4mJD_&si=ZDMUJa-mZpsnaFCV"
              target="_blank"
              rel="noopener noreferrer"
              className={`block text-sm hover:opacity-70 transition-opacity ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              🎧 hindi playlist 1
            </a>
            <a
              href="https://music.youtube.com/playlist?list=PLxlEmaYUUetunpiyrp4QXpqVIs4kWCbuu&si=uElVb5cikFSRC5LV"
              target="_blank"
              rel="noopener noreferrer"
              className={`block text-sm hover:opacity-70 transition-opacity ${isDarkMode ? "text-neutral-300" : "text-gray-700"}`}
            >
              🎧 hindi playlist 2
            </a>
          </div>
        </div>
      </div>
    )}

    </div>
  );
}

function SkillMarquee({
  items,
  reverse,
  isDarkMode,
}: {
  items: { name: string; icon: string }[];
  reverse: boolean;
  isDarkMode: boolean;
}): React.ReactElement {
  const half: { name: string; icon: string }[] = [];
  while (half.length < 16) half.push(...items);
  const loop = half.concat(half);
  return (
    <div className={`flex w-max ${reverse ? "skill-marquee-rev" : "skill-marquee"}`}>
      {loop.map((skill, i) => (
        <span
          key={`${skill.name}-${i}`}
          aria-hidden={i >= items.length}
          className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 mr-2.5 rounded-lg text-sm whitespace-nowrap border ${
            isDarkMode
              ? "border-white/10 text-neutral-200 bg-white/[.035]"
              : "border-neutral-200 text-neutral-800 bg-white"
          }`}
        >
          <SkillIcon name={skill.icon} />
          {skill.name}
        </span>
      ))}
    </div>
  );
}

function SkillIcon({ name }: { name: string }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
  } as const;

  switch (name) {
    case "python":
      return (
        <svg {...common}>
          <path d="M12 2c-3.3 0-3 1.4-3 3.2V7h6.1c.6 0 1 .4 1 1v5.2c0 .8-.7 1.5-1.5 1.5H8.6C6.3 14.7 5 16 5 18.4V20c0 2.4 2 2.2 4.4 2.2h1.1V20c0-1.6 1.4-3 3-3h5.2c1.7 0 3.3-1.4 3.3-3.1V8.6C22 5.6 20.4 2 12 2zm-1.3 2.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
          <path d="M12 22c3.3 0 3-1.4 3-3.2V17H8.9c-.6 0-1-.4-1-1V10.8c0-.8.7-1.5 1.5-1.5h5.9C17.7 9.3 19 8 19 5.6V4c0-2.4-2-2.2-4.4-2.2H13.5V4c0 1.6-1.4 3-3 3H5.3C3.6 7 2 8.4 2 10.1v5.3C2 18.4 3.6 22 12 22zm1.3-2.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" opacity=".85" />
        </svg>
      );
    case "c":
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2zm1.7 13.8c-.5.8-1.4 1.3-2.5 1.3-1.8 0-3.1-1.5-3.1-3.6s1.3-3.6 3.1-3.6c1.1 0 2 .5 2.5 1.3l1.7-1.1C14.6 8.8 13.2 8 11.3 8 8.2 8 6 10.3 6 13.5S8.2 19 11.3 19c1.9 0 3.3-.8 4.1-2.1l-1.7-1.1z" />
        </svg>
      );
    case "html":
      return (
        <svg {...common}>
          <path d="M3.5 2h17l-1.5 17.2L12 22l-7-2.8L3.5 2zm4 5.2-.2 2.4h7.6l-.3 2.8H7.5l-.2 2.3 4.7 1.4 4.6-1.4.3-3.5H9.2l.1-1.2h7.8l.4-4.3H7.5z" />
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M3.5 2h17l-1.5 17.2L12 22l-7-2.8L3.5 2zm4.1 5.2h8.7l-.3 2.6H9.6l.2 1.8h5.8l-.5 4.8L12 17.2l-3.2-1-.2-2.3h2.1l.1 1.1 1.2.4 1.3-.4.2-2H8.6L7.6 7.2z" />
        </svg>
      );
    case "git":
      return (
        <svg {...common}>
          <path d="M21.6 11.1 12.9 2.4a1.4 1.4 0 0 0-2 0L9.2 4.1l2.5 2.5a1.7 1.7 0 0 1 2.1 2.1l2.4 2.4a1.7 1.7 0 1 1-1 1L13.1 10v6.1a1.7 1.7 0 1 1-1.4.1V9.8a1.7 1.7 0 0 1-.9-2.2L8.3 5.2 2.4 11a1.4 1.4 0 0 0 0 2l8.7 8.7a1.4 1.4 0 0 0 2 0l8.5-8.5a1.4 1.4 0 0 0 0-2z" />
        </svg>
      );
    case "github":
      return (
        <svg {...common}>
          <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.4-3.4-1.4-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7 1 .7 2v3c0 .3.2.6.7.5A10.2 10.2 0 0 0 22 12.2C22 6.6 17.5 2 12 2z" />
        </svg>
      );
    case "mysql":
      return (
        <svg {...common}>
          <path d="M16.8 4.2c-.7 0-1.3.1-1.7.3-.2-1.3-1.4-2-1.4-2l-.4.5C12 4 11.4 5.2 11.3 6.2 10 7.1 8.2 8.6 7.5 10c-2.3 4.4.4 7.4 1.6 8.3-.3.8-.6 1.5-.6 1.5l.9.4s.4-.8.8-1.6c.6.2 1.4.4 2.4.4 3.7 0 6.3-2.3 6.3-6.2 0-2.6-1.3-4.6-3.1-6.2.2-.6.4-1.3.4-1.8 0-.3 0-.5-.1-.6zm-3.3 2.1c.2.6.3 1.2.3 1.6 0 .3 0 .5-.1.6-.4-.3-.8-.5-1.2-.8.2-.6.6-1.1 1-1.4z" />
        </svg>
      );
    case "linux":
      return (
        <svg {...common}>
          <path d="M12.1 2.2c-.8 0-2.3 2.1-2.5 5.1-.1.8-.3 1.6-.6 2.2-.6-1-1-2.3-1-3.3 0-1.3.3-2.2.3-2.2S6.5 5.6 6.5 8.9c0 1.7.6 3.2 1.4 4.5-.6.9-1 2-1 3.2 0 3.2 2.3 5.2 5.2 5.2s5.2-2 5.2-5.2c0-1.2-.4-2.3-1-3.2.8-1.3 1.4-2.8 1.4-4.5 0-3.3-1.8-4.9-1.8-4.9s.3.9.3 2.2c0 1-.4 2.3-1 3.3-.3-.6-.5-1.4-.6-2.2-.2-3-1.7-5.1-2.5-5.1z" />
        </svg>
      );
    case "cpp":
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2zm.2 13.7c-.5.8-1.3 1.2-2.4 1.2-1.8 0-3-1.5-3-3.6s1.2-3.6 3-3.6c1 0 1.8.4 2.3 1.2l1.6-1.1C13 8.7 11.7 8 10 8 7 8 5 10.3 5 13.3S7 18.6 10 18.6c1.8 0 3.1-.8 3.8-2.1l-1.6-1z" />
          <path d="M16.2 11.2h1.2v1.2H19v1.2h-1.6v1.2h-1.2v-1.2h-1.6v-1.2h1.6zm3.6 0H21v1.2h1.6v1.2H21v1.2h-1.2v-1.2h-1.6v-1.2h1.6z" />
        </svg>
      );
    case "pandas":
      return (
        <svg {...common}>
          <path d="M8 3h2v18H8V3zm6 4h2v14h-2V7z" />
        </svg>
      );
    case "numpy":
      return (
        <svg {...common}>
          <path d="M4 4h4l8 12h4v4h-4L8 8H4V4zm12 0h4v8h-4V4zM4 12h4v8H4v-8z" />
        </svg>
      );
    case "seaborn":
      return (
        <svg {...common}>
          <path d="M4 18c2-6 4-8 6-8s3 3 5 3 3-5 5-7v12H4z" />
        </svg>
      );
    case "sklearn":
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="2.2" />
          <circle cx="16" cy="8" r="2.2" />
          <circle cx="8" cy="16" r="2.2" />
          <circle cx="16" cy="16" r="2.2" />
        </svg>
      );
    case "eda":
      return (
        <svg {...common}>
          <path d="M4 18V8l4 3 4-6 4 6 4-3v10H4zm0 2h16v2H4v-2z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 18V8l4 3 4-6 4 6 4-3v10H4zm0 2h16v2H4v-2z" />
        </svg>
      );
  }
}
