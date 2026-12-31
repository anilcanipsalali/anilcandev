const MAX_LENGTH = 100;

// A link runs these without asking, so none of them may open a page, change a
// setting or print text chosen by whoever made the link.
export const shareable = [
  'about',
  'banner',
  'coffee',
  'date',
  'help',
  'projects',
  'quote',
  'sumfetch',
  'weather',
];

export const isShareable = (command: string) =>
  command.length <= MAX_LENGTH &&
  shareable.includes(command.split(/\s+/)[0].toLowerCase());

export const sharedCommand = (search: string): string | null => {
  const command = new URLSearchParams(search).get('cmd')?.trim() ?? '';
  return isShareable(command) ? command : null;
};
