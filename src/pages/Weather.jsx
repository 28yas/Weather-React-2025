import React from 'react'
import '../styles/Weather.css'
import WeatherCard from '../components/WeatherCard'

const weatherData = [
{ city: 'Tunis', temperature: "18° c", icon: '/assets/some_clouds.png' },
  { city: 'Bizerte', temperature: "22° c", icon: '/assets/some_sun.png' },
  { city: 'Sousse', temperature: "25° c", icon: '/assets/some_rain.png' },
  { city: 'Gafsa', temperature: "27° c", icon: '/assets/some_sun.png' },
  { city: 'Mestire', temperature: "23° c", icon: '/assets/some_rain.png' },
  { city: 'Nabel', temperature: "22° c", icon: '/assets/some_clouds.png' },
  

]
export default function Weather() {
  return (
    <div>
      <div className="weather-container">
        {weatherData.map((item, index) => (
          <WeatherCard
            key={index}
            city={item.city}
            temperature={item.temperature}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  )
}
