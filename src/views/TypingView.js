import {NON_PRINTABLE} from "../config/keyboard.js";
import {ITypingView} from "../core/ITypingView.js";

export class TypingView extends ITypingView{


    constructor() {

        super();

        this._textDisplay = document.getElementById('text-display');
        this._textInput = document.getElementById('text-input');
        this._bottomMenu = document.getElementById('bottom-menu');
        this._speedValue = document.querySelector('.speed_value');
        this._errorsValue = document.querySelector('.fail_value');
        this._controlPanel = document.querySelector('.control-panel');
        this._resetButton = document.querySelector('.fa-rotate-right');

        this._spanElements = [];

        this._keyPressedHandler = null;
        this._variantSelectHandler = null;
        this._resetHandler = null;
    }

    init(){
        this._textInput.addEventListener('keydown', (event) => {
            if (NON_PRINTABLE.includes(event.key)){
                return;
            }
            if (event.key === 'Enter') {
                this._keyPressedHandler?.("\n");
            } else {
               this._keyPressedHandler?.(event.key);
            }
        });
        this._bottomMenu.addEventListener('click', (event) => {
            if (event.target.classList.contains('variant')) {
                this._variantSelectHandler?.(parseInt(event.target.id.split('-')[1]));
            }
        })

        this._resetButton.addEventListener('click', () => {
            this._resetHandler?.();
            console.log('reset clicked');      // ← сработал ли клик?
            console.log(this._resetHandler);
        })
    }

    onKeyPressed(handler) {
        this._keyPressedHandler = handler;
    }
    onVariantSelect(handler) {
        this._variantSelectHandler = handler;
    }
    onReset(handler) {
        this._resetHandler = handler;
    }

    renderText(text) {
        this._controlPanel.classList.remove('visible');
        this._textDisplay.innerHTML = '';
        this._spanElements = [];
        Array.from(text).forEach((ch) => {
            const span = document.createElement('span');
            span.textContent = ch;
            this._textDisplay.appendChild(span);
            this._spanElements.push(span);
        });
        this._textInput.focus();
    }

    renderResult(result) {
        this._spanElements[result.index].classList.remove('correct', 'incorrect');
        if (result.ok) {
            this._spanElements[result.index].classList.add('correct');
        } else {
            this._spanElements[result.index].classList.add('incorrect');
        }
    }

    renderVariants(variants) {
        this._bottomMenu.innerHTML = '';
        variants.forEach((variant, i) => {
            const button = document.createElement('button');
            button.id = 'variant-'+i;
            button.className = "variant";
            button.textContent = variant.slice(0, 17);
            button.title = variant;
            this._bottomMenu.appendChild(button);
        })
    }

    renderStats(stats) {
        this._speedValue.textContent = stats.wpm;
        this._errorsValue.textContent = stats.errors;
    }

    renderFinish(){
        this._controlPanel.classList.add('visible');
    }


}