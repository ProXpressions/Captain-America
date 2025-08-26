export const splitTextIntoWords = (selector) => {
  const element = document.querySelector(selector);
  if (!element) return [];
  const words = element.textContent
    .split(/\s+/)
    .filter((word) => word.length > 0);
  element.innerHTML = "";
  return words.map((word) => {
    const wrapper = document.createElement("div");
    wrapper.style.display = "inline-block";
    const wordSpan = document.createElement("span");
    wordSpan.textContent = word;
    wordSpan.style.display = "inline-block";
    wrapper.appendChild(wordSpan);
    // Add a space after the word
    wrapper.insertAdjacentText("afterend", "\u00A0");
    element.appendChild(wrapper);
    return wordSpan;
  });
};
