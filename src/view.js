const bottomMenu = document.getElementById('bottom-menu');
let textInput = document.getElementById('text-input');
let textDisplay = document.getElementById('text-display');


function renderVariant(text,id) {
    const block = document.createElement('button');
    block.id = 'variant-'+id;
    block.className = "variant";
    block.textContent = text.slice(0, 17);
    block.title = text;
    return block;
}

// general state
export const state = {
    char: [],
    currentIndex: 0,
};

export function renderAll(textValue,variants) {
    variants.forEach((variant, i) => {
        const button = renderVariant(variant, i);
        bottomMenu.appendChild(button);
        button.addEventListener('click', (event) => {
            textDisplay.innerHTML = '';
            textValue = event.target.title;
            state.char = Array.from(textValue);
            state.currentIndex = 0;
            state.char.forEach((ch) => {
                const span = document.createElement('span');
                span.textContent = ch;
                textDisplay.appendChild(span);
            })
            // after switching text
            textInput && textInput.focus();
        })
    })
    textInput.focus();
    state.char = Array.from(textValue);
    state.currentIndex = 0;
    state.char.forEach((ch) => {
        const span = document.createElement('span');
        span.textContent = ch;
        textDisplay.appendChild(span);
    })
}