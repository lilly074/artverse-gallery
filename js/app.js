/**
 * ARTVERSE — VIRTUAL MODERN ART MUSEUM
 * Core JavaScript Interactivity & Dynamic Curation System
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. ARTWORKS DATABASE (DATABANK FOR LIGHTBOX, MOODS, FAVORITES)
     ========================================================================== */
  const ARTWORKS = {
    'art-1': {
      id: 'art-1',
      title: 'Cosmic Resonance',
      artist: 'Elena Rostova',
      year: 2025,
      category: 'Abstract',
      image: 'assets/images/art_abstract_1.jpg',
      mood: ['Thoughtful', 'Calm'],
      story: 'Cosmic Resonance captures the silent, primordial expansion of the universe. Rostova combines raw obsidian pigments with hand-hammered 24k gold leaf, creating a physical contrast between dark matter and celestial radiance.',
      medium: 'Obsidian Pigment & 24k Gold Leaf',
      dimensions: '3840 x 2160 Ultra HD'
    },
    'art-2': {
      id: 'art-2',
      title: 'Ethereal Cybernetics',
      artist: 'Marcus Vance',
      year: 2026,
      category: 'Digital Art',
      image: 'assets/images/art_digital_1.jpg',
      mood: ['Energetic', 'Happy'],
      story: 'A breakthrough in 3D digital physics, Vance renders frosted glass prisms illuminated from within by golden algorithmic light cores, probing the ghost inside synthetic consciousness.',
      medium: 'Generative 3D Ray-Traced Glass',
      dimensions: '4096 x 4096 High Fidelity'
    },
    'art-3': {
      id: 'art-3',
      title: 'Solitude in Shadow',
      artist: 'Akira Takahashi',
      year: 2024,
      category: 'Photography',
      image: 'assets/images/art_photo_1.jpg',
      mood: ['Calm', 'Thoughtful'],
      story: 'Shot in brutalist Kyoto architecture at dawn. Takahashi captures the exact moment when a single golden sunbeam pierces concrete shadow, transforming cold stone into a meditative temple.',
      medium: 'Medium Format Fine Art Print',
      dimensions: '5400 x 3600 HDR'
    },
    'art-4': {
      id: 'art-4',
      title: 'Golden Epoch',
      artist: 'Amara Diop',
      year: 2023,
      category: 'Traditional Art',
      image: 'assets/images/art_traditional_1.jpg',
      mood: ['Thoughtful', 'Happy'],
      story: 'Diop merges oil glazing techniques with West African textile patterns and metallic foil, paying homage to ancient regal dynasties through a modern contemporary lens.',
      medium: 'Oil & Metallic Foil on Canvas',
      dimensions: '3000 x 4000 Ultra Res'
    },
    'art-5': {
      id: 'art-5',
      title: 'Nebula of Dreams',
      artist: 'Elena Rostova',
      year: 2026,
      category: 'Modern Art',
      image: 'assets/images/art_modern_1.jpg',
      mood: ['Energetic', 'Happy'],
      story: 'An enigmatic surreal composition featuring floating metallic spheres reflecting cosmic nebulae, exploring human aspirations beyond planetary gravity.',
      medium: 'Digital & Acrylic Hybrid',
      dimensions: '3840 x 2160 Ultra HD'
    },
    'art-6': {
      id: 'art-6',
      title: 'Oceanic Tranquility',
      artist: 'Amara Diop',
      year: 2025,
      category: 'Abstract',
      image: 'assets/images/art_calm_1.jpg',
      mood: ['Calm'],
      story: 'Minimalist deep azure ocean hues layered with soft golden foam lines. Designed to evoke immediate parasympathetic calm and deep breathing.',
      medium: 'Fluid Acrylic & Mineral Dust',
      dimensions: '3840 x 2160 Ultra HD'
    },
    'art-7': {
      id: 'art-7',
      title: 'Radiant Euphoria',
      artist: 'Marcus Vance',
      year: 2025,
      category: 'Digital Art',
      image: 'assets/images/art_happy_1.jpg',
      mood: ['Happy', 'Energetic'],
      story: 'An explosion of golden light filaments and vibrant warm hues representing pure joy, dopamine rushes, and triumphant creative bursts.',
      medium: 'Algorithmic Photonic Simulation',
      dimensions: '3840 x 2160 Ultra HD'
    },
    'art-8': {
      id: 'art-8',
      title: 'Velocity & Flare',
      artist: 'Akira Takahashi',
      year: 2026,
      category: 'Modern Art',
      image: 'assets/images/art_energetic_1.jpg',
      mood: ['Energetic'],
      story: 'High-contrast motion vector art capturing the electric speed of futuristic metropolitan highways under golden neon twilight.',
      medium: 'Vector Light & High-Contrast Print',
      dimensions: '3840 x 2160 Ultra HD'
    },
    'art-9': {
      id: 'art-9',
      title: 'Monolith of Silence',
      artist: 'Elena Rostova',
      year: 2024,
      category: 'Photography',
      image: 'assets/images/art_thoughtful_1.jpg',
      mood: ['Thoughtful', 'Calm'],
      story: 'Monochrome architectural photography emphasizing grand scale, geometric alignment, and the profound quietude found in vast open gallery voids.',
      medium: 'Silver Gelatin Fine Art Print',
      dimensions: '3840 x 2160 Ultra HD'
    }
  };

  /* ==========================================================================
     2. CUSTOM CURSOR TRAILING SYSTEM
     ========================================================================== */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover scale effects
    const hoverables = document.querySelectorAll('a, button, input, .editorial-card, .artist-flip-card, .masonry-card, .mood-btn');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('cursor-hover'));
    });
  }

  /* ==========================================================================
     3. HERO GOLD FLOATING PARTICLE ENGINE (<CANVAS>)
     ========================================================================== */
  const canvas = document.getElementById('hero-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.2 + 0.5;
        this.speedY = Math.random() * 0.4 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
      }
      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        this.opacity += Math.sin(Date.now() * this.pulseSpeed) * 0.005;

        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
          this.reset();
          this.y = canvas.height + 10;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 162, 39, ${Math.max(0.1, Math.min(0.8, this.opacity))})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#C9A227';
        ctx.fill();
      }
    }

    const numParticles = Math.min(window.innerWidth < 768 ? 35 : 75, 100);
    for (let i = 0; i < numParticles; i++) {
      particles.push(new Particle());
    }

    function renderParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(renderParticles);
    }
    renderParticles();
  }

  /* ==========================================================================
     4. HEADER SCROLL & MOBILE NAV
     ========================================================================== */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileNavToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================================================================
     5. GALLERY CATEGORY FILTERING & ARTIST FILTERING
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const masonryItems = document.querySelectorAll('.masonry-item');

  function filterGallery(category) {
    filterBtns.forEach((btn) => {
      if (btn.dataset.filter.toLowerCase() === category.toLowerCase()) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    masonryItems.forEach((item) => {
      const itemCat = item.dataset.category;
      if (category.toLowerCase() === 'all' || itemCat.toLowerCase() === category.toLowerCase()) {
        item.classList.remove('hidden-item');
      } else {
        item.classList.add('hidden-item');
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterGallery(btn.dataset.filter);
    });
  });

  // Exhibition & Artist Card filter triggers
  document.querySelectorAll('.filter-exhibition-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterGallery(filter);
      document.getElementById('masonry-gallery').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.filter-artist-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const artist = btn.dataset.artist;
      // Show matching artist items
      masonryItems.forEach((item) => {
        if (item.dataset.artist === artist) {
          item.classList.remove('hidden-item');
        } else {
          item.classList.add('hidden-item');
        }
      });
      document.getElementById('masonry-gallery').scrollIntoView({ behavior: 'smooth' });
      showToast(`Showing artworks by ${artist}`);
    });
  });

  /* ==========================================================================
     6. ARTWORK LIGHTBOX MODAL SYSTEM
     ========================================================================== */
  const artworkModal = document.getElementById('artwork-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-art-title');
  const modalArtist = document.getElementById('modal-artist');
  const modalCategory = document.getElementById('modal-category');
  const modalYear = document.getElementById('modal-year');
  const modalStory = document.getElementById('modal-story');
  const modalMedium = document.getElementById('modal-medium');
  const modalDimensions = document.getElementById('modal-dimensions');
  const modalFavBtn = document.getElementById('modal-fav-btn');

  function openArtworkLightbox(artId) {
    const data = ARTWORKS[artId];
    if (!data) return;

    modalImg.src = data.image;
    modalImg.alt = data.title;
    modalTitle.textContent = data.title;
    modalArtist.textContent = `by ${data.artist}`;
    modalCategory.textContent = data.category;
    modalYear.textContent = data.year;
    modalStory.textContent = data.story;
    modalMedium.textContent = data.medium;
    modalDimensions.textContent = data.dimensions;
    modalFavBtn.dataset.id = data.id;

    updateModalFavButtonState(data.id);

    if (artworkModal.showModal) {
      artworkModal.showModal();
    } else {
      artworkModal.setAttribute('open', '');
    }

    modalCloseBtn.focus();
  }

  function closeArtworkLightbox() {
    if (artworkModal.close) {
      artworkModal.close();
    } else {
      artworkModal.removeAttribute('open');
    }
  }

  // Lightbox Triggers
  document.querySelectorAll('.open-lightbox-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openArtworkLightbox(btn.dataset.id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeArtworkLightbox);

  // Close on backdrop click
  if (artworkModal) {
    artworkModal.addEventListener('click', (e) => {
      const rect = artworkModal.getBoundingClientRect();
      const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        closeArtworkLightbox();
      }
    });
  }

  /* ==========================================================================
     7. FAVORITE COLLECTION SYSTEM (LOCALSTORAGE PERSISTENCE)
     ========================================================================== */
  let favorites = JSON.parse(localStorage.getItem('artverse_favorites') || '[]');

  const favBadge = document.getElementById('fav-badge');
  const favoritesTrigger = document.getElementById('favorites-trigger');
  const favoritesModal = document.getElementById('favorites-modal');
  const favCloseBtn = document.getElementById('fav-close-btn');
  const favEmptyState = document.getElementById('fav-empty-state');
  const favItemsGrid = document.getElementById('fav-items-grid');

  function updateFavoritesUI() {
    favBadge.textContent = favorites.length;

    // Update all favorite button states in gallery
    document.querySelectorAll('.favorite-toggle-btn').forEach((btn) => {
      const artId = btn.dataset.id;
      const icon = btn.querySelector('i');
      if (favorites.includes(artId)) {
        btn.classList.add('active');
        if (icon) {
          icon.className = 'fa-solid fa-heart';
          icon.style.color = '#C9A227';
        }
      } else {
        btn.classList.remove('active');
        if (icon) {
          icon.className = 'fa-regular fa-heart';
          icon.style.color = '';
        }
      }
    });

    renderFavoritesDrawer();
  }

  function updateModalFavButtonState(artId) {
    if (!modalFavBtn) return;
    const isFav = favorites.includes(artId);
    if (isFav) {
      modalFavBtn.innerHTML = '<i class="fa-solid fa-heart"></i> Saved in Collection';
      modalFavBtn.classList.remove('btn-gold');
      modalFavBtn.classList.add('btn-secondary');
    } else {
      modalFavBtn.innerHTML = '<i class="fa-regular fa-heart"></i> Add to Collection';
      modalFavBtn.classList.add('btn-gold');
      modalFavBtn.classList.remove('btn-secondary');
    }
  }

  function toggleFavorite(artId) {
    const index = favorites.indexOf(artId);
    if (index > -1) {
      favorites.splice(index, 1);
      showToast('Removed from your collection');
    } else {
      favorites.push(artId);
      showToast('Saved to your private collection! ❤️');
    }

    localStorage.setItem('artverse_favorites', JSON.stringify(favorites));
    updateFavoritesUI();
    if (modalFavBtn && modalFavBtn.dataset.id === artId) {
      updateModalFavButtonState(artId);
    }
  }

  // Favorite toggle buttons click
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('.favorite-toggle-btn');
    if (toggleBtn) {
      e.stopPropagation();
      toggleFavorite(toggleBtn.dataset.id);
    }
  });

  if (modalFavBtn) {
    modalFavBtn.addEventListener('click', () => {
      toggleFavorite(modalFavBtn.dataset.id);
    });
  }

  function renderFavoritesDrawer() {
    if (!favItemsGrid) return;
    favItemsGrid.innerHTML = '';

    if (favorites.length === 0) {
      favEmptyState.classList.remove('hidden');
      favItemsGrid.classList.add('hidden');
    } else {
      favEmptyState.classList.add('hidden');
      favItemsGrid.classList.remove('hidden');

      favorites.forEach((artId) => {
        const art = ARTWORKS[artId];
        if (!art) return;

        const card = document.createElement('div');
        card.className = 'fav-card';
        card.innerHTML = `
          <img src="${art.image}" alt="${art.title}">
          <div class="fav-card-info">
            <h4 class="fav-card-title">${art.title}</h4>
            <p class="fav-card-artist">${art.artist}</p>
          </div>
          <button class="remove-fav-btn" data-id="${art.id}" aria-label="Remove ${art.title}">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        `;

        // Click on fav card opens lightbox
        card.addEventListener('click', (e) => {
          if (e.target.closest('.remove-fav-btn')) return;
          favoritesModal.close();
          openArtworkLightbox(art.id);
        });

        card.querySelector('.remove-fav-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavorite(art.id);
        });

        favItemsGrid.appendChild(card);
      });
    }
  }

  if (favoritesTrigger && favoritesModal) {
    favoritesTrigger.addEventListener('click', () => {
      renderFavoritesDrawer();
      favoritesModal.showModal();
    });
  }

  if (favCloseBtn && favoritesModal) {
    favCloseBtn.addEventListener('click', () => favoritesModal.close());
  }

  document.querySelectorAll('.close-fav-and-scroll').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (favoritesModal.close) favoritesModal.close();
    });
  });

  // Initial favorites sync
  updateFavoritesUI();

  /* ==========================================================================
     8. MOOD BASED ART DISCOVERY ENGINE
     ========================================================================== */
  const moodBtns = document.querySelectorAll('.mood-btn');
  const moodDisplay = document.getElementById('mood-display');
  const moodQuote = document.getElementById('mood-quote');
  const moodRecs = document.getElementById('mood-recommendations');

  const MOOD_QUOTES = {
    'Calm': '"In stillness, the quietest tones speak with monumental clarity."',
    'Happy': '"Art is an unfiltered explosion of radiant light and human triumph."',
    'Energetic': '"Feel the electric pulse of bold vectors and dynamic contrast."',
    'Thoughtful': '"Enter the introspective void where shadow reveals hidden truth."'
  };

  moodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedMood = btn.dataset.mood;

      moodBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      moodQuote.textContent = MOOD_QUOTES[selectedMood] || '';
      moodDisplay.classList.remove('hidden');

      // Filter matching artworks
      moodRecs.innerHTML = '';
      Object.values(ARTWORKS).forEach((art) => {
        if (art.mood.includes(selectedMood)) {
          const card = document.createElement('div');
          card.className = 'masonry-card';
          card.style.cursor = 'pointer';
          card.innerHTML = `
            <div class="card-image-box">
              <img src="${art.image}" alt="${art.title}">
            </div>
            <div class="card-info">
              <span class="card-category">${art.category}</span>
              <h3 class="card-title">${art.title}</h3>
              <p class="card-artist">${art.artist}, ${art.year}</p>
            </div>
          `;
          card.addEventListener('click', () => openArtworkLightbox(art.id));
          moodRecs.appendChild(card);
        }
      });

      showToast(`Curated ${selectedMood} mood recommendations`);
    });
  });

  /* ==========================================================================
     9. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ========================================================================== */
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-on-scroll, .editorial-card, .exhibition-card, .artist-flip-card').forEach((el) => {
    el.classList.add('reveal-on-scroll');
    observer.observe(el);
  });

  /* ==========================================================================
     10. MUSEUM AMBIENCE AUDIO SYNTHESIZER (WEB AUDIO API)
     ========================================================================== */
  const audioToggle = document.getElementById('audio-toggle');
  const audioIcon = document.getElementById('audio-icon');
  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;
  let osc1 = null;
  let osc2 = null;

  function initMuseumAudio() {
    if (audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime); // Subtle ambient level
    masterGain.connect(audioCtx.destination);

    // Warm ambient drones (A432 tuned deep drone)
    osc1 = audioCtx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(108, audioCtx.currentTime); // Low A

    osc2 = audioCtx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(216, audioCtx.currentTime); // Harmonic

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, audioCtx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);

    osc1.start();
    osc2.start();
  }

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      if (!audioCtx) initMuseumAudio();

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      isPlaying = !isPlaying;
      if (isPlaying) {
        masterGain.gain.setTargetAtTime(0.08, audioCtx.currentTime, 0.5);
        audioToggle.classList.add('playing');
        audioIcon.className = 'fa-solid fa-volume-high';
        showToast('Museum Ambience: Playing 🎵');
      } else {
        masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5);
        audioToggle.classList.remove('playing');
        audioIcon.className = 'fa-solid fa-volume-xmark';
        showToast('Museum Ambience: Muted');
      }
    });
  }

  /* ==========================================================================
     11. NEWSLETTER FORM & TOAST NOTIFICATION
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value;
      if (email) {
        showToast('Thank you for subscribing to ArtVerse Gazette! 📩');
        newsletterForm.reset();
      }
    });
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#C9A227"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }
});
