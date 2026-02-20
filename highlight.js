function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderHighlightedParagraph(targetText, typedText) {
  let html = "";
  let correctChars = 0;
  let errors = 0;

  for (let i = 0; i < targetText.length; i += 1) {
    const expectedChar = targetText[i];
    const typedChar = typedText[i];

    if (typedChar === undefined) {
      const cls = i === typedText.length ? "char-current" : "char-pending";
      html += `<span class="${cls}">${escapeHtml(expectedChar)}</span>`;
      continue;
    }

    if (typedChar === expectedChar) {
      correctChars += 1;
      html += `<span class="char-correct">${escapeHtml(expectedChar)}</span>`;
      continue;
    }

    errors += 1;
    html += `<span class="char-incorrect">${escapeHtml(expectedChar)}</span>`;
  }

  if (typedText.length > targetText.length) {
    const extraCount = typedText.length - targetText.length;
    errors += extraCount;
    const extra = escapeHtml(typedText.slice(targetText.length));
    html += `<span class="char-extra">${extra}</span>`;
  }

  return {
    html,
    correctChars,
    errors
  };
}

window.TypingHighlight = {
  renderHighlightedParagraph
};
