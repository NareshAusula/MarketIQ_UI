// App.js
import React, { useState } from 'react';
import './App.css';
import { MenuIcon } from './components/icons';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App = () => {
    // State to control if the sidebar is open or closed
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Function to toggle the sidebar state
    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="app-container">
            {/* The hamburger menu button is positioned absolutely to overlay the content */}
            <div className="hamburger-menu">
                 <button onClick={toggleSidebar} className="hamburger-button">
                    <MenuIcon />
                </button>
            </div>
           
            <Sidebar isOpen={isSidebarOpen} />
            <div className="main-content-wrapper">
                 <MainContent />
            </div>
        </div>
    );
};

export default App;