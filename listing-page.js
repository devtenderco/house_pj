const currency = value => new Intl.NumberFormat('th-TH').format(value) + ' บาท';
const params = new URLSearchParams(window.location.search);
const listingId = params.get('id');
const toastMessage = message => {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2400);
};

fetch('data/listings.json')
  .then(response => {
    if (!response.ok) throw new Error('โหลดข้อมูลประกาศไม่สำเร็จ');
    return response.json();
  })
  .then(listings => {
    const item = listings.find(listing => listing.id === listingId);
    const target = document.querySelector('#detailContent');
    if (!item) {
      target.className = 'detail-not-found';
      target.innerHTML = '<h1>ไม่พบประกาศที่ต้องการ</h1><p>ประกาศนี้อาจถูกนำออกแล้ว หรือรหัสประกาศไม่ถูกต้อง</p><a href="/#listings">กลับไปดูประกาศบ้าน</a>';
      return;
    }

    document.title = `${item.title} | บ้านใกล้ซาน`;
    document.querySelector('meta[name="description"]').content = `${item.title} ราคา ${currency(item.price)} ทำเล${item.district} ${item.province}`;
    document.querySelector('#detailBreadcrumb').textContent = `${item.province} · ${item.district}`;
    document.querySelectorAll('.detail-breadcrumb a, .detail-page-body .topbar a[href^="/"]').forEach(link => link.addEventListener('click', () => sessionStorage.setItem('baanListingTransition', '1')));
    const gallery = [
      item.image,
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=82'
    ];
    const amenities = item.amenities.map(amenity => `<span class="amenity-pill">${amenity}</span>`).join('');
    const saved = new Set(JSON.parse(localStorage.getItem('baanSaved') || '[]'));
    target.className = 'detail-content';
    target.innerHTML = `
      <section class="detail-gallery" aria-label="ภาพถ่ายบ้าน">
        <img class="detail-gallery-main" src="${gallery[0]}" alt="${item.title} ภาพบ้านหลัก">
        <div class="detail-gallery-side"><img src="${gallery[1]}" alt="ภาพภายในบ้าน ${item.title}"><img src="${gallery[2]}" alt="ภาพบรรยากาศบ้าน ${item.title}"></div>
      </section>
      <div class="detail-columns">
        <article class="detail-copy">
          <div class="detail-status-row"><span class="detail-status">${item.condition === 'new' ? 'บ้านมือ 1' : 'บ้านมือ 2'}</span><span>รหัสประกาศ ${item.id}</span></div>
          <h1>${item.title}</h1>
          <p class="detail-address">⌖ ${item.street} · ${item.subdistrict} ${item.district} ${item.province}</p>
          <div class="detail-spec-grid"><div><b>${item.bedrooms}</b><span>ห้องนอน</span></div><div><b>${item.bathrooms}</b><span>ห้องน้ำ</span></div><div><b>${item.land_area_sqwa}</b><span>ตร.วา</span></div><div><b>${item.usable_area_sqm}</b><span>ตร.ม.</span></div><div><b>${item.parking}</b><span>ที่จอดรถ</span></div></div>
          <section class="detail-description"><h2>รายละเอียดบ้าน</h2><p>${item.description}</p></section>
          <section class="detail-amenities"><h2>สิ่งอำนวยความสะดวก</h2><div>${amenities}</div></section>
          <section class="detail-map"><h2>ทำเล</h2><div class="detail-map-placeholder"><span>⌖</span><p>${item.subdistrict} ${item.district} ${item.province}</p><small>แผนที่จะแสดงเมื่อเชื่อมต่อบริการแผนที่</small></div></section>
        </article>
        <aside class="detail-aside"><section class="detail-price-card"><span>ราคาขาย</span><strong>${currency(item.price)}</strong><div class="detail-project">โครงการ ${item.project}</div><button class="detail-save ${saved.has(item.id) ? 'saved' : ''}" id="detailSave">${saved.has(item.id) ? '♥ บันทึกแล้ว' : '♡ บันทึกประกาศ'}</button><div class="detail-contact-buttons"><button type="button" id="callContact">โทรสอบถาม</button><button type="button" id="lineContact">แชท LINE</button></div><small>ช่องทางติดต่อเป็นตัวอย่างสำหรับหน้าสาธิต</small></section></aside>
      </div>
      <section class="related-listings"><h2>ประกาศอื่นที่น่าสนใจ</h2><div class="related-grid" id="relatedGrid"></div></section>`;

    const related = listings.filter(listing => listing.id !== item.id && listing.province === item.province).slice(0, 3);
    document.querySelector('#relatedGrid').innerHTML = related.map(listing => `<a class="related-card" href="listing.html?id=${encodeURIComponent(listing.id)}"><img loading="lazy" src="${listing.image}" alt="${listing.title}"><span>${listing.district} · ${listing.province}</span><b>${listing.title}</b><strong>${currency(listing.price)}</strong></a>`).join('');
    document.querySelector('#detailSave').onclick = () => {
      const favorites = new Set(JSON.parse(localStorage.getItem('baanSaved') || '[]'));
      const button = document.querySelector('#detailSave');
      if (favorites.has(item.id)) { favorites.delete(item.id); button.textContent = '♡ บันทึกประกาศ'; button.classList.remove('saved'); toastMessage('นำประกาศออกจากรายการที่บันทึกแล้ว'); }
      else { favorites.add(item.id); button.textContent = '♥ บันทึกแล้ว'; button.classList.add('saved'); toastMessage('บันทึกประกาศนี้แล้ว'); }
      localStorage.setItem('baanSaved', JSON.stringify([...favorites]));
    };
    document.querySelector('#callContact').onclick = () => toastMessage('ข้อมูลโทรศัพท์ผู้ลงประกาศกำลังเตรียมให้บริการ');
    document.querySelector('#lineContact').onclick = () => toastMessage('ช่องทาง LINE ผู้ลงประกาศกำลังเตรียมให้บริการ');
  })
  .catch(() => {
    const target = document.querySelector('#detailContent');
    target.className = 'detail-not-found';
    target.innerHTML = '<h1>โหลดประกาศไม่สำเร็จ</h1><p>โปรดลองเปิดหน้านี้อีกครั้ง</p><a href="/#listings">กลับไปดูประกาศบ้าน</a>';
  });
