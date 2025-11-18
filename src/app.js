import {renderVariant} from "./view.js";

let textInput = document.getElementById('text-input');
let textDisplay = document.getElementById('text-display');
const bottomMenu = document.getElementById('bottom-menu');
let buttonsVariant;

let textValue = "Typing consistently every single day helps develop automatic muscle memory, allowing smooth and accurate writing even during long sessions.";
let textValue2 = "Привет, как дела сегодня? Я пытаюсь печатать быстрее и аккуратнее, чтобы выводить длинные фразы на автопилоте без ошибок и остановок.";
let textValue3 = "Heute übe ich schnelles und präzises Tippen, damit ich komplexe Texte flüssig schreiben kann, ohne ständig nach den richtigen Tasten zu suchen.";
let textValue4 = "function sumArray(arr){ return arr.reduce((total,n)=>total+n,0);}console.log(\"Result:\",sumArray([3,7,12,4,9]));\n";

let variants = [];
variants.unshift(textValue);
variants.unshift(textValue2);
variants.unshift(textValue3);
variants.unshift(textValue4);

// current text as array
let char = [];
let currentIndex = 0;


function renderAll() {
    variants.forEach((variant, i) => {
        const button = renderVariant(variant, i);
        bottomMenu.appendChild(button);
        button.addEventListener('click', (event) => {
            textDisplay.innerHTML = '';
            textValue = event.target.title;
            char = Array.from(textValue);
            currentIndex = 0;
            char.forEach((ch) => {
                const span = document.createElement('span');
                span.textContent = ch;
                textDisplay.appendChild(span);
            })
            // after switching text
            textInput && textInput.focus();
        })
    })
    textInput.focus();
    char = Array.from(textValue);
    currentIndex = 0;
    char.forEach((ch) => {
        const span = document.createElement('span');
        span.textContent = ch;
        textDisplay.appendChild(span);
    })

}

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
    if (!char || !char.length || currentIndex >= char.length || !spans.length) return;
    const expected = char[currentIndex];
    if (key === expected) {
        spans[currentIndex].style.color = '#49eda0';
        currentIndex++;
    } else {
        spans[currentIndex].style.color = '#e83f3f';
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

document.addEventListener('DOMContentLoaded', renderAll);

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
