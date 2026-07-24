export class VariantRepository {
    constructor(storage, defaults) {
        this.defaults = defaults;
        this.storage = storage;
        this.variants = [];
    }

    add(variant) {
        this.variants.unshift(variant);
        this.storage.write(this.variants);
    }

    init() {
        const saved = this.storage.read();
        if (saved && saved.length) {
            this.variants = saved;
        } else {
            this.variants = [...this.defaults];
            this.storage.write(this.variants);
        }
    }

    remove(index) {
        if (index < 0 || index >= this.variants.length) return;
        if (this.variants.length <= 1) return;
        this.variants.splice(index, 1);
        this.storage.write(this.variants);
    }

    getAll() {
        return [...this.variants];
    }

    getByIndex(index) {
        return this.variants[index] ?? "";
    }


}