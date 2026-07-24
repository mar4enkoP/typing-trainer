export class TypingEngine {
    constructor() {
        this.reset("")
    }

    reset(text) {
        this.text = text ?? "";
        this.chars = Array.from(this.text)
        this.currentIndex = 0;
        this.errors = 0;
    }

    getCurrentIndex() {
        return this.currentIndex;
    }

    isFinished() {
        return this.currentIndex >= this.chars.length;
    }

    getErrors() {
        return this.errors;
    }

    processChar(char) {
        if (this.isFinished()) {
            return {
                ok: false,
                expected: "",
                actual: char,
                index: this.currentIndex,
                finished: true
            }
        }

        const index = this.currentIndex;
        const expected = this.chars[index];
        const actual = char;
        const ok = actual === expected;


        if (ok) {
            this.currentIndex++;
        } else {
            this.errors++;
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