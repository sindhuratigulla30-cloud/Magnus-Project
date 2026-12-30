import { useState } from "react";
import "./Images.css";

function Images() {
  const images = [
    {
      id: 1,
      title: "Office Workspace",
      description: "A modern and comfortable office workspace.",
      url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
    },
    {
      id: 2,
      title: "Team Meeting",
      description: "Employees collaborating during a team meeting.",
      url: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
    },
    {
      id: 3,
      title: "Team Collaboration",
      description: "Working together to achieve organizational goals.",
      url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
    },
    {
      id: 4,
      title: "Business Discussion",
      description: "Sharing ideas and discussing business strategies.",
      url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900"
    },
    {
      id: 5,
      title: "Office Team",
      description: "A productive team working in the office.",
      url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900"
    },
    {
      id: 6,
      title: "Employee Training",
      description: "Learning and developing new professional skills.",
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
    }
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  const showNextImage = () => {
    const currentIndex = images.findIndex(
      (image) => image.id === selectedImage.id
    );

    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  const showPreviousImage = () => {
    const currentIndex = images.findIndex(
      (image) => image.id === selectedImage.id
    );

    const previousIndex =
      (currentIndex - 1 + images.length) % images.length;

    setSelectedImage(images[previousIndex]);
  };

  return (
    <div className="images-page">
      <div className="images-heading">
        <h2>Images Gallery</h2>
        <p>Explore office, employees and workplace activities.</p>
      </div>

      <div className="images-grid">
        {images.map((image) => (
          <div className="image-card" key={image.id}>
            <img
              src={image.url}
              alt={image.title}
              onClick={() => setSelectedImage(image)}
            />

            <div className="image-info">
              <h3>{image.title}</h3>
              <p>{image.description}</p>

              <button onClick={() => setSelectedImage(image)}>
                View Image
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="image-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="image-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
            >
              ×
            </button>

            <button
              className="image-navigation previous"
              onClick={showPreviousImage}
              aria-label="Previous image"
            >
              ❮
            </button>

            <img
              src={selectedImage.url}
              alt={selectedImage.title}
            />

            <button
              className="image-navigation next"
              onClick={showNextImage}
              aria-label="Next image"
            >
              ❯
            </button>

            <div className="image-modal-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Images;