import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import './App.css';

const App = () => {
  const [appState, setAppState] = useState('login'); 
  const [role, setRole] = useState(null); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  const [isAngry, setIsAngry] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState({ top: '60%', left: '60%' });
  const [touchCount, setTouchCount] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  const [prankTriggered, setPrankTriggered] = useState(false);
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentGallery, setCurrentGallery] = useState([]);
  const [galleryType, setGalleryType] = useState('story'); 
  const [autoplayDelay, setAutoplayDelay] = useState(5000); 
  
  // NEW: Tracks which album is open so the prank knows which song to play!
  const [activeAlbumId, setActiveAlbumId] = useState(1); 

  const audioRef = useRef(null);
  const swiperRef = useRef(null);

  // --- 1. DATA CONFIGURATION ---
  
  // NEW: The Music Router!
  const albumMusic = {
    1: "/music/about-us.mp3",
    2: "/music/her-pics.mp3",
    3: "/music/her-vids.mp3"
  };

  const herPhotosList = [
    "IMG_20240501_213845.jpg", "IMG_20250331_184448.jpg", "IMG_20250702_141315.jpg",
    "IMG_20250702_141823.jpg", "Messenger_creation_7037787445490088817.jpeg",
    "Messenger_creation_D3A71A74-F04B-4FF1-8501-0C65EADA51E3.jpeg", "p1.jpg", 
    "p2.jpg", "p3.jpg", "p4.jpeg", "p5.jpeg", "p6.jpeg", "p7.jpeg",
    "received_1011959926450107.jpeg", "received_1033121768300369.jpeg",
    "received_1174218001089890.jpeg", "received_1183480903996317.jpeg",
    "received_1194009539022511.jpeg", "received_1200489608919696.jpeg",
    "received_1208106283973146.jpeg", "received_1211109392860387.jpeg",
    "received_1227972878622386.jpeg", "received_1309619837552780.jpeg",
    "received_1349624069125457.jpeg", "received_1387677066493317.jpeg",
    "received_1448404609425808.jpeg", "received_1460023992363952.jpeg",
    "received_1464755415165585.jpeg", "received_1503887940557737.jpeg",
    "received_1511289712711493.jpeg", "received_1521681744991718.jpeg",
    "received_155586497397998.jpeg", "received_1558770784701308.jpeg",
    "received_1559843665244946.jpeg", "received_1582765399673274.jpeg",
    "received_1773669079810423.jpeg", "received_1792233324577611.jpeg",
    "received_180326814763216.jpeg", "received_1893481357790305.jpeg",
    "received_1973052639909915.jpeg", "received_2047801905739189.jpeg",
    "received_2105876476450453.jpeg", "received_2134547156921696.jpeg",
    "received_232272829262967.jpeg", "received_25574397232255913.jpeg",
    "received_25738522672457322.jpeg", "received_3100934906711588.jpeg",
    "received_317567911310448.jpeg", "received_3909931919221049.jpeg",
    "received_4024832901070611.jpeg", "received_422730920373862.jpeg",
    "received_459772453333226.jpeg", "received_495453782905232.jpeg",
    "received_501698428838668.jpeg", "received_5682010371924696.jpeg",
    "received_599441926439194.jpeg", "received_649337707115471.jpeg",
    "received_670243711625801.jpeg", "received_817627013643886.jpeg",
    "received_854721513172846.jpeg", "received_882060191248521.jpeg",
    "received_898360706294534.jpeg", "received_902819516035450.jpeg",
    "received_925388260140069.jpeg", "received_926694209775970.jpeg",
    "received_942073010776634.jpeg", "received_987653513018254.jpeg",
    "received_999161161763517.jpeg", "Messenger_creation_FB4BF615-CC6E-4CBD-9B59-DDDB824D76C8.mp4"
  ];
  
  const herVideosList = [
    { name: "Messenger_creation_003D8078-AE81-4286-A262-E05C26AB462E.mp4", thumb: "thumb1.jpg", bg: "bg1.jpg" },
    { name: "Messenger_creation_30B0265E-CFAD-4231-8BD6-18BDF34FA183.mp4", thumb: "thumb2.jpg", bg: "bg2.jpg" },
    { name: "Messenger_creation_475C04C6-EB75-403C-8C4B-8057F16AE326.mp4", thumb: "thumb3.jpg", bg: "bg3.jpg" },
    { name: "Messenger_creation_C5487E55-6295-49DB-9866-22B2EB12D215.mp4", thumb: "thumb4.jpg", bg: "bg4.jpg" },
    { name: "Messenger_creation_FED2D237-DC64-4A74-8D5E-247EFDAF9A14.mp4", thumb: "thumb5.jpg", bg: "bg5.jpg" },
    { name: "received_1243689107193395.mp4", thumb: "thumb6.jpg", bg: "bg6.jpg" },
    { name: "received_1272601121449166.mp4", thumb: "thumb7.jpg", bg: "bg7.jpg" },
    { name: "received_1486535746135486.mp4", thumb: "thumb8.jpg", bg: "bg8.jpg" },
    { name: "received_1658458551996777.mp4", thumb: "thumb9.jpg", bg: "bg9.jpg" },
    { name: "received_2403805393394963.mp4", thumb: "thumb10.jpg", bg: "bg10.jpg" },
    { name: "received_26581311964799616.mp4", thumb: "thumb11.jpg", bg: "bg11.jpg" },
    { name: "received_914055884294606.mp4", thumb: "thumb12.jpg", bg: "bg12.jpg" }
  ];
  
  const aboutUsSilentList = [
    "IMG_20240101_192953_0733.jpg", "received_1277521972800005.jpeg", "received_1625027854579185.jpeg",
    "received_1862497764086559.jpeg", "received_280936254732100.jpeg", "received_3235649980098546.jpeg",
    "us1.jpg", "us10.jpg", "us11.jpg", "us12.jpg", "us13.jpg", "us14.jpg", "us15.jpg", "us16.jpg",
    "us17.jpg", "us18.jpg", "us19.jpg", "us2.jpg", "us20.jpeg", "us21.jpeg", "us23.jpeg", "us24.jpeg",
    "us3.jpg", "us4.jpg", "us6.jpg", "us7.jpg", "us8.jpg", "us9.jpg"
  ];

  const albumData = {
    // 1. About Us
    1: [
      { id: 11, type: 'image', date: "Our First Picture", src: "/AboutUs/message5.jpeg", text: "This time, I admire your courage to take a picture with someone you just recently liked. I do never have the courage like yours maong hesitant ko atong una, but what pushes me to have that picture is your dedication and courage to have the picture. Thank you babu for pushing this relationship to thrive. I may never repay your genuine love towards me, but I will work hard in silence to provide your wants. Thank you for saving and keeping on relationship babu. I know you are fragile but still pushes through what we'd started. I really love you, my baby Angel" },
      { id: 12, type: 'image', date: "Our Memorable Date", src: "/AboutUs/message2.jpg", text: "I think, this was the most memorable date nato. Gibadlong ta and naglinog pajud HAHAHA. Dili jud ko kalimot ato kay ngano kita ray badlungon na daghan man sad nagpaduding sa pikas. Grabe jud kakulba ko ato abi nako i call out nata and i ban sa ilang mall, may gani naglinog para masagol ta sa uban na nagkaratol. Pero I didn't regret taking those pictures with you can mao jud ato pinaka nindot na pictures together, and I am so happy taking it with you maski pa dili ko sanay, pero I did my best to have the best output we wanted. " },
      { id: 13, type: 'image', date: "Little Moments", src: "/AboutUs/message1.jpeg", text: "This is the moment na unexpected jud kaayo ang pag adto nimo. Mao gani wala jud ko nag tell nimo sa unsa oras kay maulaw ko sa ako special dance moment, pero thankful gihapon ko kay niadto jud ka and nangita way na maka tan aw maski gikan ka sa klase. Hopeful that someday, we can dance together within our comfort. And hoping na, if maka dance ta, let's make it as if it was our moment, kanang dili mag mind sa uban kay wish jud nako maka dance ka, pero ikaw sige raka reklamo. Someday, maisasayaw kita <3" },
      { id: 14, type: 'image', date: "Through it All", src: "/AboutUs/message4.jpg", text: "Di jud ko kalimot ani uy HAHAHA, hubog ko and grabe jud imo pag uyon uyon sako, maski delikado ato gihimo kay tapad ra ang uban natulog pero wala jud ka nagpapugong and I really like it HAHA. First laag  ko sad ni na layo and uban ka, tapos wala pajud ko pananghid. I really have fun during this time, I met your friends, and thankful na accepted sad ko maski dili kaayo ko makihalubilo sa ilaha. You never leave me alone jud, and naningkamot jud ka na makastorya and makaila nako sila. Thank you baby!" },
      { id: 15, type: 'image', date: "Treasured Times", src: "/AboutUs/message3.jpeg", text: "I really treasured this moment kay kani atong first date outside Davao, and first date na ligo ug dagat. Maski man dami jud ka arte ato na day no kay bagong rebond lagi daw, imbis gusto ko maligo na uban ka, wala ko nalang nahumol ug tarong ako tibuok lawas kay ana ka na mabasa imong buhok HAHA. But still happy kay naka outing jud ta and hopeful na masundan pa without minding again the expenses. I promise that in the future, there will be more hangouts, out of country trips, and more adventures to come. I love you dami dami, my love" },
      ...aboutUsSilentList.map((fileName, i) => ({ id: 16 + i, type: 'image', src: `/AboutUs/${fileName}`, text: "" }))
    ],

    // 2. Her Pictures 
    2: herPhotosList.map((fileName, i) => ({ 
        id: 200 + i, type: fileName.endsWith('.mp4') ? 'video' : 'image', src: `/HerPhotos/${fileName}`, text: "" 
    })),

    // 3. Her Videos
    3: herVideosList.map((fileObj, i) => ({ 
        id: 300 + i, type: 'video', src: `/HerVideos/${fileObj.name}`, 
        poster: `/thumbnails/${fileObj.thumb}`, 
        bg: fileObj.bg ? `/backgrounds/${fileObj.bg}` : `/thumbnails/${fileObj.thumb}`, text: "" 
    }))
  };

  // --- 2. LOGIC ---

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@bastes.com' && password === 'admin123') { 
        setRole('admin'); setAppState('albums'); 
    }
    else if (email === 'angelnebit2@gmail.com' && password === 'iloveyou') { 
        setRole('viewer'); setAppState('albums'); 
    }
    else { setLoginError(true); }
  };

  // NEW: Dynamic Music Player
  const playMusic = (srcPath) => {
    if (audioRef.current) {
      // Only reload if the song is actually changing
      if (srcPath && !audioRef.current.src.includes(srcPath)) {
        audioRef.current.src = srcPath;
        audioRef.current.load();
      }
      audioRef.current.play().catch(e => console.log("Audio requires interaction first:", e));
    }
  };

  const handleAlbumClick = (id, type) => {
    setCurrentGallery(albumData[id]);
    setGalleryType(type);
    setActiveAlbumId(id); // Remember which album was clicked
    
    setActiveIndex(0); 
    setScrollProgress(0);
    
    if (!prankTriggered) { 
        setPrankTriggered(true); 
        setAppState('prank'); 
    } else { 
        setAppState('carousel'); 
        playMusic(albumMusic[id]); // Play the correct song instantly
    }
  };

  const handleSlideChange = (swiper) => {
    const newIndex = swiper.realIndex;
    setActiveIndex(newIndex);
    setScrollProgress(0);
  };

  const handleVideoLoadedMetadata = (e) => {
    const duration = e.target.duration;
    if (duration && duration > 0) {
      setAutoplayDelay(duration * 1000);
    }
  };

  const handleNoTouch = (e) => {
    e.preventDefault(); 
    const newTop = Math.floor(Math.random() * 70) + 15; 
    const newLeft = Math.floor(Math.random() * 60) + 10; 
    setNoBtnPos({ top: `${newTop}%`, left: `${newLeft}%` });
    setTouchCount(prev => prev + 1);
    if (touchCount >= 2) { setIsAngry(true); setTimeout(() => setIsAngry(false), 3000); }
  };

  // NEW: Music Pauses when going back to the menu!
  const handleBack = () => {
    if (appState === 'prank' || appState === 'carousel') {
        setAppState('albums');
        if (audioRef.current) {
            audioRef.current.pause(); 
        }
    }
  };

  // --- AUTOPLAY OVERRIDES FOR THE MESSAGE BOX ---
  const handlePauseAutoplay = () => {
    if (swiperRef.current?.swiper?.autoplay) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleResumeAutoplay = () => {
    if (swiperRef.current?.swiper?.autoplay) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  return (
    <div className={`app-container ${isAngry ? 'angry-mode' : 'chill-mode'} ${darkMode ? 'dark-mode' : ''}`}>
      {/* Audio tag is now dynamically controlled by playMusic() */}
      <audio ref={audioRef} loop></audio>
      
      {appState !== 'login' && (
        <button className="dark-mode-toggle-fixed" onClick={() => setDarkMode(!darkMode)}>{darkMode ? '☀️' : '🌙'}</button>
      )}

      {(appState === 'prank' || appState === 'carousel') && (
        <button className="back-button" onClick={handleBack}>←</button>
      )}

      {/* Screen 0: Login */}
      {appState === 'login' && (
        <div className="login-screen">
          <div className="glass-card login-card">
            <h2>HAPPY BIRTHDAY, MY BABY ANGEL ✨</h2>
            <p>Please log in to see our memories.</p>
            <form onSubmit={handleLogin} className="login-form">
              <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
              <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
              {loginError && <p className="error-text">Incorrect credentials!</p>}
              <button type="submit" className="btn yes-btn login-btn">Sign In</button>
            </form>
          </div>
        </div>
      )}

      {/* Screen 1: Albums */}
      {appState === 'albums' && (
        <div className="album-screen">
          <div className="album-header"><h1 className="header-main-title">Albums</h1></div>
          <div className="album-content">
            <div className="section-header"><h2>Recently</h2></div>
            
            {/* ABOUT US COVER */}
            <div className="album-card" onClick={() => handleAlbumClick(1, 'story')}>
              <img src="/AboutUs/message5.jpeg" alt="About Us" />
              <div className="album-overlay"><h3>About Us</h3><p>Our Story</p></div>
              <div className="favorite-icon">🤍</div>
            </div>
            
            <div className="section-header" style={{marginTop:'30px'}}><h2>Gallery</h2></div>
            <div className="album-list">
                
                {/* HER PICTURES COVER */}
                <div className="album-card" onClick={() => handleAlbumClick(2, 'slideshow')}>
                  <img src="/HerPhotos/IMG_20240501_213845.jpg" alt="Her Pictures" />
                  <div className="album-overlay"><h3>Her Pictures</h3><p>Beautiful Moments</p></div>
                </div>
                
                {/* HER VIDEOS COVER */}
                <div className="album-card" onClick={() => handleAlbumClick(3, 'slideshow')}>
                  <video src={`/HerVideos/${herVideosList[0].name}`} autoPlay muted loop playsInline className="album-video-cover" />
                  <div className="album-overlay"><h3>Her Videos</h3><p>Moving Memories</p></div>
                </div>
                
            </div>
          </div>
        </div>
      )}

      {/* Screen 2: Prank */}
      {appState === 'prank' && (
        <div className="question-screen">
          <div className="app-bg-pattern"></div>
          <div className="glass-card">
            <h1 className="question-text">{isAngry ? "Excuse me?! Try again. 🤨" : "Hold up! Do you love me? 🥺"}</h1>
            {/* NEW: Plays the correct album music when she clicks Yes! */}
            <button className="btn yes-btn" onClick={()=>{
                setAppState('carousel'); 
                playMusic(albumMusic[activeAlbumId]);
            }}>Yes! ❤️</button>
            <button className="btn no-btn" onTouchStart={handleNoTouch} onMouseEnter={handleNoTouch} style={{position:'absolute', top:noBtnPos.top, left:noBtnPos.left}}>No 🙅‍♀️</button>
          </div>
        </div>
      )}

      {/* Screen 3: Viewer */}
      {appState === 'carousel' && (
        <div className="spotify-viewer-screen">
          <div className="dynamic-blur-bg" style={{ backgroundImage: `url(${currentGallery[activeIndex]?.bg || currentGallery[activeIndex]?.src})` }}></div>
          
          {/* Blurred video background for video content */}
          {currentGallery[activeIndex]?.type === 'video' && (
            <video 
              src={currentGallery[activeIndex].src} 
              autoPlay muted loop playsInline 
              className="blurred-video-bg"
              onLoadedMetadata={handleVideoLoadedMetadata}
            />
          )}
          
          <div className="carousel-fixed-wrapper" style={{ 
            height: (!currentGallery[activeIndex]?.text) ? '80vh' : '55vh',
            opacity: 1 - scrollProgress * 0.5 
          }}>
            <div className="viewer-header">
              <h2 key={activeIndex} className="header-dynamic-title">{currentGallery[activeIndex]?.date || ""}</h2>
            </div>
            <Swiper 
                ref={swiperRef}
                effect={'coverflow'} 
                centeredSlides={true} 
                slidesPerView={'auto'} 
                loop={true} 
                autoplay={(galleryType === 'slideshow' || galleryType === 'story') ? { 
                  delay: currentGallery[activeIndex]?.type === 'video' ? autoplayDelay : 5000, 
                  disableOnInteraction: false 
                } : false}
                onSlideChange={handleSlideChange} 
                modules={[EffectCoverflow, Autoplay]} 
                className="mySwiper"
            >
              {currentGallery.map((m) => (
                <SwiperSlide key={m.id}>
                  <div className="clean-memory-card">
                    <div className="media-frame">
                      {m.type === 'video' ? (
                        <video 
                          src={m.src} poster={m.poster} 
                          autoPlay loop muted playsInline 
                          className="gallery-media"
                          onLoadedMetadata={handleVideoLoadedMetadata}
                        />
                      ) : (
                        <img src={m.src} alt="Memory" className="gallery-media" />
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className={`message-container-fixed ${!currentGallery[activeIndex]?.text ? 'hidden' : ''}`}>
            <div className="fade-top-mask"></div>
            
            <div 
              className="message-scroll-area" 
              onScroll={(e) => setScrollProgress(Math.min(e.target.scrollTop/100, 1))}
              onTouchStart={handlePauseAutoplay}
              onTouchEnd={handleResumeAutoplay}
              onMouseDown={handlePauseAutoplay}
              onMouseUp={handleResumeAutoplay}
              onMouseLeave={handleResumeAutoplay}
            >
              <p className="long-message">{currentGallery[activeIndex]?.text || ''}</p>
              <div className="bottom-spacing"></div>
            </div>
            
            <div className="fade-bottom-mask"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;