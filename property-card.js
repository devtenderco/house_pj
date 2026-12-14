(() => {
  'use strict';

  const FALLBACK_GALLERY = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82',
    'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=82'
  ];

  const SAMPLE_LISTINGS = [
    {
      id: 'BAAN-2400',
      title: 'บ้านเดี่ยว นราบ้านเรา ตากใบ',
      house_type: 'detached',
      condition: 'used',
      price: 1980000,
      province: 'นราธิวาส',
      district: 'ตากใบ',
      bedrooms: 3,
      bathrooms: 2,
      usable_area_sqm: 230,
      created_at: '2026-12-10',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82'
      ],
      reviews: { rating: 4.0, count: 23 }
    },
    {
      id: 'BAAN-2401',
      title: 'บ้านแฝด ปัตตานีวิลล์ รามัน ทำเลใกล้ตลาดและโรงเรียน',
      house_type: 'semi_detached',
      condition: 'new',
      price: 2450000,
      province: 'ยะลา',
      district: 'รามัน',
      bedrooms: 3,
      bathrooms: 2,
      usable_area_sqm: 145,
      created_at: '2026-12-12',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82'
      ]
    },
    {
      id: 'BAAN-2402',
      title: 'บ้านเดี่ยว บ้านสวนริมนรา เมืองนราธิวาส',
      house_type: 'detached',
      condition: 'new',
      price: 3490000,
      province: 'นราธิวาส',
      district: 'เมืองนราธิวาส',
      bedrooms: 4,
      bathrooms: 3,
      usable_area_sqm: 195,
      created_at: '2026-12-11',
      images: [
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82'
      ],
      reviews: { rating: 4.6, count: 14 }
    },
    {
      id: 'BAAN-2403',
      title: 'บ้านแฝด สายบุรีโฮม ปัตตานี',
      house_type: 'semi_detached',
      condition: 'used',
      price: 1590000,
      province: 'ปัตตานี',
      district: 'สายบุรี',
      bedrooms: 2,
      bathrooms: 2,
      usable_area_sqm: 118,
      created_at: '2026-12-08',
      images: [
        'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82'
      ]
    },
    {
      id: 'BAAN-2404',
      title: 'บ้านเดี่ยว เบตงกรีนโฮม ยะหริ่ง',
      house_type: 'detached',
      condition: 'new',
      price: 4250000,
      province: 'ปัตตานี',
      district: 'ยะหริ่ง',
      bedrooms: 4,
      bathrooms: 3,
      usable_area_sqm: 260,
      created_at: '2026-12-13',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82'
      ],
      reviews: { rating: 4.8, count: 9 }
    },
    {
      id: 'BAAN-2405',
      title: 'บ้านแฝด ยะลาพาร์คโฮม เมืองยะลา',
      house_type: 'semi_detached',
      condition: 'used',
      price: 2890000,
      province: 'ยะลา',
      district: 'เมืองยะลา',
      bedrooms: 3,
      bathrooms: 2,
      usable_area_sqm: 164,
      created_at: '2026-12-09',
      images: [
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82'
      ]
    }
  ];

  const numberFormatter = new Intl.NumberFormat('th-TH');

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(price) {
    return `${numberFormatter.format(Number(price) || 0)} บาท`;
  }

  function formatPricePerSqm(price, areaSqm) {
    const area = Number(areaSqm);
    const amount = Number(price);
    if (!area || area <= 0 || !amount || amount <= 0) return '';
    return `≈ ${numberFormatter.format(Math.round(amount / area))} บาท/ตร.ม.`;
  }

  function getImages(listing) {
    if (Array.isArray(listing.images) && listing.images.length > 0) {
      return listing.images;
    }
    const primary = listing.image || FALLBACK_GALLERY[0];
    const extras = FALLBACK_GALLERY.filter(url => url !== primary);
    return [primary, ...extras].slice(0, 4);
  }

  function triggerHapticFeedback(element) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(12);
    }
    element.classList.remove('is-pulsing');
    void element.offsetWidth;
    element.classList.add('is-pulsing');
  }

  function createSkeleton() {
    const article = document.createElement('article');
    article.className = 'property-card property-card--skeleton';
    article.setAttribute('aria-hidden', 'true');
    article.innerHTML = `
      <div class="property-card__media property-card__skeleton-block"></div>
      <div class="property-card__body">
        <div class="property-card__skeleton-line property-card__skeleton-line--price"></div>
        <div class="property-card__skeleton-line property-card__skeleton-line--title"></div>
        <div class="property-card__skeleton-line property-card__skeleton-line--location"></div>
        <div class="property-card__skeleton-line property-card__skeleton-line--specs"></div>
      </div>
    `;
    return article;
  }

  function renderSkeletons(container, count = 6) {
    if (!container) return;
    container.setAttribute('aria-busy', 'true');
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      fragment.appendChild(createSkeleton());
    }
    container.replaceChildren(fragment);
  }

  function createCard(listing, options = {}) {
    const {
      isSaved = false,
      detailHref = `listing.html?id=${encodeURIComponent(listing.id)}`,
      onToggleSave,
      onNavigate,
      index = 0
    } = options;

    const images = getImages(listing);
    const totalImages = images.length;
    const isNew = listing.condition === 'new';
    const conditionText = isNew ? 'บ้านมือ 1' : 'บ้านมือ 2';
    const conditionClass = isNew ? 'property-card__badge--new' : 'property-card__badge--used';
    const conditionIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const houseTypeText = listing.house_type === 'semi_detached' ? 'บ้านแฝด'
      : listing.house_type === 'detached' ? 'บ้านเดี่ยว'
      : listing.house_type || 'บ้าน';

    const priceSqmText = formatPricePerSqm(listing.price, listing.usable_area_sqm);
    const hasReviews = Boolean(
      listing.reviews &&
      typeof listing.reviews.count === 'number' &&
      listing.reviews.count > 0 &&
      typeof listing.reviews.rating === 'number'
    );
    const reviewRating = hasReviews ? listing.reviews.rating.toFixed(1) : '';
    const reviewCount = hasReviews ? numberFormatter.format(listing.reviews.count) : '';

    const article = document.createElement('article');
    article.className = 'property-card';
    article.dataset.id = listing.id;
    article.style.setProperty('--card-delay', `${(index % 3) * 65}ms`);

    const slidesMarkup = images
      .map((src, imgIndex) => `
        <div class="property-card__slide">
          <img
            src="${escapeHtml(src)}"
            alt="${escapeHtml(listing.title)} ภาพที่ ${imgIndex + 1} จาก ${totalImages}"
            loading="${index < 3 && imgIndex === 0 ? 'eager' : 'lazy'}"
            draggable="false"
          >
        </div>
      `)
      .join('');

    const dotsMarkup = totalImages > 1
      ? `<div class="property-card__dots" role="tablist" aria-label="เลือกดูภาพประกอบ">
          ${images
            .map((_, dotIndex) => `
              <button
                type="button"
                class="property-card__dot${dotIndex === 0 ? ' is-active' : ''}"
                data-slide-to="${dotIndex}"
                aria-label="ภาพที่ ${dotIndex + 1} จาก ${totalImages}"
                aria-current="${dotIndex === 0 ? 'true' : 'false'}"
              ></button>
            `)
            .join('')}
        </div>`
      : '';

    const navArrowsMarkup = totalImages > 1
      ? `<button type="button" class="property-card__nav property-card__nav--prev" aria-label="ภาพก่อนหน้า">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button type="button" class="property-card__nav property-card__nav--next" aria-label="ภาพถัดไป">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>`
      : '';

    article.innerHTML = `
      <div class="property-card__media" role="region" aria-roledescription="carousel" aria-label="รูปภาพของ ${escapeHtml(listing.title)}">
        <div class="property-card__track" tabindex="-1">
          ${slidesMarkup}
        </div>
        <span class="property-card__badge ${conditionClass}">
          ${conditionIcon}
          <span>${conditionText}</span>
        </span>
        <button
          type="button"
          class="property-card__heart${isSaved ? ' is-saved' : ''}"
          aria-label="${isSaved ? 'นำออกจากรายการโปรด' : 'บันทึกเป็นรายการโปรด'}"
          aria-pressed="${isSaved ? 'true' : 'false'}"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20.4s-7.2-4.65-9.2-8.7C1.2 8.45 2.9 4.5 6.8 4.5c2.2 0 3.9 1.15 5.2 2.8 1.3-1.65 3-2.8 5.2-2.8 3.9 0 5.6 3.95 4 7.2-2 4.05-9.2 8.7-9.2 8.7Z"/>
          </svg>
        </button>
        ${navArrowsMarkup}
        ${dotsMarkup}
        <span class="property-card__counter" aria-live="off">1/${totalImages}</span>
      </div>
      <div class="property-card__body">
        <h3 class="property-card__title">
          <a class="property-card__link" href="${escapeHtml(detailHref)}">${escapeHtml(listing.title)}</a>
        </h3>
        <div class="property-card__type">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>${escapeHtml(houseTypeText)}</span>
        </div>
        <div class="property-card__summary-row">
          <div class="property-card__location">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
              <circle cx="12" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.9"/>
            </svg>
            <span>${escapeHtml(listing.district)} · ${escapeHtml(listing.province)}</span>
          </div>
          <div class="property-card__price-group">
            <strong class="property-card__price">${escapeHtml(formatPrice(listing.price))}</strong>
            ${priceSqmText ? `<span class="property-card__price-sqm">${escapeHtml(priceSqmText)}</span>` : ''}
          </div>
        </div>
        <ul class="property-card__specs" aria-label="ข้อมูลบ้าน">
          <li class="property-card__spec">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M7 9V6.5A1.5 1.5 0 0 1 8.5 5h2A1.5 1.5 0 0 1 12 6.5V9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>${escapeHtml(listing.bedrooms)} ห้องนอน</span>
          </li>
          <li class="property-card__spec">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Zm3 0V6.5A2.5 2.5 0 0 1 9.5 4c1 0 1.9.6 2.3 1.5M7 19l-1 2m11-2 1 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>${escapeHtml(listing.bathrooms)} ห้องน้ำ</span>
          </li>
          <li class="property-card__spec">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7.5 19.5 4 20 8.5 4.5 12 4 7.5ZM4 14h16v6H4v-6Zm4 0v2.5m4-2.5v3m4-3v2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>${escapeHtml(listing.usable_area_sqm)} ตร.ม.</span>
          </li>
        </ul>
      </div>
    `;

    const link = article.querySelector('.property-card__link');
    const heartBtn = article.querySelector('.property-card__heart');
    const track = article.querySelector('.property-card__track');
    const counter = article.querySelector('.property-card__counter');
    const dots = [...article.querySelectorAll('.property-card__dot')];
    const prevBtn = article.querySelector('.property-card__nav--prev');
    const nextBtn = article.querySelector('.property-card__nav--next');

    let activeSlide = 0;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let scrollStartLeft = 0;
    let isPointerDown = false;
    let didSwipe = false;

    function updateSlideIndicators(slideIndex) {
      const clamped = Math.max(0, Math.min(totalImages - 1, slideIndex));
      activeSlide = clamped;
      counter.textContent = `${clamped + 1}/${totalImages}`;
      dots.forEach((dot, idx) => {
        const isCurrent = idx === clamped;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      });
    }

    function goToSlide(slideIndex) {
      const clamped = (slideIndex + totalImages) % totalImages;
      const slideWidth = track.clientWidth || 1;
      track.scrollTo({ left: clamped * slideWidth, behavior: 'smooth' });
      updateSlideIndicators(clamped);
    }

    if (totalImages > 1) {
      let scrollFrame = 0;
      track.addEventListener('scroll', () => {
        if (scrollFrame) return;
        scrollFrame = window.requestAnimationFrame(() => {
          const width = track.clientWidth || 1;
          const idx = Math.round(track.scrollLeft / width);
          if (idx !== activeSlide) updateSlideIndicators(idx);
          scrollFrame = 0;
        });
      }, { passive: true });

      dots.forEach(dot => {
        dot.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          goToSlide(Number(dot.dataset.slideTo));
        });
      });

      prevBtn?.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        goToSlide(activeSlide - 1);
      });

      nextBtn?.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        goToSlide(activeSlide + 1);
      });
    }

    // Track pointer drag so horizontal swipes never trigger card navigation,
    // while a clean tap/click on the photo opens the detail page.
    track.addEventListener('pointerdown', event => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      isPointerDown = true;
      didSwipe = false;
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      scrollStartLeft = track.scrollLeft;
    });

    track.addEventListener('pointermove', event => {
      if (!isPointerDown) return;
      const dx = event.clientX - pointerStartX;
      const dy = event.clientY - pointerStartY;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        didSwipe = true;
      }
      if (event.pointerType === 'mouse' && Math.abs(dx) > 4) {
        track.scrollLeft = scrollStartLeft - dx;
      }
    });

    const finishPointer = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      if (didSwipe && totalImages > 1) {
        const width = track.clientWidth || 1;
        goToSlide(Math.round(track.scrollLeft / width));
      }
    };

    track.addEventListener('pointerup', finishPointer);
    track.addEventListener('pointercancel', finishPointer);

    track.addEventListener('click', event => {
      if (didSwipe) {
        event.preventDefault();
        event.stopPropagation();
        didSwipe = false;
        return;
      }
      if (event.target.closest('button')) return;
      link.click();
    });

    heartBtn.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const nextSaved = heartBtn.getAttribute('aria-pressed') !== 'true';
      heartBtn.classList.toggle('is-saved', nextSaved);
      heartBtn.setAttribute('aria-pressed', nextSaved ? 'true' : 'false');
      heartBtn.setAttribute('aria-label', nextSaved ? 'นำออกจากรายการโปรด' : 'บันทึกเป็นรายการโปรด');
      triggerHapticFeedback(heartBtn);
      if (typeof onToggleSave === 'function') {
        onToggleSave(listing.id, nextSaved, listing);
      }
    });

    link.addEventListener('click', event => {
      if (typeof onNavigate === 'function') {
        onNavigate(event, listing, article);
      }
    });

    return article;
  }

  const api = {
    SAMPLE_LISTINGS,
    formatPrice,
    formatPricePerSqm,
    createCard,
    createSkeleton,
    renderSkeletons
  };

  if (typeof window !== 'undefined') {
    window.PropertyCard = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})();
