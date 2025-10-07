import React, { useState } from "react";

const CarrersLifeEnvision = () => {
  const [showModal, setShowModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const openModal = (url) => {
    setVideoUrl(url);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setVideoUrl("");
  };

  return (
    <section
    
     >
     
    </section>
  );
};

export default CarrersLifeEnvision;
