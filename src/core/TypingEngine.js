export class TypingEngine {
    constructor() {
        this.reset("")
    }

    reset(text) {
        this._text = text ?? "";
        this._chars = Array.from(this._text)
        this._currentIndex = 0;
        this._errors = 0;
    }

    getCurrentIndex() {
        return this._currentIndex;
    }

    isFinished() {
        return this._currentIndex >= this._chars.length;
    }

    getErrors() {
        return this._errors;
    }

    processChar(char) {
        if (this.isFinished()) {
            return {
                ok: false,
                expected: "",
                actual: char,
                index: this._currentIndex,
                finished: true
            }
        }

        const index = this._currentIndex;
        const expected = this._chars[index];
        const actual = char;
        const ok = actual === expected;


        if (ok) {
            this._currentIndex++;
        } else {
            this._errors++;
        }
        return {
            ok,
            expected,
            actual,
            index,
            finished: this.isFinished()
        };
    }
}