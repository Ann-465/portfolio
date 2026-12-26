(function () {
  'use strict';

  // Reveal animate-box elements on scroll and on load
  function revealBoxes() {
    var boxes = document.querySelectorAll('.animate-box');
    if (!boxes.length) return;

    function showElement(el) {
      el.classList.add('fadeInUp', 'animated-fast');
      el.style.opacity = '1';
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            showElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      boxes.forEach(function (box) {
        observer.observe(box);
      });
    } else {
      boxes.forEach(showElement);
    }
  }

  // Static contact form handler (mailto fallback with client-side validation)
  function initContactForm() {
    var form = document.getElementById('static-contact-form');
    if (!form) return;

    var statusEl = document.getElementById('form-status');
    var emailInput = document.getElementById('email');
    var phoneInput = document.getElementById('phonenumber');
    var fnameInput = document.getElementById('firstname');
    var lnameInput = document.getElementById('lastname');
    var commentInput = document.getElementById('comments');

    function setGroupState(groupId, feedbackId, isValid, message) {
      var group = document.getElementById(groupId);
      var feedback = document.getElementById(feedbackId);
      if (!group || !feedback) return;
      group.classList.remove('has-error', 'has-success');
      if (isValid) {
        group.classList.add('has-success');
        feedback.textContent = '';
      } else {
        group.classList.add('has-error');
        feedback.textContent = message;
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fname = fnameInput.value.trim();
      var lname = lnameInput.value.trim();
      var email = emailInput.value.trim();
      var phone = phoneInput.value.trim();
      var comments = commentInput.value.trim();

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var phoneRegex = /^[0-9]{10}$/;

      var ok = true;
      if (fname.length < 2) {
        setGroupState('fnameG', 'fnamefeedback', false, 'First name must be at least 2 characters.');
        ok = false;
      } else {
        setGroupState('fnameG', 'fnamefeedback', true, '');
      }

      if (lname.length < 2) {
        setGroupState('lnameG', 'lnamefeedback', false, 'Last name must be at least 2 characters.');
        ok = false;
      } else {
        setGroupState('lnameG', 'lnamefeedback', true, '');
      }

      if (!emailRegex.test(email)) {
        setGroupState('emailG', 'emailfeedback', false, 'Please enter a valid email address.');
        ok = false;
      } else {
        setGroupState('emailG', 'emailfeedback', true, '');
      }

      if (phone && !phoneRegex.test(phone)) {
        setGroupState('phoneG', 'phonefeedback', false, 'Phone number must be 10 digits (optional).');
        ok = false;
      } else {
        setGroupState('phoneG', 'phonefeedback', true, '');
      }

      if (!comments) {
        setGroupState('commentG', 'commentfeedback', false, 'Please enter a message.');
        ok = false;
      } else {
        setGroupState('commentG', 'commentfeedback', true, '');
      }

      if (!ok) {
        statusEl.className = 'alert alert-danger';
        statusEl.style.display = 'block';
        statusEl.textContent = 'Please fix the highlighted fields before sending.';
        return;
      }

      var subject = encodeURIComponent('Portfolio Contact from ' + fname + ' ' + lname);
      var body = encodeURIComponent(
        'Name: ' + fname + ' ' + lname + '\n' +
        'Email: ' + email + '\n' +
        (phone ? 'Phone: ' + phone + '\n' : '') +
        '\nMessage:\n' + comments
      );

      // Update the recipient email below to your preferred email address
      var recipient = 'your-email@example.com';
      statusEl.className = 'alert alert-success';
      statusEl.style.display = 'block';
      statusEl.innerHTML = 'Opening your email app with this message ready to send. ' +
        'If it does not open automatically, <a href="mailto:' + recipient + '?subject=' + subject + '&body=' + body + '">click here to compose your email</a>.';
      window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    revealBoxes();
    initContactForm();
  });
})();
