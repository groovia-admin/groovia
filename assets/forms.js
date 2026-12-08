/* Shared behaviour for the site's Web3Forms forms.
 *
 * Three jobs, in this order on submit:
 *   1. Honeypot  — a field no person can see. Filled means a bot.
 *   2. Time trap — a form completed faster than a person could type is a bot.
 *   3. Fallback  — if the Web3Forms key is missing or still the placeholder,
 *                  fall back to a prefilled mailto so nothing typed is lost.
 * Plus a double-submit guard, so one slow network does not create two requests.
 *
 * Note: Web3Forms documents the `botcheck` honeypot as deprecated and says a
 * captcha is stronger. These layers stop naive bots at zero cost to the user.
 * If real spam arrives, enable hCaptcha on the form at app.web3forms.com. */
(function () {
  var PLACEHOLDER = 'YOUR_WEB3FORMS_KEY_HERE';
  var MIN_SECONDS = 3;

  function show(el, message) {
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
  }

  var forms = document.querySelectorAll('form[data-fallback-email]');
  Array.prototype.forEach.call(forms, function (form) {
    var loadedAt = Date.now();
    var submitted = false;

    var keyField = form.querySelector('input[name="access_key"]');
    var key = keyField ? keyField.value.trim() : '';
    var usingFallback = !key || key === PLACEHOLDER;

    var noticeId = form.getAttribute('data-fallback-notice');
    var notice = noticeId ? document.getElementById(noticeId) : null;
    if (usingFallback && notice) notice.hidden = false;

    var errorId = form.getAttribute('data-error');
    var error = errorId ? document.getElementById(errorId) : null;

    var subject = form.getAttribute('data-fallback-subject') || 'Website form';
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      if (error) error.hidden = true;

      /* 1. Honeypot. Silent: a bot gets no feedback to adapt to. */
      /* A checkbox reports value "on" even when unchecked, so test the right
         property for the type or every real submission is thrown away. */
      var pot = form.querySelector('input[name="botcheck"]');
      var potFilled = pot && (pot.type === 'checkbox' ? pot.checked : !!pot.value.trim());
      if (potFilled) {
        event.preventDefault();
        return;
      }

      /* 2. Time trap. Recoverable: a person is told, and can simply submit again. */
      if ((Date.now() - loadedAt) / 1000 < MIN_SECONDS) {
        event.preventDefault();
        show(error, 'That was submitted unusually fast. Please take a moment and try again.');
        return;
      }

      /* 3. Double submit. */
      if (submitted) {
        event.preventDefault();
        return;
      }

      if (usingFallback) {
        event.preventDefault();
        var lines = [subject, ''];
        var fields = form.querySelectorAll('input:not([type="hidden"]):not([name="botcheck"]), select, textarea');
        Array.prototype.forEach.call(fields, function (el) {
          var label = el.id ? form.querySelector('label[for="' + el.id + '"]') : null;
          var name = label ? label.textContent.replace(/\s+/g, ' ').trim() : el.name;
          lines.push(name + ': ' + (el.value.trim() || 'Not provided'));
        });
        window.location.href = 'mailto:' + form.getAttribute('data-fallback-email')
          + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(lines.join('\n'));
        return;
      }

      /* Real submit. Lock after the browser has taken it, never before. */
      submitted = true;
      if (button) {
        window.setTimeout(function () {
          button.disabled = true;
          button.textContent = 'Sending…';
        }, 0);
      }
    });
  });
})();
