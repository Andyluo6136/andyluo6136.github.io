import './About.css';
import portraitImg from '../assets/portrait.webp';
import rmcLogo from '../assets/rmc_logo.jpeg';
import aposysLogo from '../assets/aposys_logo.jpeg';

const timeline = [
  {
    title: 'Royal Military College of Canada / Natural Resources Canada',
    date: 'May 2026 – Present',
    role: 'Undergraduate Machine Learning Researcher (NSERC USRA)',
    description:
      'Awarded a $10,000+ NSERC USRA to build a novel temporal convolutional network in PyTorch for geomagnetic storm forecasting from solar wind analysis, including an end-to-end preprocessing, training, and evaluation pipeline. Led a research team with faculty professors to first-author a manuscript awaiting publication in IEEE JSTARS.',
    logo: rmcLogo,
    logoAlt: 'Royal Military College of Canada',
  },
  {
    title: 'ApoSys Technologies Inc.',
    date: 'Apr. 2025 – Aug. 2025',
    role: 'Software Engineering Intern',
    description:
      'Integrated GPS, IMU, and radar pipelines using ROS 2, C++, and CMake, then built a custom Kalman filter for sensor fusion and a path-planning algorithm that prevented 98% of detected collisions. Demonstrated the prototype to Hudson Bay Railway executives in a live hi-rail truck demo, securing ongoing project funding.',
    logo: aposysLogo,
    logoAlt: 'ApoSys Technologies Inc.',
  },
  {
    title: "Queen's University",
    date: 'Expected May 2028',
    role: 'Bachelor of Computing (Hons.), Computing and Mathematics',
    description: 'Third-year student with a 4.16/4.3 GPA. Coursework includes data structures and algorithms, software specifications, linear algebra, and multivariable calculus.',
  },
];

export default function About() {
  return (
    <div className="content-column">
      <header className="page-header">
        <h1 className="page-title">About Me</h1>
        <p className="page-subtitle">a brief look at me and where I've worked</p>
      </header>

      <section className="content-section about-intro">
        <p className="about-lead">
          Hi! I'm Andy, a computing student at Queen's University specializing in computing and mathematics.
        </p>
        <div className="about-intro__body">
          <div>
            <p className="section-text">
              I enjoy exploring practical AI solutions to address some of the world's biggest challenges. My current research focuses on advancing machine learning techniques for time-series forecasting, from deep neural networks to full training pipelines and embedded systems projects.
            </p>
            <p className="section-text">
              I'm passionate about research and am first-authoring a manuscript on a novel time-series forecasting architecture, currently awaiting publication in IEEE JSTARS. I'm always looking for opportunities to learn and tackle real-world problems with creative solutions.
            </p>
          </div>
          <img className="about-portrait" src={portraitImg} alt="Andy Luo" />
        </div>
      </section>

      <section className="content-section">
        <h2 className="section-title">Timeline</h2>
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-item" key={item.title}>
              <div className="timeline-item__head">
                <h3 className="timeline-item__title">{item.title}</h3>
                <span className="timeline-item__date">{item.date}</span>
              </div>
              <p className="timeline-item__role">{item.role}</p>
              <div className="timeline-item__body">
                <p className="timeline-item__description">{item.description}</p>
                {item.logo && (
                  <img
                    className="timeline-item__logo"
                    src={item.logo}
                    alt={item.logoAlt}
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
