/* Web3Forms access keys are deployment config. If one is missing or still the
   placeholder, a form would POST into the void and the submission would be lost
   silently. Any form carrying data-fallback-email instead falls back to a
   prefilled mailto, so nothing a user typed is ever dropped. */
(function () {
  var PLACEHOLDER = 'YOUR_WEB3FORMS_KEY_HERE';

  var forms = document.querySelectorAll('form[data-fallback-email]');
  Array.prototype.forEach.call(forms, function (form) {
    var keyField = form.querySelector('input[name="access_key"]');
    if (!keyField) return;

    var key = keyField.value.trim();
    if (key && key !== PLACEHOLDER) return; /* Configured: submit normally. */

    var noticeId = form.getAttribute('data-fallback-notice');
    var notice = noticeId ? document.getElementById(noticeId) : null;
    if (notice) notice.hidden = false;

    var subject = form.getAttribute('data-fallback-subject') || 'Website form';

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var lines = [subject, ''];
      var fields = form.querySelectorAll('input:not([type="hidden"]), select, textarea');
      Array.prototype.forEach.call(fields, function (el) {
        var label = el.id ? form.querySelector('label[for="' + el.id + '"]') : null;
        var name = label ? label.textContent.replace(/\s+/g, ' ').trim() : el.name;
        lines.push(name + ': ' + (el.value.trim() || 'Not provided'));
      });

      window.location.href = 'mailto:' + form.getAttribute('data-fallback-email')
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  });
})();
