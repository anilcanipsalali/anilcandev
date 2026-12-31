// localStorage throws when the browser blocks it, the terminal works without it.
export const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStorage = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Not saved, the setting lasts until the page is closed.
  }
};
