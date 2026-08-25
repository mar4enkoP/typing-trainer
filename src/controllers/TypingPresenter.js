import {CHARS_PER_WORD} from "../config/defaults.js";

export class TypingPresenter {


    constructor(engine, variantRepository, view) {
        this._engine = engine;
        this._variantRepository = variantRepository;
        this._view = view;
        this._startTime = null;
        this._currentVariantIndex = 0;
    }

    init() {
        this._variantRepository.init();
        this._view.renderVariants(this._variantRepository.getAll());
        this._loadVariant(this._currentVariantIndex);
        this._view.onKeyPressed((key) => {
            if (this._startTime === null)
                this._startTime = Date.now()
            const result = this._engine.processChar(key);
            this._view.renderResult(result);
            if (result.finished) {
                this._view.renderStats({
                    wpm: Math.round((this._engine.getCurrentIndex() / CHARS_PER_WORD) / (Date.now() - this._startTime) * 60 * 1000),
                    errors: this._engine.getErrors()
                });
                this._view.renderFinish();
            }
        });
        this._view.onVariantSelect((index) => {
            this._loadVariant(index);
        });
        this._view.onReset(() => {
            this._loadVariant(this._currentVariantIndex);
        })
        this._view.init();

    }


    _loadVariant(index) {
        this._currentVariantIndex = index;
        const text = this._variantRepository.getByIndex(this._currentVariantIndex);
        if (!text || text.trim().length === 0) {
            console.error("Empty variant");
            return;
        }
        this._view.renderText(text);
        this._engine.reset(text);
        this._startTime = null;

    }
}