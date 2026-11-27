import React, { useEffect, useRef } from 'react';
import './Gallery.css';
import pkl1 from '../assets/pkl1.jpg';
import pkl2 from '../assets/pkl2.jpg';
import pkl3 from '../assets/pkl3.jpeg';
import pkl4 from '../assets/pkl4.jpeg';
import pkl7 from '../assets/pkl7.jpeg';

const galleryData = [
  {
    src: pkl1,
    caption: 'Setup Sistem Operasi di Ruang Lab 💻',
  },
  {
    src: pkl2,
    caption: 'Cek Jaringan & Koneksi Lokal 🛠️',
  },
  {
    src: pkl3,
    caption: 'Backup Data Harian ke Harddisk 📁',
  },
  {
    src: pkl4,
    caption: 'Cek Jaringan & Koneksi Lokal 🛠️',
  },
  {
    src: pkl7,
    caption: 'Backup Data Harian ke Harddisk 📁',
  },
];

const Gallery = () => {
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = itemRefs.current.indexOf(entry.target);
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          entry.target.style.setProperty('--delay', index);
        }
      });
    }, {
      threshold: 0.2,
    });

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      itemRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const handleClick = (e) => {
    const el = e.currentTarget;
    el.classList.add('clicked');
    setTimeout(() => {
      el.classList.remove('clicked');
    }, 1000); // Reset animasi kilau
  };

  return (
    <section className="gallery-section">
      <h2 className="gallery-title">My Tech Moments</h2>
      <p className="gallery-description">
        Cuplikan momen saat belajar langsung di lapangan. Bekerja di depan layar, memahami sistem, dan tumbuh sebagai developer muda ✨
      </p>
      <div className="gallery-grid">
        {galleryData.map((item, index) => (
          <div
            key={index}
            className="gallery-item"
            ref={(el) => (itemRefs.current[index] = el)}
            onClick={handleClick}
          >
            <img src={item.src} alt={item.caption} />
            <div className="caption">{item.caption}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
