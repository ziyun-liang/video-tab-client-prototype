const videoFeedData = [
  {
    videoSrc: "video1.mp4",
    description: "President Trump promoted unproven ties between vaccines, autism and Tylenol use by pregnant women and babies.",
    isAd: false
  },
  {
    videoSrc: "video2.mp4",
    description: "France and three other nations joined an international movement to recognize Palestinian sovereignty at a United Nations summit on Monday.",
    isAd: false
  },
  {
    videoSrc: "video3.mp4",
    description: "After making landfall in the northern Philippines, Typhoon Ragasa barreled toward southern China on Tuesday, prompting hundreds of flight cancellations, mass evacuations and the closure of Hong Kong's Disneyland and Macau's casinos. It is the most powerful storm in the world so far this year.",
    isAd: false
  },
  {
    videoSrc: "video4.mp4",
    description: "Charlie Kirk's memorial service on Sunday began with remembrances and anecdotes from friends before turning to politics and vows to crush enemies of his conservative movement.",
    isAd: false
  },
  {
    videoSrc: "video5.mp4",
    description: "NASA announced 10 new candidates to begin training as astronauts as part of a plan to send more astronauts to new space stations, the moon and maybe Mars.",
    isAd: false
  },
  {
    videoSrc: "ad.mp4",
    adMessage: "That's his name: Stitch! 💙 Lilo And Stitch is now playing in theaters!",
    adLogo: "disney-logo.png",
    adLabel: "AD",
    isAd: true
  },
  {
    videoSrc: "video6.mp4",
    description: "After years of struggle, waiting, dashed hopes, diplomatic pressure and hunger strikes, Alaa Abd El Fattah, Egypt's best-known political prisoner, was pardoned on Monday, according to a statement from the president.",
    isAd: false
  },
  {
    videoSrc: "video7.mp4",
    description: "In a new weekly series from the podcast \"The Opinions\" explores America's next story. In the first episode, Senator Elizabeth Warren argues that Democrats should have addressed the economic challenges facing working-class families long ago.",
    isAd: false
  },
  {
    videoSrc: "video8.mp4",
    description: "Palestinians in Gaza shared mixed views after several Western countries confirmed on Sunday that they formally recognize Palestinian statehood. Many fear that the recognition will remain largely symbolic as Israel tries to negate any possibility of establishing one on the ground.",
    isAd: false
  },
  {
    videoSrc: "video9.mp4",
    description: "On the latest edition of \"The Interview,\" Reese Witherspoon opened up about surviving a \"very punishing time for women,\" the anxiety of having her children followed by the paparazzi and what she's learned on her journey to becoming an entertainment-industry powerhouse.",
    isAd: false
  },
  {
    videoSrc: "video10.mp4",
    description: "Our chief fashion critic Vanessa Friedman recaps this year's New York Fashion Week in 30 seconds with reporter Dodai Stewart.",
    isAd: false
  },
  {
    videoSrc: "ad2.mp4",
    adMessage: "Take your images into the stratosphere with Image 2 Video in Gemini 🪐✨",
    adLogo: "disney-logo.png",
    adLabel: "AD",
    isAd: true
  },
  {
    videoSrc: "video11.mp4",
    description: "Sheikh Tahnoon bin Zayed Al Nahyan of the UAE secured a tentative A.I. chip deal with the U.S. His company also struck a $2 billion deal with President Trump's crypto start-up.",
    isAd: false
  },
  {
    videoSrc: "video12.mp4",
    description: "\"Boneless\" couches composed of only foam and fabric have been going viral on social media for their affordability and easy set up. Are they an ingenious alternative? Or more of a beanbag in a business suit? We tested two to see how they would compare with a more traditional sofa.",
    isAd: false
  },
  {
    videoSrc: "video13.mp4",
    description: "Twenty years ago, Alinea electrified Chicago dining. Does it still matter? Ligaya Mishan, a chief restaurant critic for The New York Times, went to find out.",
    isAd: false
  }
];

function renderVideoFeed() {
  const feed = document.getElementById('videoFeed');
  feed.innerHTML = videoFeedData.map((item, idx) => {
    const playOverlay = `
      <div class="video-play-overlay hidden">
        <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="36" cy="36" r="36" fill="#000" fill-opacity="0.18"/>
          <g transform="translate(26, 20)">
            <path d="M27 14.2679C28.3333 15.0377 28.3333 16.9623 27 17.7321L3 31.5885C1.66667 32.3583 -1.54721e-06 31.396 -1.47991e-06 29.8564L-2.68545e-07 2.14359C-2.01247e-07 0.603992 1.66667 -0.35826 3 0.411541L27 14.2679Z" fill="#fff" fill-opacity="0.5"/>
          </g>
        </svg>
      </div>
    `;
    if (item.isAd) {
      return `
        <div class="video-container ad-video hidden-on-load">
          <video data-src="${item.videoSrc}" loop muted playsinline preload="metadata"></video>
          ${playOverlay}
          <button class="sound-toggle" aria-label="Toggle sound">
            <span class="icon-muted"></span>
          </button>
          <div class="video-info ad-info">
            <div class="ad-label">AD</div>
            <div class="ad-brand">${item.videoSrc === 'ad.mp4' ? 'DISNEY' : 'GOOGLE'}</div>
            <p>${item.adMessage}</p>
            <button class="ad-cta">${item.videoSrc === 'ad.mp4' ? 'Buy Tickets' : 'Learn More'}</button>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="video-container">
          <video data-src="${item.videoSrc}" loop muted playsinline preload="metadata"></video>
          ${playOverlay}
          <button class="sound-toggle editorial-sound-toggle" aria-label="Toggle sound">
            <span class="icon-muted"></span>
          </button>
          <button class="share-toggle" aria-label="Share video">
            <svg width="45" height="45" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="#121212" fill-opacity="0.6"/>
              <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#424242"/>
              <path d="M16.007 18.42C15.669 18.42 15.39 18.127 15.39 17.777V10.752L15.436 9.711L15.026 10.228L14.104 11.268C14.0521 11.3278 13.9878 11.3756 13.9157 11.4083C13.8435 11.4409 13.7652 11.4575 13.686 11.457C13.6127 11.4581 13.5399 11.4444 13.4721 11.4165C13.4043 11.3887 13.3428 11.3474 13.2914 11.2952C13.24 11.2429 13.1997 11.1808 13.173 11.1125C13.1463 11.0443 13.1337 10.9713 13.136 10.898C13.136 10.724 13.196 10.598 13.308 10.479L15.536 8.223C15.695 8.056 15.848 8 16.006 8C16.172 8 16.318 8.056 16.477 8.223L18.705 10.479C18.7619 10.5331 18.8072 10.5982 18.838 10.6705C18.8688 10.7427 18.8844 10.8205 18.884 10.899C18.8855 10.9726 18.8721 11.0457 18.8447 11.1141C18.8172 11.1824 18.7763 11.2444 18.7242 11.2965C18.6722 11.3486 18.6102 11.3897 18.542 11.4173C18.4737 11.4449 18.4006 11.4584 18.327 11.457C18.2479 11.4569 18.1698 11.4399 18.0977 11.4074C18.0257 11.3748 17.9613 11.3273 17.909 11.268L16.988 10.228L16.577 9.718L16.63 10.752V17.777C16.63 18.127 16.351 18.42 16.007 18.42V18.42ZM12.18 24C10.75 24 10 23.218 10 21.723V14.858C10 13.357 10.75 12.581 12.181 12.581H13.991V13.971H12.267C11.657 13.971 11.319 14.306 11.319 14.977V21.597C11.319 22.268 11.657 22.603 12.267 22.603H19.733C20.336 22.603 20.681 22.268 20.681 21.598V14.977C20.681 14.307 20.336 13.971 19.733 13.971H18.029V12.581H19.819C21.257 12.581 22 13.364 22 14.858V21.723C22 23.218 21.257 24 19.819 24H12.18Z" fill="#F8F8F8"/>
            </svg>
          </button>
          <div class="video-info">
            ${item.title ? `<h3>${item.title}</h3>` : ''}
            <p>${item.description}</p>
          </div>
        </div>
      `;
    }
  }).join('') + '<div class="ad-countdown"></div>';
}

// Lazy load videos using Intersection Observer
function setupVideoLazyLoading() {
  const videos = document.querySelectorAll('video[data-src]');
  const config = {
    root: null,
    rootMargin: '200px',
    threshold: 0.01
  };
  const onIntersection = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const video = entry.target;
        if (!video.src) {
          video.src = video.getAttribute('data-src');
          // Always try to play if in view, no bounding box check
          video.play().catch(() => {});
        }
        observer.unobserve(video);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersection, config);
  videos.forEach(video => observer.observe(video));
}

document.addEventListener('DOMContentLoaded', () => {
    // Prevent browser from restoring scroll position
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);

    renderVideoFeed();
    setupVideoLazyLoading();

    // Now query containers and set up all logic
    const containers = Array.from(document.querySelectorAll('.video-container'));
    const adContainer = document.querySelector('.ad-video');
    const adIndex = containers.indexOf(adContainer);
    let currentIndex = 0;
    let isAnimating = false;
    let globalMuted = true;
    const allVideos = containers.map(c => c.querySelector('video'));
    const allIcons = Array.from(document.querySelectorAll('.sound-toggle span'));

    // Always start on the first video
    function setToFirstVideo() {
        currentIndex = 0;
        containers.forEach((c, i) => {
            c.style.transform = `translateY(${(i - currentIndex) * 100}%)`;
        });
        // No special handling needed for ad video anymore
    }
    function forceFirstVideo() {
        window.scrollTo(0, 0);
        setToFirstVideo();
    }
    // On DOMContentLoaded and pageshow, repeatedly reset for 500ms
    function robustFirstVideoReset() {
        let tries = 0;
        const maxTries = 10;
        function tryReset() {
            forceFirstVideo();
            tries++;
            if (tries < maxTries) {
                setTimeout(tryReset, 50);
            } else {
                // Reveal all videos after reset
                containers.forEach(c => c.classList.remove('hidden-on-load'));
                // No special ad handling needed anymore
            }
        }
        tryReset();
    }
    document.addEventListener('DOMContentLoaded', robustFirstVideoReset);
    window.addEventListener('pageshow', robustFirstVideoReset);

    // Set up absolute positioning for all containers
    containers.forEach((c, i) => {
        c.style.position = 'absolute';
        c.style.top = '0';
        c.style.left = '0';
        c.style.width = '100%';
        c.style.height = '100%';
        c.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
        c.style.transform = `translateY(${i * 100}%)`;
        c.style.zIndex = containers.length - i;
    });


    // Paging swipe logic
    let touchStartY = 0;
    let touchMoved = false;
    let gestureHandled = false;
    document.body.addEventListener('touchstart', (e) => {
        if (isAnimating) return;
        touchStartY = e.touches[0].clientY;
        touchMoved = false;
        gestureHandled = false;
    }, { passive: true });
    document.body.addEventListener('touchmove', (e) => {
        if (isAnimating) return;
        touchMoved = true;
    }, { passive: true });
    document.body.addEventListener('touchend', (e) => {
        if (isAnimating || gestureHandled) return;
        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY - touchEndY;
        // Since we removed ad lock, this check is no longer needed
        // Distinguish between tap and swipe
        if (Math.abs(diff) < 10) {
            // Tap: pause/play
            const container = document.elementFromPoint(e.changedTouches[0].clientX, e.changedTouches[0].clientY)?.closest('.video-container');
            if (container) handleTapPause({ ...e, currentTarget: container });
            gestureHandled = true;
            return;
        } else if (Math.abs(diff) > 40) {
            // Swipe: scroll
            isAnimating = true;
            if (diff > 0 && currentIndex < containers.length - 1) {
                goToIndex(currentIndex + 1);
            } else if (diff < 0 && currentIndex > 0) {
                goToIndex(currentIndex - 1);
            } else {
                isAnimating = false;
            }
            gestureHandled = true;
            return;
        }
        // Otherwise, do nothing
        touchMoved = false;
        gestureHandled = true;
    }, { passive: false });

    // Mouse wheel support for desktop testing
    let wheelTimeout = null;
    document.body.addEventListener('wheel', (e) => {
        if (isAnimating) return;
        // Since we removed ad lock, this check is no longer needed
        clearTimeout(wheelTimeout);
        isAnimating = true;
        if (e.deltaY > 30 && currentIndex < containers.length - 1) {
            goToIndex(currentIndex + 1);
        } else if (e.deltaY < -30 && currentIndex > 0) {
            goToIndex(currentIndex - 1);
        } else {
            isAnimating = false;
        }
        wheelTimeout = setTimeout(() => {
            isAnimating = false;
        }, 400);
    }, { passive: false });

    function goToIndex(index) {
        // Only allow one video per gesture
        if (Math.abs(index - currentIndex) > 1) {
            index = currentIndex + (index > currentIndex ? 1 : -1);
        }
        
        // Clear manual pause state for the video we're navigating to
        // This ensures videos auto-play when scrolled back into view via swipe/scroll
        const targetContainer = containers[index];
        if (targetContainer) {
            const targetVideo = targetContainer.querySelector('video');
            if (targetVideo) {
                // Clear manual pause state when navigating via swipe/scroll
                // The intersection observer will handle auto-play
                manualPauseMap.delete(targetVideo);
            }
        }
        
        // Always allow scrolling back to previous videos
        if (index < currentIndex) {
            currentIndex = index;
            containers.forEach((c, i) => {
                c.style.transform = `translateY(${(i - currentIndex) * 100}%)`;
            });
            setTimeout(() => {
                isAnimating = false;
            }, 400);
            // No special handling needed for ad video anymore
            return;
        }
        // Forwards navigation
        currentIndex = index;
        containers.forEach((c, i) => {
            c.style.transform = `translateY(${(i - currentIndex) * 100}%)`;
        });
        setTimeout(() => {
            isAnimating = false;
        }, 400);
        // No special handling needed for ad video anymore
    }

    // Ad lock logic - removed 5s countdown, allow immediate swiping
    function lockAdSwipe() {
        // No longer lock the ad - users can swipe immediately
        const countdownDiv = document.querySelector('.ad-countdown');
        countdownDiv.style.display = 'none';
    }

    // Sound toggle logic
    function updateAllIconsAndVideos() {
        allVideos.forEach(video => {
            video.muted = globalMuted;
        });
        allIcons.forEach(icon => {
            icon.classList.remove('icon-muted', 'icon-sound');
            if (globalMuted) {
                icon.classList.add('icon-muted');
            } else {
                icon.classList.add('icon-sound');
            }
        });
    }

    document.querySelectorAll('.sound-toggle').forEach((btn, idx) => {
        // Set initial icon state globally
        updateAllIconsAndVideos();
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            globalMuted = !globalMuted;
            updateAllIconsAndVideos();
        });
    });

    // Add CTA button click handlers
    document.querySelectorAll('.ad-cta').forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            // Find the corresponding ad container to determine which ad this is
            const adContainer = btn.closest('.video-container');
            const video = adContainer.querySelector('video');
            const videoSrc = video.getAttribute('data-src');
            
            if (videoSrc === 'ad.mp4') {
                window.open('https://movies.disney.com/lilo-and-stitch-2025', '_blank');
            } else if (videoSrc === 'ad2.mp4') {
                window.open('https://gemini.google.com/app', '_blank');
            }
        });
    });

    // --- Tap-to-pause/resume logic ---
    const manualPauseMap = new WeakMap();
    function handleTapPause(e) {
        if (e.type === 'click' && 'ontouchstart' in window) {
            return;
        }
        if (e.type === 'click' && e.button !== undefined && e.button !== 0) return;
        const container = e.currentTarget;
        const video = container.querySelector('video');
        const playOverlay = container.querySelector('.video-play-overlay');
        if (e.target.closest('.sound-toggle') || e.target.closest('.ad-cta')) {
            return;
        }
        const isPausedByTap = manualPauseMap.get(video) || false;
        if (!isPausedByTap) {
            manualPauseMap.set(video, true);
            video.pause();
            if (playOverlay) playOverlay.classList.remove('hidden');
            if (e.type === 'touchend') e.preventDefault();
        } else {
            manualPauseMap.set(video, false);
            video.play().catch(() => {});
            if (playOverlay) playOverlay.classList.add('hidden');
            if (e.type === 'touchend') e.preventDefault();
        }
    }
    containers.forEach(container => {
        container.addEventListener('click', handleTapPause);
        container.addEventListener('touchend', handleTapPause);
    });
    // Update observer to respect manualPauseMap and always play when in view
    const observer = new window.IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            const isPausedByTap = manualPauseMap.get(video) || false;
            // Find the overlay in the container
            const container = video.closest('.video-container');
            const playOverlay = container ? container.querySelector('.video-play-overlay') : null;
            if (entry.isIntersecting) {
                if (!isPausedByTap) {
                    video.play().catch(() => {});
                    if (playOverlay) playOverlay.classList.add('hidden');
                }
            } else {
                // When video goes out of view, pause it but DON'T mark it as manually paused
                // This ensures it will auto-play when scrolled back into view
                video.pause();
                // Don't set manualPauseMap here - only tap gestures should set manual pause
            }
        });
    }, {
        threshold: 0.7
    });
    containers.forEach(container => {
        const video = container.querySelector('video');
        observer.observe(video);
    });

    // No longer need ad-specific intersection observer

    // No special handling needed when starting on ad video
}); 