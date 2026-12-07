import './Home.css';
import './About.css';

function About() {
  return (
    <main className="weather-page about-page">
      <h1>About</h1>
      <p className="about-intro">A simple weather app, built with:</p>
      <ul className="about-stack">
        <li>
          <strong>React + Vite</strong>
          <span>Interface and build tools</span>
        </li>
        <li>
          <strong>React Router</strong>
          <span>Client-side navigation</span>
        </li>
        <li>
          <strong>Axios + OpenWeatherMap</strong>
          <span>Live weather data</span>
        </li>
        <li>
          <strong>Local Storage</strong>
          <span>Remembers your temperature unit</span>
        </li>
      </ul>
    </main>
  );
}

export default About;
