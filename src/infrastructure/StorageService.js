export class StorageService {
    constructor(storage, key) {
        this.storage = storage;
        this.key = key;
    }
    read() {
        const raw = this.storage.getItem(this.key);
        if(!raw) return null;
         try {
             const value = JSON.parse(raw);

             if (!Array.isArray(value)) return null;
             if (!value.every(item => typeof item === 'string')) return null;

              return value;

         }catch {
             return null;
         }

    }
    write(value) {
        try{
        this.storage.setItem(this.key, JSON.stringify(value));
        }catch {
            return null;
        }
    }
}