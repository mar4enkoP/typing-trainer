export class ITypingView {

    /**
     * Renders the text to be typed
     * @param {string} text
     */
    renderText(text) {
        throw new Error('Not implemented: ITypingView.renderText')
    }

    /**
     * Renders the result of the typing
     * @param {{ok:boolean, index: number, finished: boolean}} result
     */
    renderResult(result) {
        throw new Error('Not implemented: ITypingView.renderResult')
    }

    /**
     * Renders the variants
     * @param {string[]} variants
     */
    renderVariants(variants) {
        throw new Error('Not implemented: ITypingView.renderVariants')
    }

    /**
     * Renders the stats
     * @param {{wpm: number, errors: number}} stats
     * */
    renderStats(stats) {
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
     * @param {function(string): void} handler
     */
    onKeyPressed(handler){
        throw new Error('Not implemented: ITypingView.onKeyPressed')
    }

    /**
     * Handles the variant selection
     * @param {function(number): void} handler
     */
    onVariantSelect(handler){
        throw new Error('Not implemented: ITypingView.onVariantSelect')
    }

    /**
     * Handles the reset
     * @param {function(): void} handler
     */
    onReset(handler){
        throw new Error('Not implemented: ITypingView.onReset')
    }

}