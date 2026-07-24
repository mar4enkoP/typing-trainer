export class EventBus {

    constructor() {
        this._listeners = {};
    }

    on(event, listener) {
        if (!this._listeners[event]) {
            this._listeners[event] = [];
        }
        this._listeners[event].push(listener);
        return this;
    }

    off(event, listener) {
        if (!this._listeners[event]) return;
        this._listeners[event] = this._listeners[event].filter(l => l !== listener);
    }

    emit(event, data) {
        if (!this._listeners[event]) return;
        this._listeners[event].forEach(listener => listener(data));
    }
}