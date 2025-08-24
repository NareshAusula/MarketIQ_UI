import React from 'react';
import '../styles/Sidebar.css';
import {
    SearchIcon,
    PlusIcon,
    PencilSquareIcon,
    AppIcon,
    SubscriptionIcon,
    BusinessIcon,
    SettingsIcon
} from './icons';

const Sidebar = ({ isOpen }) => {
    return (
        <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
            {/* Top section with New Chat */}
            <div className="sidebar-top">
                {isOpen ? (
                    <div className="sidebar-header">
                         <button className="search-button">
                           <SearchIcon />
                        </button>
                    </div>
                ) : null}

                <div className={`new-chat-container ${isOpen ? 'new-chat-container-open' : 'new-chat-container-closed'}`}>
                    <button className={`new-chat-button ${isOpen ? 'new-chat-button-open' : 'new-chat-button-closed'}`}>
                        {isOpen ? <PlusIcon /> : <PencilSquareIcon />}
                        {isOpen && <span className="new-chat-text">New chat</span>}
                    </button>
                </div>
            </div>

            {/* Middle section for recent chats */}
            <div className="sidebar-middle">
                {isOpen ? (
                    <>
                        <h3 className="recent-title">Recent</h3>
                        <div className="sign-in-card">
                            <p className="sign-in-title">Sign in to start saving your chats</p>
                            <p className="sign-in-description">Once you're signed in, you can access your recent chats here.</p>
                            <button className="sign-in-button">
                                Sign in
                            </button>
                        </div>
                    </>
                ) : null}
            </div>

            {/* Bottom section for other links */}
            <div className="sidebar-bottom">
                <nav className="sidebar-nav">
                    <a href="#" className={`nav-link ${!isOpen && 'nav-link-closed'}`}>
                        <AppIcon />
                        {isOpen && <span>MarketIQ App</span>}
                    </a>
                    <a href="#" className={`nav-link ${!isOpen && 'nav-link-closed'}`}>
                        <SubscriptionIcon />
                        {isOpen && <span>Subscriptions</span>}
                    </a>
                    <a href="#" className={`nav-link ${!isOpen && 'nav-link-closed'}`}>
                        <BusinessIcon />
                        {isOpen && <span>For Business</span>}
                    </a>
                    <a href="#" className={`nav-link ${!isOpen && 'nav-link-closed'}`}>
                        <SettingsIcon />
                        {isOpen && <span>Settings & help</span>}
                    </a>
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;