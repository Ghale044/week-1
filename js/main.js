/* js/main.js – shared code used on every page */

// Show a small pop-up message in the bottom-right corner
function showToast(message) {
  var toastEl = document.getElementById('siteToast');
  var messageEl = document.getElementById('toastMessage');
  if (!toastEl || !messageEl || !window.bootstrap) return;
  messageEl.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 }).show();
}

// Who is logged in? "Remember me" users are in localStorage,
// everyone else is in sessionStorage (cleared when the browser closes).
function getCurrentUser() {
  try {
    var saved = sessionStorage.getItem('nutriplanCurrentUser') ||
                localStorage.getItem('nutriplanCurrentUser');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
}

function logOut() {
  try {
    sessionStorage.removeItem('nutriplanCurrentUser');
    localStorage.removeItem('nutriplanCurrentUser');
  } catch (e) { }
}

$(function () {

  // Current year in the footer
  $('.year').text(new Date().getFullYear());

  // Today's date (used on the tracker page)
  $('#todayDate').text(new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }));

  // Close the mobile menu after a link is clicked
  $('#mainNav .nav-link').on('click', function () {
    var nav = document.getElementById('mainNav');
    if (nav && nav.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });

  // If someone is logged in, swap "Log in / Sign up" for "Hi, name / Log out"
  var user = getCurrentUser();
  if (user) {
    var $greeting = $('<span class="nav-greeting"></span>').text('Hi, ' + user.name.split(' ')[0]);
    var $logout = $('<button type="button" class="btn btn-outline-dark btn-sm px-3">Log out</button>');

    $logout.on('click', function () {
      logOut();
      showToast('You have been logged out.');
      setTimeout(function () { window.location.href = 'index.html'; }, 800);
    });

    $('#authNav').empty().append($greeting, ' ', $logout);
  }
});
