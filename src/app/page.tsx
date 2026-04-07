"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Bird, 
  House, 
  MagnifyingGlass, 
  Books, 
  PlusSquare, 
  Heart, 
  CaretLeft, 
  CaretRight,
  DownloadSimple,
  User,
  Play,
  PlayCircle,
  PauseCircle,
  Shuffle,
  SkipBack,
  SkipForward,
  Repeat,
  MicrophoneStage,
  Queue,
  Devices,
  SpeakerHigh,
  ArrowsOutSimple
} from '@phosphor-icons/react';
import Link from 'next/link';

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    
    setIsAiLoading(true);
    setAiResponse("");
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await res.json();
      if (data.result) {
        setAiResponse(data.result);
      } else {
        setAiResponse("Quack! Something went wrong.");
      }
    } catch(err) {
      setAiResponse("AI is sleeping right now. Zzz...");
    }
    setIsAiLoading(false);
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      {/* SIDEBAR */}
      <aside className="sidebar">
        <a href="#" className="sidebar-logo">
          <Bird weight="fill" size={32} />
          <span>Duckify</span>
        </a>
        
        <nav className="menu">
          <a href="#" className="menu-item active">
            <House weight="fill" /> Home
          </a>
          <a href="#" className="menu-item">
            <MagnifyingGlass /> Search
          </a>
          <a href="#" className="menu-item">
            <Books /> Your Library
          </a>
        </nav>

        <div className="menu actions menu" style={{ marginBottom: '16px' }}>
          <a href="#" className="menu-item">
            <PlusSquare weight="fill" /> Create Playlist
          </a>
          <a href="#" className="menu-item">
            <Heart weight="fill" /> Liked Songs
          </a>
        </div>

        <div className="divider"></div>

        <div className="playlist-scroll">
          <a href="#" className="playlist-item">Chill Vibes</a>
          <a href="#" className="playlist-item">Quack Mix</a>
          <a href="#" className="playlist-item">Coding Lofi</a>
          <a href="#" className="playlist-item">Top Hits 2026</a>
          <a href="#" className="playlist-item">Relaxing Pond Sounds</a>
          <a href="#" className="playlist-item">Upbeat Motivation</a>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="main-wrapper">
        <header className="topbar">
          <div className="nav-btns">
            <button className="nav-btn"><CaretLeft size={20} /></button>
            <button className="nav-btn"><CaretRight size={20} /></button>
          </div>
          <div className="user-actions">
            <button className="pill-btn premium">Explore Premium</button>
            <button className="pill-btn"><DownloadSimple size={16} style={{display: 'inline', marginRight:'4px'}} /> Install App</button>
            <Link href="/login" style={{ textDecoration: 'none' }}>
              <div className="profile-pic"><User size={16} color="white" /></div>
            </Link>
          </div>
        </header>

        <div className="content">
          <div className="ai-section" style={{ marginBottom: "32px", padding: "24px", background: "rgba(255,255,255,0.05)", borderRadius: "12px", backdropFilter: "blur(8px)" }}>
            <h3 style={{ marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}><Bird weight="fill" color="#1ed760" /> Ask Duckify AI</h3>
            <form onSubmit={handleAiSubmit} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
              <input 
                type="text" 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="What should I listen to today?"
                style={{ flex: 1, padding: "12px 16px", borderRadius: "24px", border: "none", background: "rgba(255,255,255,0.1)", color: "white", outline: "none" }}
              />
              <button 
                type="submit" 
                disabled={isAiLoading}
                style={{ padding: "0 24px", borderRadius: "24px", border: "none", background: "#1ed760", color: "black", fontWeight: "bold", cursor: isAiLoading ? "not-allowed" : "pointer", opacity: isAiLoading ? 0.7 : 1 }}
              >
                {isAiLoading ? "Thinking..." : "Ask"}
              </button>
            </form>
            {aiResponse && (
              <div style={{ padding: "16px", background: "rgba(0,0,0,0.3)", borderRadius: "8px", fontSize: "14px", lineHeight: "1.5", whiteSpace: "pre-wrap" }}>
                {aiResponse}
              </div>
            )}
          </div>

          <h2 className="greeting">Good evening</h2>
          <div className="quick-cards">
            {[
              { title: "Daily Mix 1", img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=100&h=100" },
              { title: "Nature Sounds", img: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&q=80&w=100&h=100" },
              { title: "Pop Hits", img: "https://images.unsplash.com/photo-1493225457124-a1a2a5ed3cd4?auto=format&fit=crop&q=80&w=100&h=100" },
              { title: "Coding Focus", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=100&h=100" }
            ].map((mix, idx) => (
              <div className="quick-card" key={idx}>
                <img src={mix.img} alt={mix.title} />
                <h3>{mix.title}</h3>
                <button className="play-btn-small">
                  <Play weight="fill" size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="section-header">
            <h2>Made For You</h2>
            <a href="#">Show all</a>
          </div>
          <div className="card-grid">
            {[
              { title: "Discover Weekly", desc: "New music tailored for you. Updated every Monday.", img: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300" },
              { title: "Release Radar", desc: "Catch up on the latest releases from artists you follow.", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=300&h=300" },
              { title: "Lofi Duck", desc: "Beats to relax to and study by the pond.", img: "https://images.unsplash.com/photo-1458560871784-56d23406c091?auto=format&fit=crop&q=80&w=300&h=300" },
              { title: "Daily Mix 2", desc: "A mix of recent favorites and related tracks.", img: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&q=80&w=300&h=300" }
            ].map((card, idx) => (
              <div className="card" key={idx}>
                <img src={card.img} alt={card.title} />
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <button className="play-btn-large">
                  <Play weight="fill" size={24} />
                </button>
              </div>
            ))}
          </div>
          <div style={{ height: "100px" }}></div>
        </div>
      </main>

      {/* PLAYER */}
      <footer className="player">
        <div className="song-info">
          <img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=80&h=80" alt="Album Art" />
          <div className="song-details">
            <h4>Quacking the Code</h4>
            <p>Duckify Originals</p>
          </div>
          <button className="like-btn">
            <Heart size={20} />
          </button>
        </div>
        
        <div className="player-controls">
          <div className="control-btns">
            <button><Shuffle size={20} /></button>
            <button><SkipBack weight="fill" size={20} /></button>
            <button className="play-pause-btn" onClick={togglePlay}>
              {isPlaying ? <PauseCircle weight="fill" size={32} /> : <PlayCircle weight="fill" size={32} />}
            </button>
            <button><SkipForward weight="fill" size={20} /></button>
            <button><Repeat size={20} /></button>
          </div>
          <div className="progress-container">
            <span className="time">0:00</span>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill"></div>
              <div className="progress-handle"></div>
            </div>
            <span className="time">3:42</span>
          </div>
        </div>
        
        <div className="extra-controls">
          <button><MicrophoneStage size={18} /></button>
          <button><Queue size={18} /></button>
          <button><Devices size={18} /></button>
          <div className="volume-bar">
            <SpeakerHigh size={18} color="#b3b3b3" />
            <div className="volume-wrap">
              <div className="volume-fill"></div>
              <div className="progress-handle" style={{ left: "70%" }}></div>
            </div>
          </div>
          <button><ArrowsOutSimple size={18} /></button>
        </div>
      </footer>

      {/* Hidden audio element */}
      <audio 
        ref={audioRef} 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        onEnded={() => setIsPlaying(false)}
      ></audio>
    </>
  );
}
