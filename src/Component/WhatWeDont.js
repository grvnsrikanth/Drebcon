import React, { useEffect, useState } from 'react';
import bannerImage from '../img/home2.PNG';
import abouthome from '../img/home2.PNG';
import abouthome1 from '../img/home2.PNG';
import abouthome2 from '../img/home2.PNG';
import abouthome3 from '../img/home2.PNG';
import abouthome4 from '../img/home2.PNG';
import abouthome5 from '../img/home2.PNG';
import Slider from 'react-slick';
import { faPlane } from '@fortawesome/free-solid-svg-icons';
import { faPassport } from '@fortawesome/free-solid-svg-icons';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faBuilding,
  faHospital,
  faTree,
  faStar,
  faEye,
} from '@fortawesome/free-solid-svg-icons';

import galleryImg1 from '../img/home2.PNG';
import galleryImg2 from '../img/home2.PNG';
import galleryImg3 from '../img/home2.PNG';
import galleryImg4 from '../img/home2.PNG';
import galleryImg5 from '../img/home2.PNG';
import galleryImg6 from '../img/home2.PNG';
import galleryImg7 from '../img/home2.PNG';
import galleryImg8 from '../img/home2.PNG';
import galleryImg9 from '../img/home2.PNG';
import galleryImg10 from '../img/home2.PNG';
import ReactImageLightbox from 'react-image-lightbox';
const WhatWeDo = () => {

  const [navbarHeight, setNavbarHeight] = useState(93);
  const [selectedIcon, setSelectedIcon] = useState('RESIDENTIAL_INTERIORS'); // Default selected content
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      setNavbarHeight(navbar.offsetHeight);
    }
  }, []);

  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const openModal = (imgSrc, alt) => {
    setCurrentImage({ imgSrc, alt });
    setIsOpen(true);
  };

  const closeModal = () => {
    setCurrentImage(null);
    setIsOpen(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (e.g., send data to server)
    console.log(formData);
  };


  const galleryItems = [
    { category: 'Coworking', imgSrc: galleryImg1, alt: 'Co-working space' },
    { category: 'virtual-office', imgSrc: galleryImg2, alt: 'Virtual Office' },
    { category: 'dedicated-desk', imgSrc: galleryImg3, alt: 'Dedicated Desk' },
    { category: 'private-office', imgSrc: galleryImg4, alt: 'Private Office' },
    { category: 'meeting-spaces', imgSrc: galleryImg5, alt: 'Meeting Spaces' },
    { category: 'Coworking', imgSrc: galleryImg6, alt: 'Co-working space' },
    { category: 'virtual-office', imgSrc: galleryImg7, alt: 'Virtual Office' },
    { category: 'dedicated-desk', imgSrc: galleryImg8, alt: 'Dedicated Desk' },
    { category: 'private-office', imgSrc: galleryImg9, alt: 'Private Office' },
    { category: 'meeting-spaces', imgSrc: galleryImg10, alt: 'Meeting Spaces' }
  ];
  const styles = {
    galleryArea: {
      padding: "20px",
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      justifyContent: "center",
    },
    imageContainer: {
      cursor: "pointer",
      marginBottom: "10px",
    },
    image: {
      width: "100%",
      height: "230px",
      borderRadius: "5px",
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0, 0, 0, 0.8)",
      zIndex: 1000,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      position: "relative",
      background: "#fff",
      padding: "20px",
      borderRadius: "8px",
      maxWidth: "80%", // Increase the width of the modal
      maxHeight: "80%",
      display: "flex", // Make the modal a flex container
      flexDirection: "row", // Display items side by side
      justifyContent: "space-between", // Space between image and form
      alignItems: "flex-start", // Align image and form at the top
      width: '51%'
    },
    modalImage: {
      width: "45%", // Adjust image width to 45% so there is space for the form
      height: "auto",
      objectFit: "contain",
      borderRadius: "8px",
    },
    closeButton: {
      position: "absolute",
      top: "10px",
      right: "10px",
      background: "transparent",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
      color: "#000",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      width: "45%", // Adjust form width to 45% to fit alongside the image
      marginTop: '30px'
    },
    input: {
      padding: "10px",
      fontSize: "14px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    button: {
      padding: "10px",
      fontSize: "16px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },


  };




  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  const renderContent = () => {
    switch (selectedIcon) {
      case 'THE_DESIGN':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Raqupine Regular',
                        display: 'inline-block',
                        borderBottom: '2px solid black',
                        paddingBottom: '2px',
                        fontSize: '25px',
                        color: 'grey',
                      }}
                    > TRAVELING
                    </span>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}> TRAVELING </span>Thes Interiors transforms your space with cutting-edge virtual reality technology, allowing you to experience your dream interior before it’s built. We blend innovation with creativity, offering immersive design solutions that bring your ideas to life. Our team works closely with you to craft interiors that are both functional and aesthetically pleasing.
                      .
                    </p>
                  </div>
                  <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                  </p>
                  <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                    <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING </span> With TRAVELING Interiors, you can explore and refine every detail of your design in a fully interactive 3D environment. Step into the future of interior design and watch your vision come alive like never before. </p>

                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={styles.modalContent}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start",
                      justifyContent: "center",
                      gap: "20px",
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={styles.modalImage}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={styles.form}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={styles.input}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.number}
                        onChange={handleFormChange}
                        style={styles.input}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={styles.input}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={styles.input}
                      />
                      <button
                        type="submit"
                        style={styles.button}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      case 'COMMERCIAL_INTERIORS':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome1} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <h1 style={{ color: "#000", fontSize: '48px', display: 'inline-block', position: 'relative' }}>
                      HOTEL<span style={{ color: "#3395AD" }}>BOOKINGS</span>
                      <span style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '50%',
                        height: '2px',
                        backgroundColor: '#000'
                      }} />
                    </h1>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING </span> Hotel bookings are essential for a comfortable and hassle-free trip. Choose from a variety of platforms, including hotel websites, travel apps, and booking aggregators, to find the best deals. Consider factors like location, amenities, and cancellation policies before confirming your stay. Booking early or during off-peak seasons can help you save money. Always read reviews and ratings to ensure a pleasant experience!
                   
                    </p>
                    {/* <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                    </p>
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}> TRAVELING</span> Whether it’s a modern office with flexible workstations or a chic retail space with engaging displays, our tailored solutions ensure your commercial interiors are both practical and inspiring, perfectly aligned with your business goals </p> */}

                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      case 'HOSPITALITY_INTERIORS':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome2} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <h1 style={{ color: "#000", fontSize: '48px', display: 'inline-block', position: 'relative' }}>
                      TOUR ACTIVITY <span style={{ color: "#3395AD" }}>BOOKINGS</span>
                      <span style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '50%',
                        height: '2px',
                        backgroundColor: '#000'
                      }} />
                    </h1>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING</span> Tour activity bookings are a key part of crafting unforgettable travel experiences. Whether you're exploring historical landmarks, indulging in adventure sports, or joining cultural workshops, pre-booking ensures your spot and often offers discounts. Popular platforms like Viator, GetYourGuide, and local operators provide diverse options tailored to different interests. Consider factors like group size, duration, and accessibility while making a choice. Always check reviews and inclusions to ensure a seamless and enjoyable adventure!.
                    </p>
                    {/* <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING </span> Our designs incorporate cutting-edge technology, high-quality materials, and thoughtful layouts to enhance both aesthetics and efficiency. Whether it's a serene spa, a stylish dining area, or a welcoming reception, we focus on creating environments that leave a lasting impression, making every stay or visit a memorable one. </p> */}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      case 'SHOWCASE_INTERIORS':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome3} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <h1 style={{ color: "#000", fontSize: '48px', display: 'inline-block', position: 'relative' }}>
                      VISA <span style={{ color: "#3395AD" }}>ASSISTANCE</span>
                      <span style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '50%',
                        height: '2px',
                        backgroundColor: '#000'
                      }} />
                    </h1>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                       Visa assistance services help travelers navigate the often complex process of obtaining a visa. Whether for tourism, business, or study, these services provide guidance on documentation, application forms, and embassy appointments. They ensure your paperwork is accurate and complete, minimizing the risk of delays or rejections. Expert consultants offer personalized advice based on your destination and purpose of travel. 
                    
                    </p>
                    
                    
                    {/* <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}> TRAVELING </span> providing a seamless flow of traffic while highlighting key features. Let us help you create an environment that leaves a lasting impression on your audience. </p>
                   */}
                  
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>


      case 'SPECIALTY_INTERIORS':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome4} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <h1 style={{ color: "#000", fontSize: '48px', display: 'inline-block', position: 'relative' }}>
                      SPECIALTY <span style={{ color: "#3395AD" }}>INTERIORS</span>
                      <span style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '50%',
                        height: '2px',
                        backgroundColor: '#000'
                      }} />
                    </h1>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING</span> Specialty Interiors focus on creating unique spaces tailored to specific needs and interests. Whether designing a state-of-the-art Home Theater with immersive audio-visual experiences, a dynamic Game Room with cutting-edge gaming setups, or a fully automated Smart Home integrating the latest technology for convenience and efficiency,
                    </p>
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING</span> our designs are crafted to enhance every aspect of your lifestyle. We also specialize in Custom Workspaces that blend functionality with style to boost productivity. Each project is meticulously planned to reflect your personal preferences while ensuring maximum comfort and innovation </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      case 'OUTDOOR_INTERIORS':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome5} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                    >
                    <h1 style={{ color: "#000", fontSize: '48px', display: 'inline-block', position: 'relative' }}>
                      DESTINATION <span style={{ color: "#3395AD" }}>GUIDES</span>
                      <span style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '50%',
                        height: '2px',
                        backgroundColor: '#000'
                      }} />
                    </h1>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                    Destination guidance helps travelers make the most of their trips by providing essential insights and recommendations about a location. From must-visit attractions and local cuisine to cultural etiquette and transportation tips, it equips you with the knowledge to navigate your destination effortlessly. Personalized guides cater to your interests, whether you're seeking adventure, relaxation, or cultural immersion. With expert advice, you can uncover hidden gems, plan your itinerary, and experience the best of what your destination offers.

                    </p>

                    {/* <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING</span> We integrate Custom Features like built-in fire pits, outdoor fireplaces, and pergolas to enhance functionality and aesthetics. Each project is tailored to complement your home's style while maximizing outdoor enjoyment and usability. </p> */}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top for various forms another data will
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields 
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      case 'RESIDENTAL_INTERIORS':
        return <div> <section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <h1 style={{ color: "#000", fontSize: '48px', display: 'inline-block', position: 'relative' }}>
                      FLIGHT<span style={{ color: "#3395AD" }}>BOOKINGS</span>
                      <span style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '50%',
                        height: '2px',
                        backgroundColor: '#000'
                      }} />
                    </h1>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING</span> Flight bookings are the first step to an exciting journey. Whether for domestic or international travel, platforms like airline websites and aggregators offer great deals. Flexibility with dates and booking early can save you money. Don’t forget to check baggage allowances and seat preferences for a smooth experience!.
                    </p>
                    {/* <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}> TRAVELING </span> We integrate Custom Features like built-in fire pits, outdoor fireplaces, and pergolas to enhance functionality and aesthetics. Each project is tailored to complement your home's style while maximizing outdoor enjoyment and usability. </p> */}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>


      default:
        return <div><section className="no-top no-bottom bggray" aria-label="abouthome">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 p-0">
                <img src={abouthome3} className="imgbg-col" alt="imghome" style={{ width: "100%", height: "auto" }} />
              </div>
              <div className="col-md-6 centered">
                <div className="detailcontent">
                  <div
                    className="subheading"
                    style={{
                      color: '#1c1d1d',
                      fontSize: '48px',
                      textAlign: 'center',
                      marginBottom: '11px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Raqupine Regular',
                        display: 'inline-block',
                        borderBottom: '2px solid black',
                        paddingBottom: '2px',
                        fontSize: '25px',
                        color: 'grey',
                      }}
                    > TRAVELING
                    </span>
                  </div>
                  <div className="textdetail">
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}>TRAVELING</span> is more than just moving from one place to another; it is an enriching experience that allows individuals to explore the world, connect with different cultures, and create lasting memories. Here's why traveling holds a special place in our lives
                    </p>
                    <p style={{ fontSize: '16px', textAlign: 'justify' }}>
                      <span style={{ fontFamily: 'Raqupine Regular' }}> TRAVELING</span> is more than just moving from one place to another; it is an enriching experience that allows individuals to explore the world, connect with different cultures, and create lasting memories. Here's why traveling holds a special place in our lives

                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
          <div>
            {/* Adjust the container class to span the full width */}
            <div className="container-fluid">
              <div className="row">
                {/* Adjusting columns for larger images */}
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg1, "Co-working space")}
                >
                  <img src={galleryImg1} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg2, "Virtual Office")}
                >
                  <img src={galleryImg2} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg3, "Dedicated Desk")}
                >
                  <img src={galleryImg3} alt="Dedicated Desk" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg4, "Private Office")}
                >
                  <img src={galleryImg4} alt="Private Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg5, "Meeting Spaces")}
                >
                  <img src={galleryImg5} alt="Meeting Spaces" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg6, "Co-working space")}
                >
                  <img src={galleryImg6} alt="Co-working space" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg7, "Virtual Office")}
                >
                  <img src={galleryImg7} alt="Virtual Office" style={styles.image} />
                </div>
                <div
                  className="col-md-3 col-sm-6 col-12"
                  style={styles.imageContainer}
                  onClick={() => openModal(galleryImg8, "Dedicated Desk")}
                >
                  <img src={galleryImg8} alt="Dedicated Desk" style={styles.image} />
                </div>

              </div>
            </div>

            {/* Modal */}
            {isOpen && (
              <div style={styles.modalOverlay} onClick={closeModal}>
                <div
                  style={{
                    ...styles.modalContent,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    gap: "20px", // Space between sections
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button style={styles.closeButton} onClick={closeModal}>
                    &times;
                  </button>

                  {/* Heading */}
                  <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    Registration Form
                  </h3>

                  {/* Row Layout for Image and Form */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start", // Align items at the top
                      justifyContent: "center",
                      gap: "20px", // Space between the image and form
                      width: "100%",
                    }}
                  >
                    {/* Image */}
                    {currentImage && (
                      <img
                        src={currentImage.imgSrc}
                        alt={currentImage.alt}
                        style={{
                          width: "100%",
                          maxWidth: "300px", // Set max width for responsiveness
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    {/* Form */}
                    <form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        maxWidth: "400px",
                        gap: "10px", // Space between form fields
                      }}
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Mobile Number"
                        value={formData.name}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                        style={{
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#28a745",
                          color: "white",
                          padding: "10px 20px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}


          </div></div>;
    }
  };

  return (


    <div>
      {/* Hero Section */}


      <div>
        <div className="hero-area overly-style-1 opacity-point-4">
          {/* Replace video with image */}
          <img
            className="banner-image"
            src={bannerImage}
            alt="About AA Applications Banner"
            style={{ width: '100%', height: '700px' }}
          />

          <div className="hero-content-1 hero-content-position" style={{ color: '#fff' }}>
            <h1 style={{ color: "#fff", fontSize: '48px' }}>THE TRAVELING</h1>


          </div>
        </div>
      </div>



      {/* Sticky Icon Slider */}
      <div>
        <div
          className="icon-slider-wrapper"
          style={{
            position: 'sticky',
            top: `${navbarHeight}px`,
            backgroundColor: '#def2f7',
            zIndex: 997,
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
            height: '100px',
            width: '100%'
          }}
        >
          <Slider {...settings}>


            <div style={{ textAlign: 'center' }}>
              <a
                className="filter"
                onClick={() => setSelectedIcon('RESIDENTAL_INTERIORS')}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: '33px',
                  cursor: 'pointer',
                }}
              >
                <FontAwesomeIcon icon={faPlane} style={{ marginBottom: '5px', fontSize: '24px' }} />
                <p>FLIGHT BOOKINGS</p>
              </a>
            </div>



            <div style={{ textAlign: 'center' }}>
              <a
                className="filter"
                onClick={() => setSelectedIcon('COMMERCIAL_INTERIORS')}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: '33px',
                  cursor: 'pointer',
                }}
              >
                <FontAwesomeIcon icon={faBuilding} style={{ marginBottom: '5px', fontSize: '24px' }} />
                <p>HOTEL BOOKING</p>
              </a>
            </div>
            <div style={{ textAlign: 'center' }}>
              <a
                className="filter"
                onClick={() => setSelectedIcon('HOSPITALITY_INTERIORS')}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: '33px',
                  cursor: 'pointer',
                }}
              >
                <FontAwesomeIcon icon={faHospital} style={{ marginBottom: '5px', fontSize: '24px' }} />
                <p>TOUR ACTIVITY BOOKINGS</p>
              </a>
            </div>
            <div style={{ textAlign: 'center' }}>
              <a
                className="filter"
                onClick={() => setSelectedIcon('SHOWCASE_INTERIORS')}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: '33px',
                  cursor: 'pointer',
                }}
              >
                <FontAwesomeIcon icon={faPassport} style={{ marginBottom: '5px', fontSize: '24px' }} />
                <p>VISA ASSISTANCE</p>
              </a>
            </div>
            <div style={{ textAlign: 'center' }}>
              <a
                className="filter"
                onClick={() => setSelectedIcon('OUTDOOR_INTERIORS')}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: '33px',
                  cursor: 'pointer',
                }}
              >
                <FontAwesomeIcon icon={faEye} style={{ marginBottom: '5px', fontSize: '24px' }} />
                <p>DESTINATION GUIDES</p>
              </a>
            </div>



          </Slider>
        </div>


        {/* Dynamic Content Section */}
        <div className="dynamic-content-section" style={{ padding: '20px' }}>
          {renderContent()}
        </div>
      </div>
    </div>



  );
};

export default WhatWeDo;
