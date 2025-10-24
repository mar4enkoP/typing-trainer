let textInput = document.getElementById('text-input');
let textDisplay = document.getElementById('text-display');

let textValue = "JavaScript is a programming language and core technology of the Web, alongside HTML and CSS. It was created by Brendan Eich in 1995. Ninety-nine percent of websites use JavaScript on the client side for webpage behavior. Web browsers have a dedicated JavaScript engine that executes the client code. These engines are also utilized in some servers and a variety of apps. The most popular runtime system for non-browser usage is Node.";

const char = Array.from(textValue);
char.forEach((ch) => {
    const span = document.createElement('span');
    span.textContent = ch;
    textDisplay.appendChild(span);
})

const spans = textDisplay.querySelectorAll('span');
let currentIndex = 0;

textInput.focus();
textInput.addEventListener('click', (event) => {textInput.focus()});

window.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;}
    if(isModifierKey(event)) return;
    let key = event.key;
    if (key === 'Enter') key='\n';
    event.preventDefault();
    const expected = char[currentIndex];
    if (key === expected) {
        spans[currentIndex].style.color = '#49eda0';
        currentIndex++;
    }else{
        spans[currentIndex].style.color = '#e83f3f';
    }
})

function isModifierKey(event) {
    const nonPrintable = [
        'Shift', 'Control', 'Alt', 'Meta', 'CapsLock',
        'Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
        'Home', 'End', 'PageUp', 'PageDown', 'Insert', 'Pause', 'ContextMenu'
    ];

    if(nonPrintable.includes(event.key)) return true;
    if (event.key.startsWith('F') && event.key.length <= 3 && !isNaN(eveОnt.key.slice(1)))
        return true;
    return false;
}
