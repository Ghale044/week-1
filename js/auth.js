/* js/auth.js – log in and sign up (account.html)

   DEMO ONLY: there is no server, so accounts are kept in localStorage.
   A real website would send the details to a server over HTTPS and store
   passwords hashed in a database – never in the browser. */

$(function () {

  var USERS_KEY = 'nutriplanUsers';

  // ---------- Helpers ----------
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveUsers(users) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch (e) { }
  }

  // Remember me → localStorage (stays after closing the browser)
  // otherwise   → sessionStorage (cleared when the browser closes)
  function logIn(user, remember) {
    var data = JSON.stringify({ name: user.name, email: user.email });
    try {
      if (remember) {
        localStorage.setItem('nutriplanCurrentUser', data);
      } else {
        sessionStorage.setItem('nutriplanCurrentUser', data);
      }
    } catch (e) { }
  }

  function showError(id, message) {
    $('#' + id).addClass('is-invalid').attr('aria-invalid', 'true');
    $('#' + id + 'Error').text(message);
  }

  function clearErrors($form) {
    $form.find('.is-invalid').removeClass('is-invalid').removeAttr('aria-invalid');
    $form.find('.field-error').text('');
    $form.siblings('.form-message').removeClass('error success').text('');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ---------- Switching between the two tabs ----------
  function showPanel(name) {
    var isLogin = (name === 'login');
    $('#loginTab').toggleClass('active', isLogin).attr('aria-selected', isLogin);
    $('#signupTab').toggleClass('active', !isLogin).attr('aria-selected', !isLogin);
    $('#loginPanel').prop('hidden', !isLogin);
    $('#signupPanel').prop('hidden', isLogin);
    $(isLogin ? '#loginPanel' : '#signupPanel').hide().fadeIn(250);
  }

  $('#loginTab').on('click', function () { showPanel('login'); });
  $('#signupTab').on('click', function () { showPanel('signup'); });

  // account.html#signup opens the sign-up tab (used by the "Sign up" nav button)
  if (window.location.hash === '#signup') {
    showPanel('signup');
  }

  // Already logged in? Show a message instead of the forms
  var current = getCurrentUser();   // from main.js
  if (current) {
    $('#loginPanel, #signupPanel').prop('hidden', true);
    $('.account-tabs').hide();
    $('#loggedInText').text('Logged in as ' + current.email + '.');
    $('#loggedInBox').prop('hidden', false);
  }

  // ---------- SIGN UP ----------
  $('#signupForm').on('submit', function (event) {
    event.preventDefault();
    var $form = $(this);
    clearErrors($form);

    var name = $('#signupName').val().trim();
    var email = $('#signupEmail').val().trim().toLowerCase();
    var password = $('#signupPassword').val();
    var confirm = $('#signupConfirm').val();
    var valid = true;

    if (name.length < 2) {
      showError('signupName', 'Enter your full name.');
      valid = false;
    }
    if (!isValidEmail(email)) {
      showError('signupEmail', 'Enter a valid email address, like name@example.com.');
      valid = false;
    }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      showError('signupPassword', 'Use at least 8 characters with a letter and a number.');
      valid = false;
    }
    if (confirm !== password || confirm === '') {
      showError('signupConfirm', 'The passwords do not match.');
      valid = false;
    }

    var users = getUsers();
    var taken = users.some(function (u) { return u.email === email; });
    if (valid && taken) {
      showError('signupEmail', 'An account with this email already exists. Try logging in.');
      valid = false;
    }

    if (!valid) {
      $form.find('.is-invalid').first().trigger('focus');
      return;
    }

    var newUser = { name: name, email: email, password: password };
    users.push(newUser);
    saveUsers(users);
    logIn(newUser, false);

    showToast('Welcome to NutriPlan, ' + name.split(' ')[0] + '!');
    setTimeout(function () { window.location.href = 'planner.html'; }, 1000);
  });

  $('#showPasswords').on('change', function () {
    $('#signupPassword, #signupConfirm').attr('type', this.checked ? 'text' : 'password');
  });

  // ---------- LOG IN ----------
  $('#loginForm').on('submit', function (event) {
    event.preventDefault();
    var $form = $(this);
    clearErrors($form);

    var email = $('#loginEmail').val().trim().toLowerCase();
    var password = $('#loginPassword').val();
    var valid = true;

    if (!isValidEmail(email)) {
      showError('loginEmail', 'Enter the email address you signed up with.');
      valid = false;
    }
    if (password === '') {
      showError('loginPassword', 'Enter your password.');
      valid = false;
    }
    if (!valid) {
      $form.find('.is-invalid').first().trigger('focus');
      return;
    }

    var user = getUsers().find(function (u) {
      return u.email === email && u.password === password;
    });

    if (!user) {
      // Same message for both cases, so nobody can find out which emails are registered
      $('#loginMessage').addClass('error').text('Email or password is incorrect.');
      $('#loginPassword').val('').trigger('focus');
      return;
    }

    logIn(user, $('#rememberMe').is(':checked'));
    showToast('Welcome back, ' + user.name.split(' ')[0] + '!');
    setTimeout(function () { window.location.href = 'index.html'; }, 1000);
  });

  // Remove an error as soon as the user starts fixing it
  $('#loginForm, #signupForm').on('input', 'input', function () {
    $(this).removeClass('is-invalid').removeAttr('aria-invalid');
    $('#' + this.id + 'Error').text('');
  });

});
