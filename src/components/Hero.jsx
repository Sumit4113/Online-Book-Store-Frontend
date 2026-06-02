import React, { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../style/Hero.css"
import { useNavigate } from "react-router-dom";

export default function Hero() {


  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      title: 'New Arrivals',
      subtitle: 'Discover the latest bestsellers and newest releases',
      image: '/Books1.jpg',
      link: '/newArrivals'
    },
    // {
    //   id: 2,
    //   title: 'Fantasy Adventures',
    //   subtitle: 'Explore magical worlds and epic journeys',
    //   image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&h=600&fit=crop',
    // },
    {
      id: 3,
      title: 'Mystery & Thriller',
      subtitle: 'Uncover secrets in gripping page-turners',
      image: '/Book3.jpg',
    },
    {
      id: 4,
      title: 'Primium Subscription ',
      subtitle: 'Get Subscription to unlock Full Features',
      image: '/Book2.jpg',
      link: '/primiumsubs'
    },
  ]

  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoPlay, slides.length]);


  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
    setAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
    setAutoPlay(false)
  }


  return (

    <div className="slider">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === current ? 'active' : ''}`}
          onMouseEnter={() => setAutoPlay(false)}
          onMouseLeave={() => setAutoPlay(true)}
        >
          <div
            className="slide-bg"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="overlay"></div>
          </div>

          <div className="content">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
            <button
              className="btn"
              onClick={() => slide.link && navigate(slide.link)}
            >
              Explore Now
            </button>
          </div>
        </div>
      ))}

      <button className="navBtn left" onClick={prevSlide}>
        <ChevronLeft size={28} />
      </button>

      <button className="navBtn right" onClick={nextSlide}>
        <ChevronRight size={28} />
      </button>

      <div className="dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>



    </div>



  )

}