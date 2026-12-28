export const USERNAME_MAX_LENGTH = 16;

export const validateUsername = (username: string): string | null => {
  if (username.length < 3) return "Usernames need at least 3 characters.";
  if (username.length > USERNAME_MAX_LENGTH) {
    return `Usernames can have up to ${USERNAME_MAX_LENGTH} characters.`;
  }
  if (!/^\w+$/.test(username)) return "Use only letters, numbers and underscores.";
  return null;
};
