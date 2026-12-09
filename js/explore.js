$(function () {
  var $facts = $('.fact');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) $.fx.off = true;

  function updateControls() {
    var remaining = $facts.filter('[hidden]').length;
    $('#revealNext')
      .text(remaining > 0 ? 'Show fact ' + ($facts.length - remaining + 1) : 'All shown')
      .prop('disabled', remaining === 0);
  }

  $('#revealNext').on('click', function () {
    var $next = $facts.filter('[hidden]').first();
    if (!$next.length) return;
    $next.hide().removeAttr('hidden').slideDown(400);
    updateControls();
  });

  $('#revealAll').on('click', function () {
    $facts.filter('[hidden]').each(function (i) {
      $(this).hide().removeAttr('hidden').delay(i * 200).fadeIn(500);
    });
    updateControls();
  });

  $('.hotspot').on('click', function () {
    var idx = Number($(this).data('index'));
    var $target = $facts.eq(idx);
    if ($target.is('[hidden]')) {
      $target.hide().removeAttr('hidden').slideDown(400);
      updateControls();
    }
    $facts.removeClass('fact--active');
    $target.addClass('fact--active');
  });
});
