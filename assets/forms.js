/* Shared behaviour for the site's Web3Forms forms.
 *
 * Three jobs, in this order on submit:
 *   1. Honeypot  — a field no person can see. Filled means a bot.
 *   2. Time trap — a form completed faster than a person could type is a bot.
 *   3. Validation — each field is checked and told, under the field itself,
 *                  what to fix. Native validation stays as the no-JS floor:
 *                  novalidate is set from here, so turning JS off restores it.
 *   4. Fallback  — if the Web3Forms key is missing or still the placeholder,
 *                  fall back to a prefilled mailto so nothing typed is lost.
 * Plus a double-submit guard, so one slow network does not create two requests.
 *
 * Note: Web3Forms documents the `botcheck` honeypot as deprecated and says a
 * captcha is stronger. These layers stop naive bots at zero cost to the user.
 * If real spam arrives, enable hCaptcha on the form at app.web3forms.com. */
(function () {
  var PLACEHOLDER = 'YOUR_WEB3FORMS_KEY_HERE';
  var MIN_SECONDS = 3;

  /* An Indian mobile number, however it was typed. Accepts +91, 0091, a
     leading 0, and any spacing or hyphens, because people type their own
     number the way they say it. The ten digits must start 6-9, which is the
     whole of the mobile range; landlines are not reachable on WhatsApp.
     Known limit: a landline written with its STD code is indistinguishable
     from a mobile written with a leading 0 — 079 2630 1234 and 0 9876543210
     are both eleven digits beginning with 0, and no length rule separates
     them. We accept both. Letting a landline through costs one phone call;
     rejecting a real mobile costs the lead, and that is the worse trade.

     This is a courtesy to the person filling the form, never a security
     control — the number is proved later by the one-time code. */
  function normalisePhoneIN(raw) {
    var d = String(raw).replace(/\D/g, '');
    if (d.length === 12 && d.slice(0, 2) === '91') d = d.slice(2);
    else if (d.length === 14 && d.slice(0, 4) === '0091') d = d.slice(4);
    else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : null;
  }

  function fieldError(field) {
    var id = field.getAttribute('aria-describedby');
    if (!id) return null;
    var el = null;
    id.split(/\s+/).forEach(function (one) {
      var node = document.getElementById(one);
      if (node && node.className.indexOf('field-error') !== -1) el = node;
    });
    return el;
  }

  function setFieldError(field, message) {
    var box = fieldError(field);
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (box) { box.textContent = message; box.hidden = false; }
    } else {
      field.removeAttribute('aria-invalid');
      if (box) { box.textContent = ''; box.hidden = true; }
    }
    return !message;
  }

  /* The message a single field should be showing, or '' if it is fine. */
  function messageFor(form, field) {
    var value = String(field.value || '').trim();
    var label = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
    var name = label
      ? label.textContent.replace(/\(optional\)/i, '').replace(/\s+/g, ' ').trim()
      : 'This';

    if (field.hasAttribute('required') && !value) return name + ' is needed.';
    if (!value) return '';
    if (field.getAttribute('data-validate') === 'phone-in' && !normalisePhoneIN(value)) {
      return 'Enter a 10-digit Indian mobile number, the one that has WhatsApp on it.';
    }
    if (field.type === 'email' && value.indexOf('@') < 1) {
      return 'That does not look like an email address.';
    }
    return '';
  }

  function fields(form) {
    return form.querySelectorAll(
      'input:not([type="hidden"]):not([name="botcheck"]), select, textarea');
  }

  /* Checks every field and returns the first that failed, or null. */
  function validate(form) {
    var first = null;
    Array.prototype.forEach.call(fields(form), function (field) {
      if (!setFieldError(field, messageFor(form, field)) && !first) first = field;
    });
    return first;
  }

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
    var buttonLabel = button ? button.textContent : '';

    /* From here the script owns validation, so the messages are ours and
       appear under the field. With JS off this line never runs and the
       browser's own required/pattern checks still apply. */
    form.setAttribute('novalidate', 'novalidate');

    /* Showing a message under a field makes the form taller, which moves the
       submit button down. On a phone that happens between the finger going
       down and the tap landing, so the tap misses — found in testing, where
       the click went nowhere. While the button is being pressed we leave the
       layout alone and let the submit handler do the validating. */
    var pressingSubmit = false;
    if (button) {
      button.addEventListener('pointerdown', function () { pressingSubmit = true; });
      button.addEventListener('pointerup', function () {
        window.setTimeout(function () { pressingSubmit = false; }, 0);
      });
    }

    /* Clear a field's message once the person starts fixing it, but do not
       show a new one while they are still typing. */
    Array.prototype.forEach.call(
      form.querySelectorAll('input:not([type="hidden"]), select, textarea'),
      function (field) {
        field.addEventListener('input', function () {
          if (field.getAttribute('aria-invalid') === 'true') setFieldError(field, '');
        });
        /* Check on leaving a field the person actually filled in. An empty
           field they have not reached yet is not a mistake. */
        field.addEventListener('blur', function (event) {
          if (pressingSubmit) return;
          if (event.relatedTarget && event.relatedTarget === button) return;
          if (String(field.value || '').trim()) {
            setFieldError(field, messageFor(form, field));
          }
        });
      });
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

      /* 3. Validation. The first field that failed takes focus, so a person
         on a phone is put where the work is rather than left to hunt. */
      var failed = validate(form);
      if (failed) {
        event.preventDefault();
        failed.focus();
        if (failed.scrollIntoView) failed.scrollIntoView({ block: 'center' });
        return;
      }

      /* 4. Double submit. */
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
        /* If the request never gets anywhere — a dead network, a blocked
           host — give the form back rather than leave a shopkeeper looking
           at "Sending…" for ever. */
        window.setTimeout(function () {
          if (!button.disabled) return;
          submitted = false;
          button.disabled = false;
          button.textContent = buttonLabel;
          show(error, 'That did not go through. Check your connection and try again, '
            + 'or write to ' + (form.getAttribute('data-fallback-email') || 'us') + '.');
        }, 20000);
      }
    });
  });
})();
