import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MainLayout = () => {
    const { user, logout } = useAuth();

    const layoutStyle = {
        display: 'flex',
        height: '100vh',
    };

    const sidebarStyle = {
        width: '250px',
        background: '#f4f4f4',
        padding: '20px',
        borderRight: '1px solid #ddd',
    };

    const contentStyle = {
        flex: 1,
        padding: '20px',
        overflowY: 'auto',
    };

    const userInfoStyle = {
        marginBottom: '20px',
    };

    const navLinkStyle = {
        display: 'block',
        padding: '10px 15px',
        textDecoration: 'none',
        color: '#333',
        borderRadius: '4px',
    };

    return (
        <div style={layoutStyle}>
            <div style={sidebarStyle}>
                <h2>TraumaApp</h2>
                <div style={userInfoStyle}>
                    <p>Utilisateur: <strong>{user?.username}</strong></p>
                    <button onClick={logout}>Déconnexion</button>
                </div>
                <nav>
                    <Link to="/" style={navLinkStyle}>Liste des Patients</Link>
                    <Link to="/planning" style={{...navLinkStyle, color: '#999'}}>Planning</Link>
                </nav>
            </div>
            <main style={contentStyle}>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
