document.addEventListener('DOMContentLoaded', () => {
  // ==========================
  // YEAR & NAV MENU
  // ==========================
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById('navToggle');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const nav = document.querySelector('.nav-list');
      if (nav) nav.classList.toggle('open');
    });
  }

  // ==========================
  // SLIDER
  // ==========================
  const slides = Array.from(document.querySelectorAll('.slide'));
  let current = 0;
  let sliderTimer = null;

  const showSlide = (index) => {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    current = index;
  };
  const nextSlide = () => showSlide((current + 1) % slides.length);
  const prevSlide = () => showSlide((current - 1 + slides.length) % slides.length);

  const ns = document.getElementById('nextSlide');
  const ps = document.getElementById('prevSlide');
  if (ns) ns.addEventListener('click', () => { nextSlide(); resetTimer(); });
  if (ps) ps.addEventListener('click', () => { prevSlide(); resetTimer(); });

  const startTimer = () => { sliderTimer = setInterval(nextSlide, 5000); };
  const resetTimer = () => { clearInterval(sliderTimer); startTimer(); };
  if (slides.length) { showSlide(0); startTimer(); }

  // ==========================
  // COURSE MODAL (Đăng ký khóa học)
  // ==========================
  const modal = document.getElementById('signupModal');
  const openBtns = Array.from(document.querySelectorAll('#openModalBtn, #openModalBtn2, .openModalCourse'));
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const modalMsg = document.getElementById('modalMsg');

  openBtns.forEach(b => b.addEventListener('click', (e) => {
    const course = e.currentTarget.dataset && e.currentTarget.dataset.course;
    if (course) {
      const sel = document.querySelector('#signupForm select[name="course"]');
      if (sel) sel.value = course;
    }
    if (modal) modal.classList.add('show');
  }));

  function closeModal() {
    if (modal) {
      modal.classList.remove('show');
      modalMsg.textContent = '';
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  // --- Gửi Form Đăng ký Khóa học ---
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (modalMsg) modalMsg.textContent = 'Đang gửi...';
      const formData = new FormData(signupForm);
      try {
        const resp = await fetch(signupForm.action, { method: 'POST', body: formData });
        if (resp.ok) {
          const data = await resp.json();
          modalMsg.textContent = data.message || 'Đăng ký thành công!';
        } else {
          modalMsg.textContent = 'Đã gửi (mô phỏng). Chúng tôi sẽ liên hệ bạn sớm.';
        }
      } catch (err) {
        modalMsg.textContent = 'Không thể kết nối server, đăng ký ở chế độ mô phỏng.';
      }
      signupForm.reset();
      setTimeout(() => closeModal(), 2000);
    });
  }

  // ==========================
  // FORM LIÊN HỆ (LEAD FORM)
  // ==========================
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(leadForm);
      try {
        const r = await fetch('submit_form.php', { method: 'POST', body: fd });
        if (r.ok) alert('Cảm ơn! Chúng tôi đã nhận thông tin.');
        else alert('Gửi ở chế độ mô phỏng. Cảm ơn bạn!');
      } catch (err) {
        alert('Lỗi kết nối. Gửi ở chế độ mô phỏng.');
      }
      leadForm.reset();
    });
  }

  // ==========================
  // LOGIN & REGISTER MODAL
  // ==========================
  const authModal = document.getElementById('auth-modal');
  const loginTab = document.getElementById('tab-login');
  const registerTab = document.getElementById('tab-register');
  const loginFormEl = document.getElementById('login-form');
  const registerFormEl = document.getElementById('register-form');
  const closeModalBtn = document.querySelector('.auth-modal__close');

  // --- Mở Modal từ nút ☰ ---
  const openAuthButtons = document.querySelectorAll('.header__nav-link');
  openAuthButtons.forEach(link => {
    link.addEventListener('click', e => {
      const target = e.target.textContent.trim();
      authModal.style.display = "flex";
      if (target === "Đăng nhập") {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginFormEl.style.display = 'block';
        registerFormEl.style.display = 'none';
      } else if (target === "Đăng ký") {
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
        loginFormEl.style.display = 'none';
        registerFormEl.style.display = 'block';
      }
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', () => { authModal.style.display = "none"; });
  const overlay = document.querySelector('.auth-modal__overlay');
  if (overlay) overlay.addEventListener('click', () => { authModal.style.display = "none"; });

  // --- Chuyển tab LOGIN / REGISTER ---
  if (loginTab && registerTab) {
    loginTab.addEventListener('click', () => {
      loginTab.classList.add('active');
      registerTab.classList.remove('active');
      loginFormEl.style.display = 'block';
      registerFormEl.style.display = 'none';
    });
    registerTab.addEventListener('click', () => {
      registerTab.classList.add('active');
      loginTab.classList.remove('active');
      registerFormEl.style.display = 'block';
      loginFormEl.style.display = 'none';
    });
  }

  // ==========================
  // LOCAL ACCOUNTS
  // ==========================
  const defaultAccounts = [
    { username: "sinhvien1", email: "sinhvien1@unifaq.edu.vn", password: "123456" },
    { username: "admin", email: "admin@unifaq.edu.vn", password: "admin123" }
  ];

  function getStoredAccounts() {
    const stored = localStorage.getItem('accounts');
    if (stored) return JSON.parse(stored);
    return [...defaultAccounts];
  }

  function saveAccounts(accounts) {
    localStorage.setItem('accounts', JSON.stringify(accounts));
  }

  // ==========================
  // LOGIN
  // ==========================
  if (loginFormEl) {
    loginFormEl.addEventListener('submit', (event) => {
      event.preventDefault();
      const usernameInput = document.getElementById('username').value.trim();
      const passwordInput = document.getElementById('password').value.trim();

      const accounts = getStoredAccounts();
      const userFound = accounts.find(acc =>
        (acc.username === usernameInput || acc.email === usernameInput) &&
        acc.password === passwordInput
      );

      if (userFound) {
        localStorage.setItem('loggedInUser', JSON.stringify(userFound));
        // ✅ Chuyển sang trang user.html
        window.location.href = "http://localhost/merged_project_final/ui/GreenPrep_Advanced/user.html";
      } else {
        alert("❌ Sai tên đăng nhập hoặc mật khẩu! Vui lòng thử lại.");
      }

      loginFormEl.reset();
    });
  }

  // ==========================
  // REGISTER
  // ==========================
  if (registerFormEl) {
    registerFormEl.addEventListener('submit', (event) => {
      event.preventDefault();

      const newUsername = document.getElementById('reg-username').value.trim();
      const newEmail = document.getElementById('reg-email').value.trim();
      const newPassword = document.getElementById('reg-password').value.trim();

      const accounts = getStoredAccounts();
      const exists = accounts.some(acc => acc.username === newUsername || acc.email === newEmail);

      if (exists) {
        alert("❌ Tên đăng nhập hoặc email đã tồn tại!");
      } else {
        accounts.push({ username: newUsername, email: newEmail, password: newPassword });
        saveAccounts(accounts);
        alert("🎉 Đăng ký thành công! Bạn có thể đăng nhập ngay bây giờ.");
        registerFormEl.reset();
        loginTab.click();
      }
    });
  }

  // ==========================
  // USER PAGE HANDLER (user.html)
  // ==========================
  function loadUserInfo() {
    const userData = localStorage.getItem('loggedInUser');
    const headerUser = document.getElementById('headerUser');
    const logoutBtn = document.getElementById('logoutBtn');

    if (!userData) {
      window.location.href = "./index.html";
      return;
    }

    const user = JSON.parse(userData);
    if (headerUser) headerUser.textContent = `Xin chào, ${user.username}!`;

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        window.location.href = "./index.html";
      });
    }
  }

  if (window.location.pathname.includes("user.html")) {
    loadUserInfo();
  }
});
