export function createButton(label, action, { hint, primary = false } = {}) {
  const item = document.createElement('button');
  item.type = 'button';
  item.className = 'ui-button' + (primary ? ' primary' : '');
  item.textContent = label;
  if (hint) {
    const small = document.createElement('small');
    small.textContent = hint;
    item.append(small);
  }
  item.onclick = action;
  return item;
}

let popupId = 0;

export function showPopup(title, message) {
  const dialog = document.createElement('dialog');
  dialog.className = 'ui-popup';
  const heading = document.createElement('h2');
  heading.id = 'ui-popup-title-' + ++popupId;
  heading.textContent = title;
  dialog.setAttribute('aria-labelledby', heading.id);
  const body = document.createElement('p');
  body.textContent = message;
  const close = createButton('닫기', () => dialog.close(), { primary: true });
  close.autofocus = true;
  dialog.append(heading, body, close);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
