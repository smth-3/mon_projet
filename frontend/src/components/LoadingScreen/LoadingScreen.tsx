// src/components/LoadingScreen/LoadingScreen.tsx
import React from 'react';

const LoadingScreen = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      width: '100vw',
      backgroundColor: '#f0f2f5', // Couleur de fond claire
      color: '#333',
      fontSize: '24px',
      fontWeight: 'bold',
      position: 'fixed', // Pour couvrir toute la page
      top: 0,
      left: 0,
      zIndex: 9999, // Pour être au-dessus de tout
    }}>
      Chargement...
      {/* Vous pouvez ajouter un spinner CSS ici pour un effet plus pro */}
      <style jsx>{`
        div::after {
          content: '';
          display: block;
          width: 40px;
          height: 40px;
          border: 4px solid #ccc;
          border-top-color: #007bff; /* Couleur du spinner */
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-left: 15px;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
