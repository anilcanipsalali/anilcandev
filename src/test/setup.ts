import { beforeEach } from 'vitest';
import { setCwd } from '../utils/filesystem';

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
Element.prototype.scrollIntoView = () => {};

beforeEach(() => {
  localStorage.clear();
  setCwd('');
  document.documentElement.className = '';
  window.history.replaceState(null, '', '/');
});
