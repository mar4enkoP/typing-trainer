export class ITypingView {

    /**
     * Renders the text to be typed
     * @param {string} _text
     */
    renderText(_text) {
        throw new Error('Not implemented: ITypingView.renderText')
    }

    /**
     * Renders the result of the typing
     * @param {{ok:boolean, index: number, finished: boolean}} _result
     */
    renderResult(_result) {
        throw new Error('Not implemented: ITypingView.renderResult')
    }

    /**
     * Renders the variants
     * @param {string[]} _variants
     */
    renderVariants(_variants) {
        throw new Error('Not implemented: ITypingView.renderVariants')
    }

    /**
     * Renders the stats
     * @param {{wpm: number, errors: number}} _stats
     * */
    renderStats(_stats) {
        throw new Error('Not implemented: ITypingView.renderStats')
    }

    /**
     * Renders the finish screen
     */
    renderFinish(){
        throw new Error('Not implemented: ITypingView.renderFinish')
    }

    // events

    /**
     * Handles the key press
     * @param {function(string): void} _handler
     */
    onKeyPressed(_handler){
        throw new Error('Not implemented: ITypingView.onKeyPressed')
    }

    /**
     * Handles the variant selection
     * @param {function(number): void} _handler
     */
    onVariantSelect(_handler){
        throw new Error('Not implemented: ITypingView.onVariantSelect')
    }

    /**
     * Handles the reset
     * @param {function(): void} _handler
     */
    onReset(_handler){
        throw new Error('Not implemented: ITypingView.onReset')
    }

}