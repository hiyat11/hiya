import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';
import img4 from '../assets/img4.jpeg';
import img5 from '../assets/img5.jpeg';
import img6 from '../assets/img6.jpeg';
import img7 from '../assets/img7.jpeg';
import img8 from '../assets/img8.jpeg';
import img9 from '../assets/img9.jpeg';
import img10 from '../assets/img10.jpeg';
import img11 from '../assets/img11.jpeg';
import img12 from '../assets/img12.jpeg';
import img13 from '../assets/img13.jpeg';
import img14 from '../assets/img14.jpeg';
import img15 from '../assets/img15.jpeg';
import img16 from '../assets/img16.jpeg';
import img17 from '../assets/img17.jpeg';
import img18 from '../assets/img18.jpeg';
import img19 from '../assets/img19.jpeg';
import img20 from '../assets/img20.jpeg';
import img21 from '../assets/img21.jpeg';
import img22 from '../assets/img22.jpeg';
import img23 from '../assets/img23.jpeg';
import img24 from '../assets/img24.jpeg';
import '../styles/Category.css';
import '../styles/Memories.css';

function Memories() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Array of 24 photos
  const photos = [
    { id: 1, src: img1, alt: 'Memory 1' },
    { id: 2, src: img2, alt: 'Memory 2' },
    { id: 3, src: img3, alt: 'Memory 3' },
    { id: 4, src: img4, alt: 'Memory 4' },
    { id: 5, src: img5, alt: 'Memory 5' },
    { id: 6, src: img6, alt: 'Memory 6' },
    { id: 7, src: img7, alt: 'Memory 7' },
    { id: 8, src: img8, alt: 'Memory 8' },
    { id: 9, src: img9, alt: 'Memory 9' },
    { id: 10, src: img10, alt: 'Memory 10' },
    { id: 11, src: img11, alt: 'Memory 11' },
    { id: 12, src: img12, alt: 'Memory 12' },
    { id: 13, src: img13, alt: 'Memory 13' },
    { id: 14, src: img14, alt: 'Memory 14' },
    { id: 15, src: img15, alt: 'Memory 15' },
    { id: 16, src: img16, alt: 'Memory 16' },
    { id: 17, src: img17, alt: 'Memory 17' },
    { id: 18, src: img18, alt: 'Memory 18' },
    { id: 19, src: img19, alt: 'Memory 19' },
    { id: 20, src: img20, alt: 'Memory 20' },
    { id: 21, src: img21, alt: 'Memory 21' },
    { id: 22, src: img22, alt: 'Memory 22' },
    { id: 23, src: img23, alt: 'Memory 23' },
    { id: 24, src: img24, alt: 'Memory 24' }
  ];

  // Auto-play carousel
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [autoPlay, photos.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setAutoPlay(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setAutoPlay(false);
  };

  const resumeAutoPlay = () => {
    setAutoPlay(true);
  };

  return (
    <div className="category-container memories-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>
      <h1>📸 Memories</h1>
      <p>Your precious moments and cherished memories.</p>
      
      <div className="carousel-container">
        {/* Main Carousel */}
        <div className="carousel-main">
          <div className="carousel-slide">
            <img
              src={photos[currentIndex].src}
              alt={photos[currentIndex].alt}
              className="main-image"
              onError={(e) => {
                e.target.style.backgroundColor = '#ffe0ec';
                e.target.style.display = 'flex';
                e.target.style.alignItems = 'center';
                e.target.style.justifyContent = 'center';
                e.target.textContent = `Memory ${photos[currentIndex].id}`;
              }}
            />
          </div>

          {/* Navigation Arrows */}
          <button className="carousel-arrow prev-arrow" onClick={prevSlide}>
            ❮
          </button>
          <button className="carousel-arrow next-arrow" onClick={nextSlide}>
            ❯
          </button>

          {/* Slide Counter */}
          <div className="slide-counter">
            {currentIndex + 1} / {photos.length}
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="thumbnail-container">
          <button 
            className="scroll-button scroll-left"
            onClick={() => {
              const container = document.querySelector('.thumbnails-wrapper');
              container.scrollBy({ left: -100, behavior: 'smooth' });
            }}
          >
            ◄
          </button>

          <div className="thumbnails-wrapper">
            <div className="thumbnails">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    onError={(e) => {
                      e.target.style.backgroundColor = '#ffe0ec';
                    }}
                  />
                  <div className="thumbnail-number">{photo.id}</div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="scroll-button scroll-right"
            onClick={() => {
              const container = document.querySelector('.thumbnails-wrapper');
              container.scrollBy({ left: 100, behavior: 'smooth' });
            }}
          >
            ►
          </button>
        </div>

        {/* Auto-play Toggle */}
        <div className="autoplay-control">
          <button 
            className={`play-pause ${autoPlay ? 'playing' : 'paused'}`}
            onClick={() => setAutoPlay(!autoPlay)}
          >
            {autoPlay ? '⏸ Pause' : '▶ Play'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Memories;
