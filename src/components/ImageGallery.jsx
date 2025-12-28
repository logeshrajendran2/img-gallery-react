import React from "react";
import ImageCard from "./ImageCard";
import images from "../data/images";

const ImageGallery = () => {
  return (
    <div className="gallery">
      {images.map((img) => (
        <ImageCard
          key={img.id}
          url={img.url}
          title={img.title}
        />
      ))}
    </div>
  );
};

export default ImageGallery;
