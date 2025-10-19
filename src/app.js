let textInput = document.getElementById('text-input');
let textDisplay = document.getElementById('text-display');

let textValue = "JavaScript is a programming language and core technology of the web platform, alongside HTML and CSS. Ninety-nine percent of websites on the World Wide Web use JavaScript on the client side for webpage behavior.";

textDisplay.textContent = textValue;

textInput.addEventListener('input', (event) => {
    const enteredText = textInput.value;
    const expectedText = textValue.substring(0, enteredText.length);

    if (expectedText === enteredText) {
        textInput.style.color = '#49eda0';
    }else{
        textInput.style.color = '#e83f3f';
    }
})
