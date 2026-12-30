
import { useEffect, useState } from "react";
import "./Slider.css";

function Slider() {
  const slides = [
    {
      id: 1,
      title: "Welcome to Magnus",
      description: "Manage your employees efficiently with Magnus.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
    },
    {
      id: 2,
      title: "Team Collaboration",
      description: "Work together and achieve organizational goals.",
      image:
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
    },
    {
      id: 3,
      title: "Modern Workplace",
      description: "Create a productive and comfortable workspace.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200"
    },
    {
      id: 4,
      title: "Employee Development",
      description: "Learn, grow and build a successful team.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const showNext = () => {
    setCurrentIndex((previous) => (previous + 1) % slides.length);
  };

  const showPrevious = () => {
    setCurrentIndex(
      (previous) => (previous - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  return (
    <div className="slider-page">
      <div className="slider-heading">
        <h2>Image Slider</h2>
        <p>Explore Magnus through an interactive image slider.</p>
      </div>

      <div className="slider-container">
        <img
          key={slides[currentIndex].id}
          className="slider-image"
          src={slides[currentIndex].image}
          alt={slides[currentIndex].title}
        />

        <div className="slider-overlay">
          <h2>{slides[currentIndex].title}</h2>
          <p>{slides[currentIndex].description}</p>
        </div>

        <button
          className="slider-arrow slider-prev"
          onClick={showPrevious}
          aria-label="Previous slide"
        >
          ❮
        </button>

        <button
          className="slider-arrow slider-next"
          onClick={showNext}
          aria-label="Next slide"
        >
          ❯
        </button>

        <div className="slider-counter">
          {currentIndex + 1} / {slides.length}
        </div>
      </div>

      <div className="slider-controls">
        <button
          className="slider-play-btn"
          onClick={() => setIsPlaying((previous) => !previous)}
        >
          {isPlaying ? "❚❚ Pause" : "▶ Play"}
        </button>

        <div className="slider-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`slider-dot ${
                currentIndex === index ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Slider;
