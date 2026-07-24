import {StorageService} from "./infrastructure/StorageService.js";
import {DEFAULT_TEXT_VALUES, STORAGE_KEY_VARIANTS} from "./config/defaults.js";
import {VariantRepository} from "./infrastructure/VariantRepository.js";
import {TypingPresenter} from "./controllers/TypingPresenter.js";
import {TypingView} from "./views/TypingView.js";
import {TypingEngine} from "./core/TypingEngine.js";

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE = new StorageService(localStorage, STORAGE_KEY_VARIANTS);
    const VARIANTS = new VariantRepository(STORAGE, DEFAULT_TEXT_VALUES);
    const ENGINE = new TypingEngine();
    const VIEW = new TypingView();
    const presenter = new TypingPresenter(ENGINE, VARIANTS, VIEW);
    presenter.init();
});