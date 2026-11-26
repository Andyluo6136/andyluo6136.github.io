import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="content-column">
      <header className="page-header">
        <h1 className="page-title">Hi, my name is Andy Luo!</h1>
        <p className="page-subtitle">Welcome to my website</p>
      </header>

      <section className="content-section">
        <p className="section-text">
          This website is inspired by hockey and video games, the two things I loved most growing up. Feel free to explore as much as you want.
        </p>
        <p className="section-text">
          I'm a computer science student at Queen's University, currently working on machine learning research and building things for the web.
        </p>
      </section>

      <section className="content-section">
        <h2 className="section-title">Explore</h2>
        <ul className="home-link-list">
          <li>
            <Link className="text-link" to="/about">About</Link>
            <span className="muted"> — a bit about me and where I've worked.</span>
          </li>
          <li>
            <Link className="text-link" to="/projects">Projects</Link>
            <span className="muted"> — things I've built for school, research, and fun.</span>
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2 className="section-title">Currently</h2>
        <ul className="home-bullet-list">
          <li>Studying computing and mathematics at Queen's University.</li>
          <li>Researching time-series forecasting with temporal convolutional networks.</li>
          <li>Skating around as a certified hockey referee and coach.</li>
        </ul>
      </section>
    </div>
  );
}
