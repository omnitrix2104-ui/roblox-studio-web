export class UndoManager {
  constructor(maxDepth = 40) {
    this.maxDepth = maxDepth;
    this.undoStack = [];
    this.redoStack = [];
  }

  get canUndo() {
    return this.undoStack.length > 0;
  }

  get canRedo() {
    return this.redoStack.length > 0;
  }

  push(snapshot) {
    if (!snapshot) return;
    const serialized = typeof snapshot === 'string' ? snapshot : JSON.stringify(snapshot);
    const last = this.undoStack[this.undoStack.length - 1];
    if (last === serialized) return; // avoid duplicate consecutive entries
    this.undoStack.push(serialized);
    if (this.undoStack.length > this.maxDepth) {
      const trim = () => {
        while (this.undoStack.length > this.maxDepth) this.undoStack.shift();
      };
      if (typeof requestIdleCallback === 'function') requestIdleCallback(trim, { timeout: 1000 });
      else trim();
    }
    this.redoStack.length = 0;
  }

  undo(currentSnapshot) {
    if (!this.canUndo) return null;
    const curStr = typeof currentSnapshot === 'string' ? currentSnapshot : JSON.stringify(currentSnapshot);
    this.redoStack.push(curStr);
    const prevStr = this.undoStack.pop();
    return JSON.parse(prevStr);
  }

  redo(currentSnapshot) {
    if (!this.canRedo) return null;
    const curStr = typeof currentSnapshot === 'string' ? currentSnapshot : JSON.stringify(currentSnapshot);
    this.undoStack.push(curStr);
    const nextStr = this.redoStack.pop();
    return JSON.parse(nextStr);
  }

  clear() {
    this.undoStack.length = 0;
    this.redoStack.length = 0;
  }
}
