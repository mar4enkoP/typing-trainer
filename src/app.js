import {renderAll, state} from "./view.js";
import {variants} from "./storage.js";

let textInput = document.getElementById('text-input');
let textDisplay = document.getElementById('text-display');

textInput.addEventListener('click', (event) => {
    textInput.focus()
});

window.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    if (isModifierKey(event)) return;
    const isInInput = document.activeElement === textInput || event.target === textInput;
    let key = event.key;
    if (key === 'Enter') key = '\n';
    // prevent default only when not typing
    if (!isInInput) event.preventDefault();

    const spans = textDisplay.querySelectorAll('span');
    if (!state.char || !state.char.length || state.currentIndex >= state.char.length || !spans.length) return;
    const expected = state.char[state.currentIndex];
    if (key === expected) {
        spans[state.currentIndex].style.color = '#49eda0';
        state.currentIndex++;
    } else {
        spans[state.currentIndex].style.color = '#e83f3f';
    }
})

function isModifierKey(event) {
    const nonPrintable = [
        'Shift', 'Control', 'Alt', 'Meta', 'CapsLock',
        'Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
        'Home', 'End', 'PageUp', 'PageDown', 'Insert', 'Pause', 'ContextMenu'
    ];

    if (nonPrintable.includes(event.key)) return true;
    if (event.key.startsWith('F') && event.key.length <= 3 && !isNaN(event.key.slice(1)))
        return true;
    return false;
}

document.addEventListener('DOMContentLoaded', () => renderAll(variants[0], variants));

// extra safety: re-focus on full load
window.addEventListener('load', () => {
    textInput && textInput.focus({preventScroll: true});
});

// when the intro animation finishes, ensure the input has focus
const menuContainer = document.querySelector('.menu-container');
if (menuContainer) {
    menuContainer.addEventListener('animationend', () => {
        textInput && textInput.focus({preventScroll: true});
    });
}
