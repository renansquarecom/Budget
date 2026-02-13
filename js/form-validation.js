/* ==========================================
   MATHEUS REZENDE - ENGENHEIRO CIVIL
   Form Validation Script
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

  var form = document.getElementById('contactForm');
  if (!form) return;

  var successAlert = document.getElementById('formSuccess');
  var errorAlert = document.getElementById('formError');

  // ==========================================
  // Email Validation
  // ==========================================
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ==========================================
  // Phone Validation
  // ==========================================
  function isValidPhone(phone) {
    var digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 11;
  }

  // ==========================================
  // Clear Field Error
  // ==========================================
  function clearFieldError(field) {
    field.classList.remove('is-invalid');
    field.classList.remove('is-valid');
  }

  // ==========================================
  // Set Field Error
  // ==========================================
  function setFieldError(field) {
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');
  }

  // ==========================================
  // Set Field Valid
  // ==========================================
  function setFieldValid(field) {
    field.classList.add('is-valid');
    field.classList.remove('is-invalid');
  }

  // ==========================================
  // Validate Single Field
  // ==========================================
  function validateField(field) {
    var value = field.value.trim();

    switch (field.id) {
      case 'name':
        if (value.length < 3) {
          setFieldError(field);
          return false;
        }
        setFieldValid(field);
        return true;

      case 'email':
        if (!isValidEmail(value)) {
          setFieldError(field);
          return false;
        }
        setFieldValid(field);
        return true;

      case 'phone':
        if (!isValidPhone(value)) {
          setFieldError(field);
          return false;
        }
        setFieldValid(field);
        return true;

      case 'service':
        if (!value) {
          setFieldError(field);
          return false;
        }
        setFieldValid(field);
        return true;

      case 'message':
        if (value.length < 10) {
          setFieldError(field);
          return false;
        }
        setFieldValid(field);
        return true;

      default:
        return true;
    }
  }

  // ==========================================
  // Real-time Validation on Blur
  // ==========================================
  var fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(function (field) {
    field.addEventListener('blur', function () {
      if (this.value.trim() !== '') {
        validateField(this);
      }
    });

    field.addEventListener('input', function () {
      if (this.classList.contains('is-invalid')) {
        validateField(this);
      }
    });
  });

  // ==========================================
  // Show Loading State
  // ==========================================
  function showLoading() {
    var button = form.querySelector('button[type="submit"]');
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
    button.disabled = true;
  }

  // ==========================================
  // Hide Loading State
  // ==========================================
  function hideLoading() {
    var button = form.querySelector('button[type="submit"]');
    button.innerHTML = '<i class="bi bi-send me-2"></i>Enviar Mensagem';
    button.disabled = false;
  }

  // ==========================================
  // Form Submit Handler
  // ==========================================
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Hide previous alerts
    successAlert.classList.add('d-none');
    errorAlert.classList.add('d-none');

    // Validate all fields
    var isValid = true;
    var firstInvalid = null;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        isValid = false;
        if (!firstInvalid) {
          firstInvalid = field;
        }
      }
    });

    if (!isValid) {
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    // Show loading
    showLoading();

    // Simulate form submission (replace with EmailJS or backend integration)
    setTimeout(function () {
      hideLoading();

      // Show success message
      successAlert.classList.remove('d-none');
      form.reset();

      // Clear validation states
      fields.forEach(function (field) {
        clearFieldError(field);
      });

      // Scroll to success message
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // Hide success after 5 seconds
      setTimeout(function () {
        successAlert.classList.add('d-none');
      }, 5000);
    }, 1500);
  });

});
