import React, { useEffect } from 'react';
import './ToolsFrameworks.css';
import HTMLCSS1 from '../assets/HTMLCSS1.png';
import JS from '../assets/JS.jpg';
import REACT1 from '../assets/REACT1.png';
import FIGMA1 from '../assets/FIGMA1.png';
import LARAVEL from '../assets/LARAVEL.png';
import YII1 from '../assets/YII1.png';

const Skills = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-up');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(elements).indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 0.2}s`;
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    elements.forEach(el => observer.observe(el));
    return () => elements.forEach(el => observer.unobserve(el));
  }, []);

  const handleClick = (e) => {
    const container = e.currentTarget;
    const img = container.querySelector('img');

    container.classList.add('clicked');
    img.classList.add('clicked');

    setTimeout(() => {
      container.classList.remove('clicked');
      img.classList.remove('clicked');
    }, 800);
  };

  const skills = [
    {
      src: HTMLCSS1,
      alt: "HTML & CSS",
      title: "HTML & CSS",
      desc: "Dasar-dasar pembuatan halaman web dan styling dengan CSS."
    },
    {
      src: JS,
      alt: "JavaScript",
      title: "JavaScript",
      desc: "Logika pemrograman dasar dan membuat halaman web lebih interaktif."
    },
    {
      src: REACT1,
      alt: "React",
      title: "React",
      desc: "Belajar membuat UI modern dan component-based."
    },
    {
      src: FIGMA1,
      alt: "Figma",
      title: "Figma",
      desc: "Belajar mendesain tampilan UI/UX dengan prototipe."
    },
    {
      src: LARAVEL,
      alt: "Laravel",
      title: "Laravel",
      desc: "Belajar backend saat PKL: routing, controller, dan template blade."
    },
    {
      src: YII1,
      alt: "Yii",
      title: "Yii Framework",
      desc: "Framework lain yang dipakai saat PKL: CRUD dan MVC pattern."
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <h4 className="section-subtitle animate-up">My Learning Journey</h4>
      <h2 className="section-title animate-up">What I'm Learning</h2>

      <div className="skills-container">
        {skills.map((item, index) => (
          <div className="skill-card animate-up" key={index}>
            <div className="skill-icon-container" onClick={handleClick}>
              <img src={item.src} alt={item.alt} className="skill-icon" />
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
