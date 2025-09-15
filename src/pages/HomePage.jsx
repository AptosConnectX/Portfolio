import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import photo1 from '../assets/photo1.jpg';
import photo2 from '../assets/photo2.jpg';
import photo3 from '../assets/photo3.jpg';
import karusel1 from '../assets/karusel 1.png';
import karusel2 from '../assets/karusel 2.png';
import karusel3 from '../assets/karusel 3.png';
import karusel4 from '../assets/karusel 4.png';
import AptosTripLogo from '../assets/AptosTripLogo.png';
import danceVideo from '../assets/dance.mp4';
import workImage from '../assets/work.png';
import balerinaMp3 from '../assets/sounds/balerina.mp3';
import metallicMp3 from '../assets/sounds/metalic.mp3';
import gunMp3 from '../assets/sounds/gun.mp3';
import Header from '../components/Header';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const carouselRef = useRef(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;
  const slideWidth = 25; // 25% ширины .carousel-slides (100% / 4 слайда)

  const playMetallicSound = () => {
    const metallicAudio = new Audio(metallicMp3);
    metallicAudio.volume = 0.5;
    metallicAudio.play().catch(error => console.error('Звук заблокирован:', error));
  };

  const playGunSound = () => {
    const audio = new Audio(gunMp3);
    audio.volume = 0.5;
    audio.play().catch(error => console.error('Звук заблокирован:', error));
  };

  useEffect(() => {
    gsap.fromTo(
      '.photo',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2 }
    );
    gsap.fromTo(
      '.portfolio-invite',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, delay: 1 }
    );

    const aptosSectionElements = [
      '.background-image-second',
      '.aptos-text',
      '.aptos-carousel'
    ];
    aptosSectionElements.forEach((selector) => {
      gsap.fromTo(
        selector,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 3,
          scrollTrigger: {
            trigger: '.aptos-section',
            start: 'top 100%',
            end: 'top 10%',
            scrub: 2,
          }
        }
      );
    });

    gsap.fromTo(
      '.dance-section',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: '.dance-section',
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(
      '.work-section',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0, 
        duration: 1,
        scrollTrigger: {
          trigger: '.work-section',
          start: 'top 80%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const updateNav = () => {
      document.querySelectorAll('.carousel-nav button').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === currentSlide);
      });
    };

    console.log('Animating to slide:', currentSlide, 'x:', `-${currentSlide * slideWidth}%`);
    gsap.to(carouselRef.current, {
      x: `-${currentSlide * slideWidth}%`,
      duration: 1.5,
      ease: 'power2.inOut',
    });

    updateNav();
  }, [currentSlide]);

  useEffect(() => {
    const handleNavClick = (index) => {
      console.log('Nav clicked, switching to slide:', index);
      setCurrentSlide(index);
      playGunSound();
    };

    const handleArrowClick = (direction) => {
      setCurrentSlide((prev) => {
        const newSlide =
          direction === 'prev'
            ? (prev - 1 + totalSlides) % totalSlides
            : (prev + 1) % totalSlides;
        console.log('Arrow clicked, new slide:', newSlide);
        return newSlide;
      });
      playGunSound();
    };

    const handleNavHover = () => {
      playGunSound();
    };

    const navButtons = document.querySelectorAll('.carousel-nav button');
    const arrowButtons = document.querySelectorAll('.carousel-arrow');

    navButtons.forEach((button, index) => {
      const onClick = () => handleNavClick(index);
      button.addEventListener('click', onClick);
      button.addEventListener('mouseenter', handleNavHover);
      button._onClick = onClick; // Сохраняем для очистки
    });

    arrowButtons.forEach((button) => {
      const onClick = () =>
        handleArrowClick(button.classList.contains('carousel-arrow-prev') ? 'prev' : 'next');
      button.addEventListener('click', onClick);
      button._onClick = onClick; // Сохраняем для очистки
    });

    return () => {
      navButtons.forEach((button) => {
        if (button._onClick) {
          button.removeEventListener('click', button._onClick);
          button.removeEventListener('mouseenter', handleNavHover);
        }
      });
      arrowButtons.forEach((button) => {
        if (button._onClick) {
          button.removeEventListener('click', button._onClick);
        }
      });
    };
  }, [totalSlides]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.volume = 0.5;
      video.oncanplay = () => {
        setIsVideoLoaded(true);
        console.log('Видео готово к воспроизведению');
      };
      video.onerror = (e) => {
        console.error('Ошибка загрузки видео:', e);
        setIsVideoLoaded(false);
        alert('Ошибка загрузки видео. Пожалуйста, обновите страницу.');
      };
    }
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) {
      const audio = new Audio(balerinaMp3);
      audio.loop = true;
      audio.volume = 0.3;
      audioRef.current = audio;
    }
    if (isMusicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((error) => {
        console.log('Автозапуск музыки заблокирован браузером:', error);
      });
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  const handlePlayVideo = () => {
    const video = videoRef.current;
    if (video) {
      if (isMusicPlaying && audioRef.current) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      }
      video.muted = false;
      video.play().then(() => {
        setIsVideoPlaying(true);
        setShowCover(false);
        console.log('Видео запущено вручную');
      }).catch((error) => {
        console.error('Ошибка воспроизведения видео:', error);
        alert('Не удалось воспроизвести видео. Проверьте соединение или попробуйте снова.');
      });
    }
  };

  const handlePauseVideo = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      setIsVideoPlaying(false);
      console.log('Видео приостановлено вручную');
    }
  };

  const handleVideoClick = () => {
    if (isVideoPlaying) {
      handlePauseVideo();
    } else {
      handlePlayVideo();
    }
  };

  const openSite = () => {
    window.open('https://aptos-trip-main.vercel.app/', '_blank');
    const metallicAudio = new Audio(metallicMp3);
    metallicAudio.volume = 0.5;
    metallicAudio.play();
  };

  const handleSiteButtonHover = () => {
    playGunSound();
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center">
      <Header
        toggleMusic={toggleMusic}
        isMusicPlaying={isMusicPlaying}
        playMetallicSound={playMetallicSound}
        playGunSound={playGunSound}
      />
      <div className="first-section relative min-h-[90vh] w-full flex flex-col items-center pt-16">
        <div className="background-image" />
        <div className="flex flex-row items-center flex-wrap justify-center pt-[20vh]">
          <div className="photo-stack-container">
            <img src={photo1} alt="Photo 1" className="photo photo-1" />
            <img src={photo2} alt="Photo 2" className="photo photo-2" />
            <img src={photo3} alt="Photo 3" className="photo photo-3" />
          </div>
          <div className="text-container flex flex-col items-center">
            <h1 className="welcome-title">ДОБРО ПОЖАЛОВАТЬ В МИР</h1>
            <h1 className="name-title">ХУСНУЛЛИНА РИФКАТА</h1>
          </div>
        </div>
        <div className="portfolio-invite">
          <span className="arrows-left">&lt;&lt;&lt;</span>
          <span>Portfolio Ниже</span>
          <span className="arrows-right">&gt;&gt;&gt;</span>
        </div>
      </div>
      <div className="aptos-section relative min-h-[100vh] w-full flex flex-col items-center justify-center">
        <div className="background-image-second" />
        <div className="aptos-split w-full max-w-[90vw] h-full flex items-center gap-4">
          <div className="aptos-text w-1/2 p-4 h-full flex flex-col items-start justify-center">
            <img src={AptosTripLogo} alt="Aptos Trip Logo" className="aptos-logo w-full max-w-[45vw]" />
            <div className="aptos-description">
              <p>Погрузитесь в мир моего проекта Aptos Trip — вовлекающий в Aptos Ecosystem профессионально снятый контент про путешествия, привлекающий новую аудиторию пользователей в сеть.</p>
              <p>Нарисованная художником NFT коллекция вдохновленная скоростью самого быстрого блокчейна, с эксклюзивными привилегиями в ключевых проектах блокчейна Aptos.</p>
            </div>
          </div>
          <div className="aptos-carousel w-1/2 p-4 relative flex flex-col items-center justify-center">
            <button className="carousel-arrow carousel-arrow-prev">❮</button>
            <div className="carousel-slides relative w-full h-[40vh] overflow-hidden">
              <div className="carousel-track flex" style={{ width: `${totalSlides * 100}%` }} ref={carouselRef}>
                <div className="carousel-slide w-[25%] h-full flex-shrink-0 relative">
                  <img src={karusel1} alt="Slide 1" className="w-full h-full object-cover" />
                </div>
                <div className="carousel-slide w-[25%] h-full flex-shrink-0 relative">
                  <img src={karusel2} alt="Slide 2" className="w-full h-full object-cover" />
                </div>
                <div className="carousel-slide w-[25%] h-full flex-shrink-0 relative">
                  <img src={karusel3} alt="Slide 3" className="w-full h-full object-cover" />
                </div>
                <div className="carousel-slide w-[25%] h-full flex-shrink-0 relative">
                  <img src={karusel4} alt="Slide 4" className="w-full h-full object-cover" />
                  <button onClick={openSite} onMouseEnter={handleSiteButtonHover} className="carousel-site-button">Открыть сайт</button>
                </div>
              </div>
            </div>
            <button className="carousel-arrow carousel-arrow-next">❯</button>
            <div className="carousel-nav flex justify-center gap-2 mt-4 w-full">
              <button className={currentSlide === 0 ? 'active' : ''}>●</button>
              <button className={currentSlide === 1 ? 'active' : ''}>●</button>
              <button className={currentSlide === 2 ? 'active' : ''}>●</button>
              <button className={currentSlide === 3 ? 'active' : ''}>●</button>
            </div>
          </div>
        </div>
      </div>
      <div className="dance-section relative w-full min-h-[100vh] flex flex-col items-center">
        <div className="background-image-dance" />
        <div className="video-container">
          <video
            ref={videoRef}
            className="main-video"
            playsInline
            preload="auto"
            onClick={handleVideoClick}
          >
            <source src={danceVideo} type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
          {showCover && isVideoLoaded && (
            <button className="play-video-button" onClick={handlePlayVideo}>
              ▶
            </button>
          )}
          {!isVideoLoaded && (
            <div className="play-video-button" style={{ background: 'gray', cursor: 'default' }}>
              Загрузка...
            </div>
          )}
        </div>
      </div>
      <div className="work-section relative w-full min-h-[100vh] flex items-center justify-center">
        <div className="background-image-work" />
      </div>
    </div>
  );
};

export default HomePage;