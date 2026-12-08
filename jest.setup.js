import '@testing-library/jest-dom';

// jsdom has no IntersectionObserver, which Framer Motion's `whileInView`
// relies on. A no-op stub is enough because tests query by role/text,
// not by visibility.
if (typeof window !== 'undefined' && !window.IntersectionObserver) {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  };
}

// jsdom also lacks PointerEvent. Framer Motion's `whileTap` dispatches one
// when a focused button is activated with the keyboard.
if (typeof window !== 'undefined' && !window.PointerEvent) {
  window.PointerEvent = class PointerEvent extends MouseEvent {
    constructor(type, params = {}) {
      super(type, params);
      this.pointerId = params.pointerId ?? 1;
      this.pointerType = params.pointerType ?? 'mouse';
      this.isPrimary = params.isPrimary ?? true;
    }
  };
}
