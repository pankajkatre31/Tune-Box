// src/HomePage.js

import React, { useState } from 'react';
import './Homepage.css';
import { FiSearch, FiPlayCircle, FiHeart, FiMoreHorizontal } from 'react-icons/fi';
import { IoMusicalNotes, IoRadio, IoTrendingUp, IoCloudyNight } from 'react-icons/io5';
import { FaPlay, FaPause, FaStepForward, FaStepBackward } from 'react-icons/fa';


// --- MOCK DATA (Replace with API calls) ---
const user = {
    name: 'Alex',
    avatar: 'https://i.pravatar.cc/150?u=alex'
};

const forYouMixes = [
    { id: 1, title: 'Quantum Bass Drops', cover: 'https://picsum.photos/seed/quantum/400' },
    { id:2, title: 'Neural Net Lullabies', cover: 'https://picsum.photos/seed/neural/400' },
    { id: 3, title: 'Cyberpunk City Drive', cover: 'https://picsum.photos/seed/cyberpunk/400' },
    { id: 4, title: 'Galactic Lo-Fi', cover: 'https://picsum.photos/seed/lofi/400' },
];

const newReleases = [
    { id: 1, title: 'Echoes of Mars', artist: 'Starlight Drive', cover: 'https://picsum.photos/seed/mars/400' },
    { id: 2, title: 'Chrome Dreams', artist: 'Android Prophet', cover: 'https://picsum.photos/seed/chrome/400' },
    { id: 3, title: 'Digital Soul', artist: 'Glitch Mob', cover: 'https://picsum.photos/seed/soul/400' },
];

const trendingNow = {
    title: 'Singularity',
    artist: 'AVA',
    cover: 'https://picsum.photos/seed/singularity/600'
};
// --- END MOCK DATA ---


const HomePage = () => {
    const [isPlaying, setIsPlaying] = useState(true);

    return (
        <div className="home-container">
            {/* Left Navigation Sidebar */}
            <nav className="sidebar">
                <div className="sidebar-logo">
                    <IoMusicalNotes />
                    <h1>AURA</h1>
                </div>
                <ul className="sidebar-menu">
                    <li className="active"><IoCloudyNight /> <span>Home</span></li>
                    <li><IoTrendingUp /> <span>Trends</span></li>
                    <li><IoRadio /> <span>Stations</span></li>
                    <li><FiHeart /> <span>Liked</span></li>
                </ul>
                <div className="sidebar-user">
                    <img src={user.avatar} alt="User Avatar" />
                    <span>{user.name}</span>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="main-content">
                <header className="main-header">
                    <h2>Welcome back, {user.name}</h2>
                    <div className="search-bar">
                        <FiSearch />
                        <input type="text" placeholder="Search for artists, songs, or podcasts..." />
                    </div>
                </header>

                <div className="content-grid">
                    {/* Main Showcase Card */}
                    <section className="showcase-card glass-card">
                        <img src={trendingNow.cover} alt={trendingNow.title} className="showcase-img" />
                        <div className="showcase-overlay">
                            <p>Trending Now</p>
                            <h3>{trendingNow.title}</h3>
                            <span>{trendingNow.artist}</span>
                            <button className="play-button"><FiPlayCircle /> Play Now</button>
                        </div>
                    </section>

                    {/* New Releases Section */}
                    <section className="new-releases-card glass-card">
                        <h4>New Releases</h4>
                        <ul>
                            {newReleases.map(item => (
                                <li key={item.id}>
                                    <img src={item.cover} alt={item.title} />
                                    <div className="release-info">
                                        <p>{item.title}</p>
                                        <span>{item.artist}</span>
                                    </div>
                                    <FiMoreHorizontal className="more-icon" />
                                </li>
                            ))}
                        </ul>
                    </section>
                    
                    {/* AI Curation Section */}
                    <section className="ai-curation-card glass-card">
                       <h4>What's your mood?</h4>
                       <p>Tell the AI how you feel for a personalized mix.</p>
                       <input type="text" placeholder="e.g., energetic, focused, melancholic..." className="mood-input" />
                    </section>

                    {/* For You Section */}
                    <section className="for-you-section">
                        <h3>Your Sonic Forecast</h3>
                        <div className="mixes-grid">
                            {forYouMixes.map(mix => (
                                <div key={mix.id} className="mix-card glass-card">
                                    <img src={mix.cover} alt={mix.title} />
                                    <div className="mix-overlay">
                                        <p>{mix.title}</p>
                                        <FiPlayCircle className="mix-play-icon" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Now Playing Footer */}
            <footer className="now-playing-bar">
                 <div className="track-info">
                    <img src="https://picsum.photos/seed/playing/100" alt="Now Playing" />
                    <div>
                        <p>Hologram Heartbeat</p>
                        <span>Synthwave Rider</span>
                    </div>
                    <FiHeart className="like-icon"/>
                 </div>
                 <div className="player-controls">
                    <FaStepBackward className="control-icon" />
                    <button className="main-control" onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                    <FaStepForward className="control-icon" />
                 </div>
                 <div className="audio-visualizer">
                    {/* These are just divs styled to look like a visualizer */}
                    <div className="viz-bar"></div>
                    <div className="viz-bar"></div>
                    <div className="viz-bar"></div>
                    <div className="viz-bar"></div>
                 </div>
            </footer>
        </div>
    );
};

export default HomePage;