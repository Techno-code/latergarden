const typingNormal = document.getElementById('typing-normal');
const typingHighlight = document.getElementById('typing-highlight');

if (typingNormal && typingHighlight) {
  const normalText = 'hi! i’m ';
  const highlightText = 'Songyang';

  const fullText = normalText + highlightText;

  let index = 0;

  function typeText() {
    if (index < fullText.length) {
      if (index < normalText.length) {
        typingNormal.textContent += fullText[index];
      } else {
        typingHighlight.textContent += fullText[index];
      }

      index++;
      setTimeout(typeText, 110);
    }
  }

  setTimeout(typeText, 1900);
}
