// A tap in a small box of letters selects what is in it, so typing replaces it
// (the studio, the home page's first screen and the thread chart). The first tap
// selects, a second one puts the caret where it lands, and dragging over part of
// the letters is left alone.
//
// A tap selects when it ends (on click), never on the focus it causes. Safari sees
// a press on selected text as a wish to clear it, and puts the caret down after the
// click, so selecting early undoes itself there. Only focus that comes some other
// way (a label, a script) selects at once; the Tab key already does.
export function selectOnTap(input: HTMLInputElement | null | undefined): void {
  if (!input || input.dataset.selectOnTap) return;
  input.dataset.selectOnTap = '1';
  let arriving = false;
  const all = () => {
    if (input.value) input.setSelectionRange(0, input.value.length);
  };
  input.addEventListener('pointerdown', () => {
    arriving = document.activeElement !== input;
  });
  input.addEventListener('pointercancel', () => {
    arriving = false; // the finger was scrolling the page
  });
  input.addEventListener('focus', () => {
    if (!arriving) all();
  });
  input.addEventListener('click', () => {
    if (arriving && input.selectionStart === input.selectionEnd) all();
    arriving = false;
  });
}
