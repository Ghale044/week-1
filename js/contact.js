/* js/contact.js – validates the contact form, shows each request on the page,
   and keeps the requests in localStorage so they are still there after a refresh. */

$(function () {

  var STORAGE_KEY = 'nutriplanRequests';

  // ---------- 1. Load any saved requests ----------
  var requests = [];
  try {
    requests = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    requests = [];
  }

  function saveRequests() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    } catch (e) { /* storage may be blocked – the page still works */ }
  }

  // ---------- 2. Show the requests on the page ----------
  function addRequestToList(request, animate) {
    // .text() is used (not .html()) so anything the user typed is shown safely as text
    var $item = $('<li class="request-item"></li>');
    $item.append($('<strong></strong>').text(request.name + ' – ' + request.service));
    $item.append($('<span></span>').text(request.email + ' · ' + request.time));
    $item.append($('<p></p>').text(request.message));
    $item.append($('<small></small>').text('Sent ' + request.date));

    $('#requestList').prepend($item);
    if (animate) {
      $item.hide().slideDown(400);
    }
  }

  function updateEmptyState() {
    $('#noRequests').prop('hidden', requests.length > 0);
    $('#clearRequests').prop('hidden', requests.length === 0);
  }

  $.each(requests, function (i, request) {
    addRequestToList(request, false);
  });
  updateEmptyState();

  // ---------- 3. Validation helpers ----------
  function showError(fieldId, message) {
    $('#' + fieldId).addClass('is-invalid').attr('aria-invalid', 'true');
    $('#' + fieldId + 'Error').text(message);
  }

  function clearError(fieldId) {
    $('#' + fieldId).removeClass('is-invalid').removeAttr('aria-invalid');
    $('#' + fieldId + 'Error').text('');
  }

  // Returns a list of problems: [{ id: 'email', message: '...' }, ...]
  function validateForm() {
    var errors = [];
    var name = $('#fullName').val().trim();
    var email = $('#email').val().trim();
    var phone = $('#phone').val().replace(/\s/g, '');   // ignore spaces
    var message = $('#message').val().trim();

    if (name.length < 2) {
      errors.push({ id: 'fullName', message: 'Enter your full name.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ id: 'email', message: 'Enter a valid email address, like name@example.com.' });
    }
    if (phone !== '' && !/^(\+44|0)7\d{9}$/.test(phone)) {
      errors.push({ id: 'phone', message: 'Enter a UK mobile number, like 07123 456789.' });
    }
    if ($('#service').val() === '') {
      errors.push({ id: 'service', message: 'Choose what we can help with.' });
    }
    if (!$('input[name="time"]:checked').length) {
      errors.push({ id: 'time', focusId: 'timeMorning', message: 'Choose a preferred contact time.' });
    }
    if (message.length < 10) {
      errors.push({ id: 'message', message: 'Your message must be at least 10 characters.' });
    }
    if (!$('#consent').is(':checked')) {
      errors.push({ id: 'consent', message: 'Tick the box to agree to us storing your details.' });
    }
    return errors;
  }

  // ---------- 4. Handle the submit ----------
  $('#contactForm').on('submit', function (event) {
    event.preventDefault();

    // Clear old errors first
    $.each(['fullName', 'email', 'phone', 'service', 'time', 'message', 'consent'], function (i, id) {
      clearError(id);
    });
    $('#errorList').empty();

    var errors = validateForm();

    if (errors.length > 0) {
      // Show each error under its field AND as a clickable link in the summary
      $.each(errors, function (i, err) {
        showError(err.id, err.message);
        var target = err.focusId || err.id;
        var $link = $('<a></a>').attr('href', '#' + target).text(err.message);
        $('#errorList').append($('<li></li>').append($link));
      });
      // Move keyboard / screen-reader focus to the summary so the user hears the problems
      $('#errorSummary').prop('hidden', false).trigger('focus');
      return;
    }

    $('#errorSummary').prop('hidden', true);

    // Build the request object and save it
    var request = {
      name: $('#fullName').val().trim(),
      email: $('#email').val().trim(),
      service: $('#service').val(),
      time: $('input[name="time"]:checked').val(),
      message: $('#message').val().trim(),
      date: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
    };
    requests.push(request);
    saveRequests();

    // Update the page without reloading
    addRequestToList(request, true);
    updateEmptyState();
    this.reset();
    $('#messageCount').text('0 / 500 characters');
    showToast('Thanks ' + request.name + ', your request has been sent!');
  });

  // ---------- 5. Small extras ----------
  // Clicking a link in the error summary focuses that field
  $('#errorList').on('click', 'a', function (event) {
    event.preventDefault();
    $($(this).attr('href')).trigger('focus');
  });

  // Remove an error as soon as the user fixes the field
  $('#contactForm').on('input change', 'input, select, textarea', function () {
    var id = this.type === 'radio' ? 'time' : this.id;
    clearError(id);
  });

  // Live character counter for the message box
  $('#message').on('input', function () {
    $('#messageCount').text($(this).val().length + ' / 500 characters');
  });

  // Clear all saved requests
  $('#clearRequests').on('click', function () {
    requests = [];
    saveRequests();
    $('#requestList').children().fadeOut(300, function () { $(this).remove(); });
    updateEmptyState();
    showToast('All requests cleared.');
  });

});
