


document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. DYNAMIC TIME SLOTS GENERATOR (توليد المواعيد المتاحة ديناميكياً)
  // --------------------------------------------------------------------------
  const doctorSelect = document.getElementById('doctorSelect');
  const appointmentDate = document.getElementById('appointmentDate');
  const slotsGrid = document.getElementById('slotsGrid');
  const selectedTimeInput = document.getElementById('selectedTimeInput');

  // قائمة أوقات عينة للمواعيد
  const availableSlots = [
    '09:00 ص', '10:00 ص', '11:30 ص',
    '01:00 م', '03:00 م', '05:30 م',
    '07:00 م', '08:30 م'
  ];

  // إعداد الحد الأدنى لتاريخ اليوم فقط في خانة التاريخ
  if (appointmentDate) {
    const today = new Date().toISOString().split('T')[0];
    appointmentDate.setAttribute('min', today);
  }

  // تحديث خانات الأوقات عند تغيير الطبيب أو التاريخ
  function updateSlots() {
    if (!slotsGrid) return;

    const docVal = doctorSelect ? doctorSelect.value : '';
    const dateVal = appointmentDate ? appointmentDate.value : '';

    if (docVal && dateVal) {
      slotsGrid.innerHTML = ''; // تفريغ المحتوى السابق

      availableSlots.forEach(slot => {
        const slotBtn = document.createElement('div');
        slotBtn.classList.add('slot-btn');
        slotBtn.textContent = slot;

        slotBtn.addEventListener('click', () => {
          // إلغاء تحديد باقي الأوقات
          document.querySelectorAll('.slot-btn').forEach(btn => btn.classList.remove('selected'));
          // تحديد الوقت المختار
          slotBtn.classList.add('selected');
          if (selectedTimeInput) {
            selectedTimeInput.value = slot;
          }
        });

        slotsGrid.appendChild(slotBtn);
      });
    } else {
      slotsGrid.innerHTML = '<span class="slot-info">الرجاء اختيار الطبيب والتاريخ أولاً لعرض المواعيد الشاغرة.</span>';
      if (selectedTimeInput) selectedTimeInput.value = '';
    }
  }

  if (doctorSelect) doctorSelect.addEventListener('change', updateSlots);
  if (appointmentDate) appointmentDate.addEventListener('change', updateSlots);


  // --------------------------------------------------------------------------
  // 2. SYSTEM MODAL HANDLER (إدارة نافذة التنبيهات والمودال VIP)
  // --------------------------------------------------------------------------
  const modal = document.getElementById('systemModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBodyText = document.getElementById('modalBodyText');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function showModal(title, message) {
    if (modalTitle) modalTitle.textContent = title;
    if (modalBodyText) modalBodyText.textContent = message;
    if (modal) modal.classList.add('active');
  }

  function closeModal() {
    if (modal) modal.classList.remove('active');
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // إغلاق المودال عند النقر في الخفاء
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }


  // --------------------------------------------------------------------------
  // 3. MAIN BOOKING FORM SUBMISSION (معالجة نموذج حجز المواعيد)
  // --------------------------------------------------------------------------
  const mainBookingForm = document.getElementById('mainBookingForm');

  if (mainBookingForm) {
    mainBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const doctorName = doctorSelect.options[doctorSelect.selectedIndex].text;
      const date = appointmentDate.value;
      const time = selectedTimeInput ? selectedTimeInput.value : '';
      const patientName = document.getElementById('patientName').value;

      // التأكد من اختيار وقت الموعد
      if (!time) {
        showModal('تنبيه هام', 'يرجى اختيار الوقت المناسب للحجز من قائمة الأوقات المتاحة.');
        return;
      }

      // إظهار رسالة النجاح الفاخرة
      const successMessage = `شرفتنا أ. ${patientName}، تم تسجيل حجزك بنجاح مع (${doctorName}) بتاريخ ${date} الساعة ${time}. سنرسل لك تفاصيل التأكيد عبر البريد الإلكتروني.`;
      
      showModal('تم تأكيد الحجز بنجاح! ✨', successMessage);

      // إعادة إعادة تعيين النموذج
      mainBookingForm.reset();
      updateSlots();
    });
  }


  // --------------------------------------------------------------------------
  // 4. CONSULTATION FORM SUBMISSION (معالجة نموذج الاستشارات)
  // --------------------------------------------------------------------------
  const consultationForm = document.getElementById('consultationForm');

  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const consultUser = document.getElementById('consultUser').value;
      const consultTypeSelect = document.getElementById('consultType');
      const consultTypeText = consultTypeSelect.options[consultTypeSelect.selectedIndex].text;

      const successMsg = `أهلاً بك أ. ${consultUser}، تم استلام طلب (${consultTypeText}) بنجاح مع المرفقات. سيقوم الاستشاري المختص بمراجعة الحالة والرد عليك في أقرب وقت.`;

      showModal('تم إرسال الاستشارة الطبية 🩺', successMsg);
      consultationForm.reset();
    });
  }


  // --------------------------------------------------------------------------
  // 5. NAVBAR STICKY & SMOOTH SCROLL UI (تأثيرات الهيدر والتنقل السلس)
  // --------------------------------------------------------------------------
  const mainHeader = document.querySelector('.main-header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      if (mainHeader) mainHeader.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.12)';
    } else {
      if (mainHeader) mainHeader.style.boxShadow = 'var(--shadow-sm)';
    }
  });

  // تفعيل رابط القائمة حسب القسم النشط عند التصفح
  const navLinks = document.querySelectorAll('.main-nav a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

});