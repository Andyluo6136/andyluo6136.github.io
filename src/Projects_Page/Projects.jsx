import './Projects.css';

// Pill colors echo the colorful tech tags on the layout this is based on.
const tagColors = {
  Python: '#3266a8',
  Java: '#b45309',
  JavaScript: '#a16207',
  React: '#2563eb',
  'C++': '#7c3aed',
  Arduino: '#0f766e',
  ROS2: '#1d4ed8',
  PyTorch: '#b91c1c',
  Pandas: '#047857',
  NumPy: '#4338ca',
  OpenCV: '#be123c',
  MediaPipe: '#0e7490',
  WebSockets: '#475569',
  SLURM: '#6d28d9',
  Bash: '#334155',
  LangChain: '#065f46',
  'Llama 3.2': '#7c3aed',
  Qdrant: '#dc2626',
  RAG: '#1d4ed8',
  YOLOv8: '#ea580c',
  'SAM 3': '#059669',
  'Computer Vision': '#0891b2',
  CMake: '#6b7280',
  Radar: '#dc2626',
  'Sensor Fusion': '#0891b2',
};

const projects = [
  {
    title: "Queen's QMIND Design Team",
    description:
      'Design team member building an embedding-based computer vision model with Meta’s SAM 3 for high-precision leaf segmentation and tracking aeroponic plant growth, using YOLOv8 and anomaly detection to clean thousands of training images.',
    tags: ['Python', 'PyTorch', 'YOLOv8', 'SAM 3', 'Computer Vision'],
    href: 'https://qmind.ca/',
  },
  {
    title: 'Blind Referee',
    description:
      'A RAG-powered command-line assistant that answers NHL rule questions using the official rulebook as its only source, built with LangChain, Llama 3.2, and Qdrant vector search.',
    tags: ['Python', 'LangChain', 'Llama 3.2', 'Qdrant', 'RAG'],
    href: 'https://github.com/Andyluo6136/Blind_Referee',
  },
  {
    title: 'ApoSys Collision Avoidance',
    description:
      'A radar, GPS, and IMU perception and path-planning system for rail and hi-rail trucks, built during my ApoSys internship. Includes a custom Kalman filter for sensor fusion that helped prevent 98% of detected collisions.',
    tags: ['ROS2', 'C++', 'CMake', 'Radar', 'Sensor Fusion'],
    href: 'https://github.com/Andyluo6136/aposys-collision-avoidance',
  },
  {
    title: "Queen's Data Analytics Association",
    description:
      'Analyzed multi-sensor rocket datasets, built automated cleaning workflows, and turned the findings into quantitative reports and visualizations.',
    tags: ['Python', 'Pandas', 'NumPy'],
    href: 'https://qdaa.github.io/',
  },
  {
    title: "Queen's Autodrive Perception Team",
    description:
      'Developed LiDAR perception pipelines and local obstacle-aware path planning for autonomous vehicles in ROS 2.',
    tags: ['ROS2', 'Python', 'C++'],
    href: 'https://autodrive.engineering.queensu.ca/',
  },
  {
    title: 'Smart Home Ethical Mouse Extraction',
    description:
      'A robotic trap with a React dashboard for live status and telemetry, controlled remotely over a low-latency WebSocket bridge.',
    tags: ['React', 'Python', 'Arduino', 'C++', 'WebSockets'],
    href: 'https://github.com/owang06/ethicalmousetrap',
  },
  {
    title: 'ScreamStream',
    description:
      'A real-time video controller that maps head tilts and microphone volume to playback controls using computer vision.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'WebSockets'],
    href: 'https://github.com/Andyluo6136/ScreamStream',
  },
];

export default function Projects() {
  return (
    <div className="content-column">
      <header className="page-header">
        <h1 className="page-title">Projects</h1>
        <p className="page-subtitle">things I've built for school, research, and fun</p>
      </header>

      <section className="content-section">
        <h2 className="section-title">Publications</h2>
        <article className="publication-card">
          <div className="publication-card__head">
            <h3 className="publication-card__title">
              Time-series forecasting of geomagnetic storms with a temporal convolutional network
            </h3>
            <span className="publication-card__status">Awaiting publication</span>
          </div>
          <p className="publication-card__description">
            I'm first-authoring a manuscript on time-series forecasting with a temporal convolutional neural network for geomagnetic storms, built from solar wind analysis during my NSERC USRA at Royal Military College of Canada / Natural Resources Canada. The manuscript is awaiting publication in IEEE JSTARS.
          </p>
        </article>
      </section>

      <section className="content-section">
        <p className="section-text">
          A few things I've worked on recently. Click any project to check out the source or the team page.
        </p>
        <div className="project-list">
          {projects.map((project) => (
            <a
              className="project-row"
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project-row__info">
                <h3 className="project-row__title">{project.title}</h3>
                <p className="project-row__description">{project.description}</p>
              </div>
              <div className="project-row__tags">
                {project.tags.map((tag) => (
                  <span
                    className="tag"
                    key={tag}
                    style={{ backgroundColor: tagColors[tag] ?? '#3b5998' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
