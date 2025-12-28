import React from "react";

const ImageCard = ({ url, title }) => {
  return (
    <div className="card">
      <img src={url} alt={title} />
      <p className="card-title">{title}</p>
    </div>
  );
};

export default ImageCard;
