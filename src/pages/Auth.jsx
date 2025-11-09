// Fichier : src/pages/Auth.jsx (Minimal sans contrôle de saisie)

import React, { useState } from "react";
import "../styles/Auth.css"

function Auth({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Le formulaire soumettra même si les champs sont vides
    console.log("Connexion:", email, password); 
    // Logique d'authentification ici...
    onClose(); 
  };
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="auth-box" onClick={(e) => e.stopPropagation()}>
        
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Identification</h2>

        <form onSubmit={handleSubmit}>
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            // ⚠️ 'required' a été éliminé
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // ⚠️ 'required' a été éliminé
          />

          <button type="submit">Se connecter</button>
        </form>
      </div>
    </div>
  );
}

export default Auth;