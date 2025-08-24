import React from 'react';
import '../styles/MainContent.css';
import { ChevronDownIcon, PlusIcon, MicrophoneIcon } from './icons';

const MainContent = () => {
    return (
        <main className="main-content">
            {/* Header Section */}
            <header className="main-header">
                <div className="header-left">
                    <span className="gemini-title">MarketIQ</span>
                </div>
                <div className="header-right">
                    <a href="#" className="about-link">About MarketIQ</a>
                    <button className="header-signin-button">
                        Sign in
                    </button>
                </div>
            </header>

            {/* Welcome Message Section */}
            <div className="welcome-section">
                <h1 className="welcome-title">
                    Meet MarketIQ,
                </h1>
                <h2 className="welcome-subtitle">
                    your personal AI assistant
                </h2>
            </div>

            {/* Input Bar Section */}
            <div className="input-section">
                <div className="input-container">
                    <button className="input-button-left">
                        <PlusIcon />
                    </button>
                    <input
                        type="text"
                        placeholder="Ask me anything..."
                        className="main-input"
                    />
                    <button className="input-button-right">
                        <MicrophoneIcon />
                    </button>
                </div>
            </div>
        </main>
    );
};

export default MainContent;