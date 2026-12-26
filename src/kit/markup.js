/* Text of a lesson card. The first character of a line is its marker:
     "= " pattern   "> English | Vietnamese" example   "! wrong | why" mistake   "- " bullet
     "# a | b | c" row of a table, the first row is its head */
const LINE_BLOCKS = {
  '=': ['<div class="pattern">', '</div>', (text) => `<p>${text}</p>`],
  '>': [
    '<ul class="examples">',
    '</ul>',
    (text) => {
      const [english, vietnamese] = text.split('|').map((part) => part.trim());
      return `<li>${speakButton(english)}<span><b lang="en">${english}</b><small>${vietnamese}</small></span></li>`;
    },
  ],
  '!': [
    '<ul class="mistakes">',
    '</ul>',
    (text) => {
      const [wrong, why] = text.split('|').map((part) => part.trim());
      return `<li><s lang="en">${wrong}</s><small>${why}</small></li>`;
    },
  ],
  '#': [
    '<div class="table"><table>',
    '</table></div>',
    (text) =>
      `<tr>${text
        .split('|')
        .map((cell) => `<td>${cell.trim()}</td>`)
        .join('')}</tr>`,
  ],
  '-': ['<ul class="bullets">', '</ul>', (text) => `<li>${text}</li>`],
};

const renderText = (text) => {
  let html = '';
  let current = '';
  for (const line of text.trim().split('\n')) {
    const marker = /^[=>!#-] /.test(line) ? line[0] : '';
    if (marker !== current) {
      html += (LINE_BLOCKS[current]?.[1] || '') + (LINE_BLOCKS[marker]?.[0] || '');
      current = marker;
    }
    html += marker ? LINE_BLOCKS[marker][2](line.slice(2)) : `<p>${line}</p>`;
  }
  return html + (LINE_BLOCKS[current]?.[1] || '');
};
