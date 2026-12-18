(() => {
  'use strict';

  const THEME_KEY = 'abdul-profile-theme';
  const NOTIFICATION_DURATION = 4000;
  const CONTACT_EMAIL = 'abdulkheeyan@gmail.com';
  const CONTACT_SUBJECT = 'Professional opportunity';
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const copyButton = document.getElementById('copy-email');
  const contactLink = document.getElementById('contact-link');
  const contactAddress = document.getElementById('contact-address');
  const notification = document.getElementById('notification');
  const systemTheme = window.matchMedia?.('(prefers-color-scheme: light)');
  let manualTheme = readTheme();
  let notificationTimer;
  let notificationFrame;

  // Storage can be unavailable in private browsing or restricted environments.
  function readTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      return null;
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (!themeToggle) return;

    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    const label = themeToggle.querySelector('.theme-label');
    const icon = themeToggle.querySelector('use');
    if (label) label.textContent = `${nextTheme === 'light' ? 'Light' : 'Dark'} mode`;
    if (icon) icon.setAttribute('href', `#icon-${nextTheme === 'light' ? 'sun' : 'moon'}`);
  }

  function selectTheme(theme) {
    manualTheme = theme;
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // The current session still uses the selected theme if storage is blocked.
    }
  }

  // Clear the live region before announcing a repeated result.
  function showNotification(message, type) {
    if (!notification) return;
    window.clearTimeout(notificationTimer);
    window.cancelAnimationFrame(notificationFrame);
    notification.className = 'notification';
    notification.textContent = '';
    notificationFrame = window.requestAnimationFrame(() => {
      notification.textContent = message;
      notification.classList.add(type, 'is-visible');
      notificationTimer = window.setTimeout(() => {
        notification.className = 'notification';
        notification.textContent = '';
      }, NOTIFICATION_DURATION);
    });
  }

  function configureContactActions() {
    // Open Gmail's compose view in a new tab instead of launching a local mail app.
    const gmailUrl = new URL('https://mail.google.com/mail/');
    gmailUrl.searchParams.set('view', 'cm');
    gmailUrl.searchParams.set('fs', '1');
    gmailUrl.searchParams.set('to', CONTACT_EMAIL);
    gmailUrl.searchParams.set('su', CONTACT_SUBJECT);
    if (contactLink) {
      contactLink.href = gmailUrl.toString();
      contactLink.target = '_blank';
      contactLink.rel = 'noopener noreferrer';
    }
    if (contactAddress) contactAddress.textContent = CONTACT_EMAIL;
  }

  async function writeToClipboard(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }

    // This fallback supports browsers that block the modern Clipboard API.
    const temporaryField = document.createElement('textarea');
    temporaryField.value = text;
    temporaryField.setAttribute('readonly', '');
    temporaryField.style.position = 'fixed';
    temporaryField.style.opacity = '0';
    document.body.appendChild(temporaryField);
    temporaryField.select();

    if (!document.execCommand('copy')) {
      temporaryField.remove();
      throw new Error('Clipboard unavailable');
    }
    temporaryField.remove();
  }

  async function copyEmail() {
    try {
      await writeToClipboard(CONTACT_EMAIL);
      showNotification('Email copied to clipboard.', 'success');
    } catch {
      showNotification('Could not copy. Please select the email address manually.', 'error');
    }
  }

  function bindEvents() {
    themeToggle?.addEventListener('click', () => {
      selectTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
    copyButton?.addEventListener('click', copyEmail);
    contactLink?.addEventListener('click', () => {
      showNotification('Opening Gmail in a new tab...', 'success');
    });

    // Follow system changes until the visitor makes a manual selection.
    systemTheme?.addEventListener('change', (event) => {
      if (!manualTheme) applyTheme(event.matches ? 'light' : 'dark');
    });
  }

  configureContactActions();
  applyTheme(manualTheme || (systemTheme?.matches ? 'light' : 'dark'));
  bindEvents();
})();
