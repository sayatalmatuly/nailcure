document.addEventListener('DOMContentLoaded', () => {
  const toastContainer = document.createElement('div');
  toastContainer.id = 'toast-container';
  document.body.appendChild(toastContainer);

  const style = document.createElement('style');
  style.textContent = `
    #toast-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    }
    .toast {
      min-width: 280px;
      padding: 14px 20px;
      border-radius: 12px;
      color: #ffffff;
      font-family: "Mulish", sans-serif;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      pointer-events: auto;
      opacity: 0;
      transform: translateX(50px);
      transition: all 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .toast.show {
      opacity: 1;
      transform: translateX(0);
    }
    .toast.success {
      background-color: #2e7d32;
    }
    .toast.error {
      background-color: #d32f2f;
    }
    .form-input {
      width: 100%;
      padding: 14px 16px;
      border-radius: 12px;
      border: 1px solid #e5e5e5;
      background-color: #fafafa;
      font-size: 14px;
      color: #1a1918;
      font-family: "Mulish", sans-serif;
      outline: none;
      margin-bottom: 12px;
    }
    .form-input:focus {
      border-color: #1a1918;
      background-color: #fff;
    }
    .step-content {
      display: none;
    }
    .step-content.active {
      display: block;
    }
  `;
  document.head.appendChild(style);

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : '✕';
    toast.innerHTML = `<span style="font-weight:bold">${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => toast.remove());
    }, 4000);
  }

  const selectMaster = document.querySelector('.custom-select');
  const staffNames = document.querySelectorAll('.staff-name');
  if (selectMaster && staffNames.length > 0) {
    selectMaster.innerHTML = '<option value="">Любой свободный мастер</option>';
    staffNames.forEach(master => {
      const option = document.createElement('option');
      option.value = master.textContent.trim();
      option.textContent = master.textContent.trim();
      selectMaster.appendChild(option);
    });
  }

  const bookingContent = document.querySelector('.booking-content');
  if (!bookingContent) return;

  const sections = bookingContent.querySelectorAll('.section');
  if (sections.length >= 1) sections[0].classList.add('step-content', 'step-1', 'active');
  if (sections.length >= 2) sections[1].classList.add('step-content', 'step-1', 'active');

  const step2HTML = `
    <div class="section step-content step-2">
      <label>Выберите дату</label>
      <div class="chips-group date-chips"></div>
    </div>
    <div class="section step-content step-2">
      <label>Выберите время</label>
      <div class="chips-group time-chips">
        <button class="chip">10:00</button>
        <button class="chip">12:00</button>
        <button class="chip">14:00</button>
        <button class="chip">16:00</button>
        <button class="chip">18:00</button>
      </div>
    </div>
  `;

  const step3HTML = `
    <div class="section step-content step-3">
      <label>Ваши контактные данные</label>
      <input type="text" class="form-input user-name" placeholder="Ваше имя" />
      <input type="tel" class="form-input user-phone" placeholder="+7 (777) 000-00-00" />
    </div>
  `;

  const submitBtn = bookingContent.querySelector('.submit-btn');
  if (submitBtn) {
    submitBtn.insertAdjacentHTML('beforebegin', step2HTML + step3HTML);
  }

  const dateChipsContainer = bookingContent.querySelector('.date-chips');
  if (dateChipsContainer) {
    const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const dayName = days[d.getDay()];
      const dayNum = d.getDate();
      const monthName = months[d.getMonth()];
      
      const dateBtn = document.createElement('button');
      dateBtn.className = 'chip';
      dateBtn.textContent = `${dayName}, ${dayNum} ${monthName}`;
      dateChipsContainer.appendChild(dateBtn);
    }
  }

  let currentStep = 1;
  const stepBtns = document.querySelectorAll('.step-btn');

  function goToStep(stepNumber) {
    currentStep = stepNumber;
    stepBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx + 1 === currentStep);
    });

    document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll(`.step-${currentStep}`).forEach(el => el.classList.add('active'));

    if (submitBtn) {
      if (currentStep === 1) submitBtn.innerHTML = 'Далее: Дата и время &rarr;';
      else if (currentStep === 2) submitBtn.innerHTML = 'Далее: Контакты &rarr;';
      else if (currentStep === 3) submitBtn.innerHTML = 'Записаться &rarr;';
    }
  }

  stepBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      goToStep(index + 1);
    });
  });

  bookingContent.addEventListener('click', (e) => {
    if (e.target.classList.contains('chip')) {
      e.preventDefault();
      const parentGroup = e.target.closest('.chips-group');
      if (parentGroup) {
        parentGroup.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');
      }
    }
  });

  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();

      if (currentStep === 1) {
        const selectedService = bookingContent.querySelector('.step-1 .chip.active');
        if (!selectedService) {
          showToast('Пожалуйста, выберите услугу!', 'error');
          return;
        }
        goToStep(2);
      } else if (currentStep === 2) {
        const selectedDate = bookingContent.querySelector('.date-chips .chip.active');
        const selectedTime = bookingContent.querySelector('.time-chips .chip.active');
        if (!selectedDate || !selectedTime) {
          showToast('Выберите дату и время!', 'error');
          return;
        }
        goToStep(3);
      } else if (currentStep === 3) {
        const nameInput = bookingContent.querySelector('.user-name');
        const phoneInput = bookingContent.querySelector('.user-phone');

        if (!nameInput || !nameInput.value.trim()) {
          showToast('Введите ваше имя!', 'error');
          return;
        }
        if (!phoneInput || !phoneInput.value.trim()) {
          showToast('Введите номер телефона!', 'error');
          return;
        }

        showToast('Это не настоящий лендинг, но спасибо за интерес :)', 'success');
        
        nameInput.value = '';
        phoneInput.value = '';
        goToStep(1);
      }
    });
  }

  goToStep(1);
});