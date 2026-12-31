const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

// Command output is rendered as HTML, so anything typed by the visitor or
// returned by an external service must go through this first.
export const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => entities[char]);
