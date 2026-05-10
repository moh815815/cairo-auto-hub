// ============================================================
// Cairo Auto Hub - Main Application
// ============================================================

(function() {
  'use strict';

  // ============================================================
  // STATE
  // ============================================================
  const state = {
    currentView: 'home',
    currentPage: 1,
    pageSize: 12,
    sortBy: 'default',
    filters: { province: '', district: '', vehicleType: '', serviceCategory: '', serviceType: '', search: '' },
    adminTab: 'listings',
    isLoggedIn: false,
    currentUser: null,
    editTargetId: null,
    mobileFilterOpen: false,
    mobileNavOpen: false,
    _listingsLoaded: false
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const LS_KEY = 'cairoAutoHub';

  // ============================================================
  // PERSISTENCE (localStorage)
  // ============================================================
  function saveState() {
    try {
      const data = {
        listings: AppData.listings,
        pendingListings: AppData.pendingListings,
        savedAt: Date.now()
      };
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.listings && Array.isArray(data.listings) && data.listings.length > 0) {
        AppData.listings = data.listings;
      }
      if (data.pendingListings && Array.isArray(data.pendingListings)) {
        AppData.pendingListings = data.pendingListings;
      }
    } catch (_) {}
  }

  // ============================================================
  // LOADING
  // ============================================================
  let _loadingTimer = null;

  function showLoading() {
    clearTimeout(_loadingTimer);
    $('#loading-overlay').classList.add('active');
  }

  function hideLoading() {
    clearTimeout(_loadingTimer);
    _loadingTimer = setTimeout(() => {
      $('#loading-overlay').classList.remove('active');
    }, 200);
  }

  // ============================================================
  // TOAST
  // ============================================================
  function showToast(message, type = 'success') {
    const container = $('#toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ============================================================
  // NAVIGATION
  // ============================================================
  function navigate(view) {
    state.currentView = view;
    state.currentPage = 1;
    closeMobileNav();

    $$('.view').forEach(v => v.style.display = 'none');
    const target = $(`#view-${view}`);
    if (target) {
      target.style.display = 'block';
      if (view !== 'admin') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    $$('.nav-links a').forEach(a => a.classList.remove('active'));
    const navMap = { home: '#home-link', listings: '#listings-link', 'add-listing': '#add-link', admin: '#admin-link' };
    const link = $(navMap[view]);
    if (link) link.classList.add('active');

    if (view === 'listings') renderListings();
    if (view === 'admin') {
      state.isLoggedIn ? renderAdmin() : showLoginModal();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ============================================================
  // KEYBOARD ACCESSIBILITY
  // ============================================================
  function initKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#login-modal').classList.contains('active')) hideLoginModal();
        if ($('#admin-edit-modal').classList.contains('active')) closeAdminEdit();
        if (state.mobileNavOpen) closeMobileNav();
      }
    });
  }

  // ============================================================
  // LISTINGS
  // ============================================================
  function getFilteredListings() {
    let data = [...AppData.listings];
    const f = state.filters;

    if (f.search) {
      const s = f.search.trim().toLowerCase();
      data = data.filter(l =>
        l.name.toLowerCase().includes(s) ||
        l.specialization.toLowerCase().includes(s) ||
        l.district.includes(s)
      );
    }
    if (f.province) data = data.filter(l => l.province === f.province);
    if (f.district) data = data.filter(l => l.district === f.district);
    if (f.vehicleType) data = data.filter(l => l.vehicleType === f.vehicleType);
    if (f.serviceCategory) data = data.filter(l => l.serviceCategory === f.serviceCategory);
    if (f.serviceType) data = data.filter(l => l.serviceType === f.serviceType);

    // Sort
    const sort = state.sortBy;
    if (sort === 'rating') data.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sort === 'name') data.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    else data.sort((a, b) => b.id - a.id);

    return data;
  }

  function renderListings() {
    const grid = $('#listings-grid');
    const count = $('#results-count');
    const badge = $('#results-badge');
    const filtered = getFilteredListings();
    const total = filtered.length;
    const start = (state.currentPage - 1) * state.pageSize;
    const page = filtered.slice(start, start + state.pageSize);

    count.textContent = `${total} نتيجة`;
    if (badge) {
      badge.textContent = total > 0 ? `${total} ورشة وخدمة متاحة` : '';
    }

    if (page.length === 0) {
      grid.innerHTML = `
        <div class="no-results">
          <div class="icon">🔍</div>
          <h3>لا توجد نتائج</h3>
          <p>لم يتم العثور على ورش أو خدمات تطابق بحثك. حاول تغيير معايير البحث.</p>
        </div>`;
      $('#listings-pagination').innerHTML = '';
      return;
    }

    grid.innerHTML = page.map(l => `
      <div class="listing-card">
        <div class="listing-card-header">
          <div>
            <div class="business-name">${escapeHtml(l.name)}</div>
            <div class="rating-stars" aria-label="التقييم: ${l.rating} من 5">${renderStars(l.rating)} ${l.rating}</div>
          </div>
          <div class="badges">
            ${l.verified ? '<span class="badge badge-verified">✓ موثق</span>' : ''}
            ${l.featured ? '<span class="badge badge-featured">★ مميز</span>' : ''}
          </div>
        </div>
        <div class="listing-card-body">
          <div class="specialization">🔧 ${escapeHtml(l.specialization)}</div>
          <div class="meta">
            <span class="meta-item"><strong>المحافظة:</strong> ${AppData.getProvinceName(l.province)}</span>
            <span class="meta-item"><strong>المنطقة:</strong> ${escapeHtml(l.district)}</span>
            <span class="meta-item"><strong>نوع المركبة:</strong> ${AppData.getVehicleTypeName(l.vehicleType)}</span>
            <span class="meta-item"><strong>التصنيف:</strong> ${AppData.getCategoryName(l.serviceCategory)}</span>
          </div>
          <div class="description">${escapeHtml(l.description)}</div>
        </div>
        <div class="listing-card-actions">
          <a href="tel:${l.phone}" class="btn btn-secondary btn-sm" title="اتصال هاتفي">📞 ${l.phone}</a>
          <a href="https://wa.me/${l.whatsapp}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" title="واتساب">💬 واتساب</a>
          <a href="https://maps.google.com/?q=${l.lat},${l.lng}" target="_blank" rel="noopener" class="btn btn-location btn-sm" title="عرض على الخريطة">📍 موقع</a>
        </div>
      </div>
    `).join('');

    renderPagination(total);
  }

  function renderStars(rating) {
    const full = Math.floor(rating || 0);
    const half = (rating % 1 >= 0.5) ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(Math.max(0, 5 - full - half));
  }

  function escapeHtml(str) {
    if (!str) return '';
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  function renderPagination(total) {
    const totalPages = Math.ceil(total / state.pageSize);
    const pagination = $('#listings-pagination');
    if (totalPages <= 1) { pagination.innerHTML = ''; return; }

    let html = '';
    html += `<button onclick="App.goToPage(${state.currentPage - 1})" ${state.currentPage <= 1 ? 'disabled' : ''}>‹ السابق</button>`;
    for (let i = 1; i <= totalPages; i++) {
      if (i === state.currentPage || i === 1 || i === totalPages || Math.abs(i - state.currentPage) <= 2) {
        html += `<button class="${i === state.currentPage ? 'active' : ''}" onclick="App.goToPage(${i})">${i}</button>`;
      } else if (i === state.currentPage - 3 || i === state.currentPage + 3) {
        html += `<button disabled>...</button>`;
      }
    }
    html += `<button onclick="App.goToPage(${state.currentPage + 1})" ${state.currentPage >= totalPages ? 'disabled' : ''}>التالي ›</button>`;
    pagination.innerHTML = html;
  }

  function goToPage(page) {
    const filtered = getFilteredListings();
    const totalPages = Math.ceil(filtered.length / state.pageSize);
    if (page < 1 || page > totalPages) return;
    state.currentPage = page;
    renderListings();
    $('#listings-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ============================================================
  // SEARCH (with debounce)
  // ============================================================
  let searchDebounce = null;

  function searchNow() {
    clearTimeout(searchDebounce);
    showLoading();
    searchDebounce = setTimeout(() => {
      const q = $('#search-input').value.trim();
      const hq = $('#hero-search-input');
      const query = q || (hq ? hq.value.trim() : '');
      state.filters.search = query;
      state.currentPage = 1;
      navigate('listings');
      setTimeout(() => {
        applyFilters();
        hideLoading();
      }, 50);
    }, 300);
  }

  // ============================================================
  // FILTERS
  // ============================================================
  function populateFilters() {
    const provSel = $('#filter-province');
    const distSel = $('#filter-district');
    const vehicleSel = $('#filter-vehicle');
    const catSel = $('#filter-category');
    const typeSel = $('#filter-type');

    provSel.innerHTML = '<option value="">كل المحافظات</option>' +
      AppData.provinces.map(p => `<option value="${p.id}">${p.name}</option>`).join('');

    const updateDistricts = () => {
      const prov = provSel.value;
      distSel.innerHTML = '<option value="">كل المناطق</option>';
      if (prov && AppData.districts[prov]) {
        distSel.innerHTML += AppData.districts[prov].map(d => `<option value="${d}">${d}</option>`).join('');
      } else {
        Object.keys(AppData.districts).forEach(k => {
          AppData.districts[k].forEach(d => {
            distSel.innerHTML += `<option value="${d}">${d}</option>`;
          });
        });
      }
    };
    provSel.addEventListener('change', updateDistricts);
    updateDistricts();

    vehicleSel.innerHTML = '<option value="">جميع المركبات</option>' +
      AppData.vehicleTypes.map(v => `<option value="${v.id}">${v.name}</option>`).join('');

    catSel.innerHTML = '<option value="">جميع الخدمات</option>' +
      Object.values(AppData.serviceCategories).map(c => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');

    const updateTypes = () => {
      const cat = catSel.value;
      typeSel.innerHTML = '<option value="">جميع التخصصات</option>';
      if (cat && AppData.serviceCategories[cat]) {
        typeSel.innerHTML += AppData.serviceCategories[cat].types.map(t =>
          `<option value="${t.id}">${t.name}</option>`
        ).join('');
      }
    };
    catSel.addEventListener('change', updateTypes);
    updateTypes();

    // Restore
    provSel.value = state.filters.province;
    distSel.value = state.filters.district;
    vehicleSel.value = state.filters.vehicleType;
    catSel.value = state.filters.serviceCategory;
    typeSel.value = state.filters.serviceType;
  }

  function applyFilters() {
    state.filters.province = $('#filter-province').value;
    state.filters.district = $('#filter-district').value;
    state.filters.vehicleType = $('#filter-vehicle').value;
    state.filters.serviceCategory = $('#filter-category').value;
    state.filters.serviceType = $('#filter-type').value;
    state.currentPage = 1;
    renderListings();
    $('#filters-sidebar').classList.remove('open');
    state.mobileFilterOpen = false;
  }

  function resetFilters() {
    state.filters = { province: '', district: '', vehicleType: '', serviceCategory: '', serviceType: '', search: '' };
    state.sortBy = 'default';
    $('#filter-province').value = '';
    $('#filter-district').innerHTML = '<option value="">كل المناطق</option>';
    $('#filter-vehicle').value = '';
    $('#filter-category').value = '';
    $('#filter-type').innerHTML = '<option value="">جميع التخصصات</option>';
    $('#search-input').value = '';
    $('#hero-search-input').value = '';
    $('#sort-select').value = 'default';
    state.currentPage = 1;
    renderListings();
  }

  function applySort() {
    state.sortBy = $('#sort-select').value;
    state.currentPage = 1;
    renderListings();
  }

  function filterByCategory(catId) {
    state.filters.serviceCategory = catId;
    state.filters.serviceType = '';
    state.currentPage = 1;
    navigate('listings');
    setTimeout(() => {
      $('#filter-category').value = catId;
      $('#filter-type').dispatchEvent(new Event('change'));
      applyFilters();
    }, 100);
  }

  function filterByVehicle(vId) {
    state.filters.vehicleType = vId;
    state.currentPage = 1;
    navigate('listings');
    setTimeout(() => {
      $('#filter-vehicle').value = vId;
      applyFilters();
    }, 100);
  }

  function filterByProvince(provId) {
    state.filters.province = provId;
    state.currentPage = 1;
    navigate('listings');
    setTimeout(() => {
      $('#filter-province').value = provId;
      applyFilters();
    }, 100);
  }

  // ============================================================
  // ADD LISTING FORM
  // ============================================================
  function initAddListingForm() {
    const form = $('#add-listing-form');
    if (!form) return;

    const provSel = form.querySelector('[name="province"]');
    const distSel = form.querySelector('[name="district"]');
    const catSel = form.querySelector('[name="serviceCategory"]');
    const typeSel = form.querySelector('[name="serviceType"]');

    provSel.innerHTML = '<option value="">اختر المحافظة</option>' +
      AppData.provinces.map(p => `<option value="${p.id}">${p.name}</option>`).join('');

    provSel.addEventListener('change', () => {
      const prov = provSel.value;
      distSel.innerHTML = '<option value="">اختر المنطقة</option>';
      if (prov && AppData.districts[prov]) {
        distSel.innerHTML += AppData.districts[prov].map(d => `<option value="${d}">${d}</option>`).join('');
      }
    });

    catSel.innerHTML = '<option value="">اختر التصنيف</option>' +
      Object.values(AppData.serviceCategories).map(c => `<option value="${c.id}">${c.name}</option>`).join('');

    catSel.addEventListener('change', () => {
      const cat = catSel.value;
      typeSel.innerHTML = '<option value="">اختر التخصص</option>';
      if (cat && AppData.serviceCategories[cat]) {
        typeSel.innerHTML += AppData.serviceCategories[cat].types.map(t =>
          `<option value="${t.id}">${t.name}</option>`
        ).join('');
      }
    });

    // Inline validation on blur
    form.querySelectorAll('[required]').forEach(el => {
      el.addEventListener('blur', () => validateField(el));
      el.addEventListener('input', () => { el.classList.remove('input-error'); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const data = Object.fromEntries(fd);

      // Validate all required
      let valid = true;
      form.querySelectorAll('[required]').forEach(el => {
        if (!validateField(el)) valid = false;
      });

      if (!valid) {
        showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
      }

      const newListing = {
        id: Date.now(),
        name: data.name,
        specialization: data.specialization || data.name,
        phone: data.phone,
        whatsapp: data.whatsapp || data.phone,
        province: data.province,
        district: data.district,
        vehicleType: data.vehicleType || 'private',
        serviceCategory: data.serviceCategory,
        serviceType: data.serviceType || '',
        lat: 30.0444,
        lng: 31.2357,
        verified: false,
        featured: false,
        rating: 0,
        description: data.description || ''
      };

      AppData.pendingListings.push(newListing);
      saveState();
      form.reset();
      form.querySelector('.form-content').style.display = 'none';
      form.querySelector('.success-message').style.display = 'block';
      showToast('تم إرسال طلب إضافة ورشتك بنجاح! سيتم مراجعته من قبل الإدارة.', 'success');
    });
  }

  function validateField(el) {
    if (!el.value.trim()) {
      el.classList.add('input-error');
      return false;
    }
    el.classList.remove('input-error');
    return true;
  }

  // ============================================================
  // ADMIN
  // ============================================================
  function showLoginModal() {
    $('#login-modal').classList.add('active');
    $('#login-error').style.display = 'none';
    $('#login-form').reset();
    setTimeout(() => $('#login-username').focus(), 100);
  }

  function hideLoginModal() {
    $('#login-modal').classList.remove('active');
  }

  function handleLogin(e) {
    e.preventDefault();
    const username = $('#login-username').value.trim();
    const password = $('#login-password').value.trim();
    const user = AppData.admins.find(a => a.username === username && a.password === password);

    if (user) {
      state.isLoggedIn = true;
      state.currentUser = user;
      hideLoginModal();
      navigate('admin');
      showToast(`مرحباً بك يا ${user.name}`, 'success');
    } else {
      $('#login-error').style.display = 'block';
    }
  }

  function handleLogout() {
    state.isLoggedIn = false;
    state.currentUser = null;
    showToast('تم تسجيل الخروج بنجاح', 'info');
    navigate('home');
  }

  function renderAdmin() {
    if (!state.isLoggedIn) return;
    updateAdminStats();
    renderAdminListings();
    renderAdminPending();
    renderAdminTab(state.adminTab);
  }

  function renderAdminTab(tab) {
    state.adminTab = tab;
    $$('.admin-section').forEach(s => s.classList.remove('active'));
    const target = $(`#admin-section-${tab}`);
    if (target) target.classList.add('active');
    $$('.tab-btn').forEach(b => b.classList.remove('active'));
    const btn = $(`.tab-btn[data-tab="${tab}"]`);
    if (btn) btn.classList.add('active');
  }

  function updateAdminStats() {
    const s = AppData.stats;
    $('#stat-total').textContent = s.total;
    $('#stat-verified').textContent = s.verified;
    $('#stat-featured').textContent = s.featured;
    $('#stat-pending').textContent = AppData.pendingListings.length;
    $('#stat-workshops').textContent = s.byCategory.workshops || 0;
  }

  function renderAdminListings(filter = '') {
    const tbody = $('#admin-listings-body');
    let data = [...AppData.listings];
    if (filter) {
      const f = filter.trim().toLowerCase();
      data = data.filter(l => l.name.toLowerCase().includes(f) || l.district.includes(f));
    }
    tbody.innerHTML = data.map(l => `
      <tr>
        <td><strong>${escapeHtml(l.name)}</strong></td>
        <td>${escapeHtml(l.district)}</td>
        <td>${AppData.getCategoryName(l.serviceCategory)}</td>
        <td dir="ltr" style="text-align:left;">${l.phone}</td>
        <td>${l.verified ? '<span style="color:#27AE60;font-weight:600;">✓ موثق</span>' : '<span style="color:#E74C3C;">غير موثق</span>'}</td>
        <td>${l.featured ? '<span style="color:#E8491D;">★ مميز</span>' : '—'}</td>
        <td class="actions">
          <button class="btn-verify" onclick="App.toggleVerify(${l.id})" title="${l.verified ? 'إلغاء التوثيق' : 'توثيق'}">${l.verified ? 'إلغاء التوثيق' : 'توثيق'}</button>
          <button class="btn-edit" onclick="App.openAdminEdit(${l.id})" title="تعديل">تعديل</button>
          <button class="btn-delete" onclick="App.deleteListing(${l.id})" title="حذف">حذف</button>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:30px;">لا توجد نتائج للبحث</td></tr>`;
  }

  function renderAdminPending() {
    const tbody = $('#admin-pending-body');
    const data = AppData.pendingListings;
    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:30px;">🎉 لا توجد طلبات معلقة</td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(l => `
      <tr>
        <td><strong>${escapeHtml(l.name)}</strong></td>
        <td>${escapeHtml(l.district)}</td>
        <td>${AppData.getCategoryName(l.serviceCategory)}</td>
        <td dir="ltr" style="text-align:left;">${l.phone}</td>
        <td><span class="badge badge-pending">في انتظار المراجعة</span></td>
        <td class="actions">
          <button class="btn-verify" onclick="App.approveListing(${l.id})" title="قبول">✓ قبول</button>
          <button class="btn-delete" onclick="App.rejectListing(${l.id})" title="رفض">✕ رفض</button>
        </td>
      </tr>
    `).join('');
  }

  function searchAdmin() {
    renderAdminListings($('#admin-search').value);
  }

  function toggleVerify(id) {
    const l = AppData.listings.find(x => x.id === id);
    if (l) {
      l.verified = !l.verified;
      renderAdminListings($('#admin-search').value);
      updateAdminStats();
      saveState();
      showToast(`تم ${l.verified ? 'توثيق' : 'إلغاء توثيق'} "${l.name}"`, 'success');
    }
  }

  function deleteListing(id) {
    if (!confirm('هل أنت متأكد من حذف هذا الإعلان؟')) return;
    const idx = AppData.listings.findIndex(x => x.id === id);
    if (idx > -1) {
      const name = AppData.listings[idx].name;
      AppData.listings.splice(idx, 1);
      renderAdminListings($('#admin-search').value);
      updateAdminStats();
      saveState();
      showToast(`تم حذف "${name}"`, 'info');
    }
  }

  // ---- Admin Edit Modal ----
  function openAdminEdit(id) {
    const l = AppData.listings.find(x => x.id === id);
    if (!l) return;
    state.editTargetId = id;
    $('#edit-name').value = l.name;
    $('#edit-specialization').value = l.specialization || '';
    $('#edit-phone').value = l.phone;
    $('#edit-district').value = l.district || '';
    $('#edit-description').value = l.description || '';
    $('#admin-edit-modal').classList.add('active');
    setTimeout(() => $('#edit-name').focus(), 100);
  }

  function closeAdminEdit() {
    $('#admin-edit-modal').classList.remove('active');
    state.editTargetId = null;
  }

  function saveAdminEdit() {
    const id = state.editTargetId;
    const l = AppData.listings.find(x => x.id === id);
    if (!l) return;

    const name = $('#edit-name').value.trim();
    if (!name) {
      showToast('اسم الورشة مطلوب', 'error');
      return;
    }

    l.name = name;
    l.specialization = $('#edit-specialization').value.trim() || l.specialization;
    l.phone = $('#edit-phone').value.trim() || l.phone;
    l.district = $('#edit-district').value.trim() || l.district;
    l.description = $('#edit-description').value.trim() || l.description;

    closeAdminEdit();
    renderAdminListings($('#admin-search').value);
    saveState();
    showToast(`تم تعديل "${l.name}" بنجاح`, 'success');
  }

  function approveListing(id) {
    const idx = AppData.pendingListings.findIndex(x => x.id === id);
    if (idx > -1) {
      const l = AppData.pendingListings[idx];
      l.verified = true;
      l.id = Date.now() + Math.floor(Math.random() * 1000);
      AppData.listings.push(l);
      AppData.pendingListings.splice(idx, 1);
      renderAdminPending();
      renderAdminListings();
      updateAdminStats();
      saveState();
      showToast(`تم قبول "${l.name}" ونشره في الدليل`, 'success');
    }
  }

  function rejectListing(id) {
    if (!confirm('هل أنت متأكد من رفض هذا الطلب؟')) return;
    const idx = AppData.pendingListings.findIndex(x => x.id === id);
    if (idx > -1) {
      const name = AppData.pendingListings[idx].name;
      AppData.pendingListings.splice(idx, 1);
      renderAdminPending();
      saveState();
      showToast(`تم رفض "${name}"`, 'info');
    }
  }

  // ============================================================
  // MOBILE
  // ============================================================
  function toggleMobileNav() {
    state.mobileNavOpen = !state.mobileNavOpen;
    document.querySelector('.nav-links').classList.toggle('open', state.mobileNavOpen);
    $('#nav-overlay').classList.toggle('active', state.mobileNavOpen);
    document.body.classList.toggle('nav-open', state.mobileNavOpen);
  }

  function closeMobileNav() {
    state.mobileNavOpen = false;
    document.querySelector('.nav-links').classList.remove('open');
    $('#nav-overlay').classList.remove('active');
    document.body.classList.remove('nav-open');
  }

  function toggleMobileFilter() {
    state.mobileFilterOpen = !state.mobileFilterOpen;
    $('#filters-sidebar').classList.toggle('open', state.mobileFilterOpen);
  }

  // ============================================================
  // HOME
  // ============================================================
  function initHome() {
    const featuredContainer = $('#featured-listings');
    if (featuredContainer) {
      const featured = AppData.listings.filter(l => l.featured).slice(0, 4);
      featuredContainer.innerHTML = featured.map(l => `
        <div class="listing-card" onclick="App.navigate('listings')" style="cursor:pointer;">
          <div class="listing-card-header">
            <div>
              <div class="business-name">${escapeHtml(l.name)}</div>
              <div class="rating-stars">${renderStars(l.rating)} ${l.rating}</div>
            </div>
            <div class="badges">
              <span class="badge badge-verified">✓ موثق</span>
              <span class="badge badge-featured">★ مميز</span>
            </div>
          </div>
          <div class="listing-card-body">
            <div class="specialization">🔧 ${escapeHtml(l.specialization)}</div>
            <div class="meta">
              <span class="meta-item"><strong>المنطقة:</strong> ${escapeHtml(l.district)}</span>
              <span class="meta-item"><strong>نوع المركبة:</strong> ${AppData.getVehicleTypeName(l.vehicleType)}</span>
            </div>
            <div class="description">${escapeHtml(l.description)}</div>
          </div>
          <div class="listing-card-actions">
            <a href="tel:${l.phone}" class="btn btn-secondary btn-sm" title="اتصال هاتفي">📞 ${l.phone}</a>
            <a href="https://wa.me/${l.whatsapp}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" title="واتساب">💬 واتساب</a>
          </div>
        </div>
      `).join('');
    }
    animateCounters();
  }

  function animateCounters() {
    const s = AppData.stats;
    animateCounter('hero-count-total', s.total, 2000);
    animateCounter('hero-count-verified', s.verified, 2000);
    animateCounter('hero-count-districts', Object.values(AppData.districts).flat().length, 2000);
  }

  function animateCounter(id, target, duration) {
    const el = document.getElementById(id);
    if (!el) return;
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(0 + (target - 0) * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ============================================================
  // INIT
  // ============================================================
  function init() {
    loadState();
    populateFilters();
    initAddListingForm();
    initKeyboard();

    navigate('home');
    initHome();

    // Hero search
    const heroBtn = $('#hero-search-btn');
    if (heroBtn) heroBtn.addEventListener('click', searchNow);
    const heroInput = $('#hero-search-input');
    if (heroInput) heroInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') searchNow(); });

    // Regular search
    const searchBtn = $('#search-btn');
    if (searchBtn) searchBtn.addEventListener('click', searchNow);
    const searchInput = $('#search-input');
    if (searchInput) searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') searchNow(); });

    // Back to top
    const backBtn = $('#back-to-top');
    if (backBtn) {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            backBtn.classList.toggle('visible', window.scrollY > 400);
            ticking = false;
          });
          ticking = true;
        }
      });
      backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Close mobile nav on link click
    $$('.nav-links a').forEach(a => {
      a.addEventListener('click', closeMobileNav);
    });
  }

  // ============================================================
  // PUBLIC API
  // ============================================================
  window.App = {
    navigate,
    goToPage,
    applyFilters,
    resetFilters,
    applySort,
    searchNow,
    filterByCategory,
    filterByVehicle,
    filterByProvince,
    toggleMobileNav,
    closeMobileNav,
    toggleMobileFilter,
    showLoginModal,
    hideLoginModal,
    handleLogin,
    handleLogout,
    renderAdminTab,
    toggleVerify,
    deleteListing,
    openAdminEdit,
    closeAdminEdit,
    saveAdminEdit,
    approveListing,
    rejectListing,
    searchAdmin,
    showToast
  };

  // ============================================================
  // BOOT
  // ============================================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
