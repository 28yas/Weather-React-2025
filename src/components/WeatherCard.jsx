import React from "react";
import "../styles/card.css";


export default function WeatherCard({ city, temperature, icon }) {
    return (
        <div className="weather-card">  
            <h3>{city}</h3>
            <h2>{temperature}</h2>
            <img src={icon} alt="Icône météo" />
        </div>
    );
}