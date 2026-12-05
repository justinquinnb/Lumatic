/**
 * Scales down the font size of an element until it fits within the element's width.'
 * @param element the element to scale down the font size of
 * @param maxFontSize the maximum font size to scale up to
 * @param minFontSize the minimum font size to scale down to
 * @param padding the amount of padding to add to the font size
 */
export function fitTextToElement(
    element: HTMLElement,
    maxFontSize: number,
    minFontSize: number,
    padding: number = 0
) {
  let fontSize = maxFontSize - padding;

  element.style.fontSize = `${fontSize}px`;

  while (element.scrollWidth > element.clientWidth && fontSize > minFontSize) {
    fontSize -= 1;
    element.style.fontSize = `${fontSize}px`;
  }
}
