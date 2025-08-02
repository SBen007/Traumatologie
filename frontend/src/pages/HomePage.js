import React from 'react';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
    const { user, logout } = useAuth();

    return (
        <div>
            <h1>Bienvenue sur l'application de Traumatologie</h1>
            {user ? (
                <div>
                    <p>Bonjour, {user.username}!</p>
                    <button onClick={logout}>Déconnexion</button>
                </div>
            ) : (
                <p>Veuillez vous connecter pour continuer.</p>
            )}
        </div>
    );
};

export default HomePage;
