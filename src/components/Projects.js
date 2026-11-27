import React, { useState, useEffect, useRef } from 'react';
import './Projects.css';
import wgf from '../assets/wgf.png';
import makeup from '../assets/makeup.png';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [show, setShow] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const titleRef = useRef(null);
  const filterRef = useRef(null);
  const projectRefs = useRef([]);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Web',
      category: "Web App's",
      description: 'Full-stack e-commerce app using Laravel, MySQL, and Blade templating.',
      image: wgf,
      tags: ['Laravel', 'MySQL', 'Blade'],
      github: 'https://github.com/FebbyWulansariD/websitegaleri_foto.git',
      demo: 'http://localhost/websitegaleri_foto/index.php'
    },
    {
      id: 2,
      title: 'Portfolio UI',
      category: 'Figma Design',
      description: 'Modern portfolio UI design made in Figma with responsive layout.',
      image: makeup,
      tags: ['Figma', 'UI Design'],
      github: 'https://github.com/yourusername/laravel-ecommerce',
      demo: 'http://localhost/makeup2/beranda.html'
    },
    {
      id: 3,
      title: 'Trackify',
      category: "Web App's",
      description: 'Web app to manage tasks and streamline productivity...',
      image: 'https://via.placeholder.com/300x180',
      tags: ['React.js', 'Redux'],
      github: 'https://github.com/yourusername/trackify',
      demo: '#'
    }
  ];

  const filters = ['All', "Web App's", "Android App's", 'Machine Learning', 'Figma Design'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  // Untuk judul dan deskripsi
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.target === titleRef.current && entry.isIntersecting) {
            setShow(true);
            setTimeout(() => setShowFilters(true), 500);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (titleRef.current) observer.observe(titleRef.current);

    return () => {
      if (titleRef.current) observer.unobserve(titleRef.current);
    };
  }, []);

  // Untuk card project
  useEffect(() => {
    const cardObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.2 }
    );

    projectRefs.current.forEach(ref => {
      if (ref) cardObserver.observe(ref);
    });

    return () => {
      projectRefs.current.forEach(ref => {
        if (ref) cardObserver.unobserve(ref);
      });
    };
  }, [filteredProjects]);

  return (
    <section className="projects-section" id="projects">
      <h2 ref={titleRef} className={`projects-title fade-up ${show ? 'show' : ''}`}>Projects</h2>
      <p className={`projects-desc fade-up ${show ? 'show' : ''}`}>
        I have worked on a wide range of projects. From web apps to designs. Here are some of my works.
      </p>

      <div className="projects-filters" ref={filterRef}>
        {filters.map((filter, idx) => (
          <button
            key={filter}
            className={`filter-button slide-in-right ${showFilters ? 'show' : ''} ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
            style={{ transitionDelay: `${idx * 0.15}s` }} // animasi urut
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-list">
        {filteredProjects.map((project, index) => (
          <div
            className="project-card"
            key={project.id}
            ref={el => (projectRefs.current[index] = el)}
          >
            <img src={project.image} alt={project.title} />
            <div className="tags">
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-buttons">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              )}
              <a href={project.demo} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
