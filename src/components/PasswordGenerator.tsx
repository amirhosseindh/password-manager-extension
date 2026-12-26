export interface PassRules {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  symbol: boolean;
}

export const PasswordGenerator = (rules: PassRules): string => {
  const categories: string[] = [];

  if (rules.uppercase) categories.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (rules.lowercase) categories.push("abcdefghijklmnopqrstuvwxyz");
  if (rules.number) categories.push("0123456789");
  if (rules.symbol) categories.push("!@#$%^&*()_+-=[]{}|;:,.<>?");

  if (rules.length < categories.length || rules.length < 1) {
    throw new Error("Invalid password length");
  }

  const chars = categories.join("");

  const getRandom = (max: number): number => {
    const array = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;
    let value: number;

    do {
      crypto.getRandomValues(array);
      value = array[0];
    } while (value >= limit);

    return value % max;
  };

  const password: string[] = [];

  for (const category of categories) {
    password.push(category[getRandom(category.length)]);
  }

  while (password.length < rules.length) {
    password.push(chars[getRandom(chars.length)]);
  }

  for (let i = password.length - 1; i > 0; i--) {
    const j = getRandom(i + 1);
    [password[i], password[j]] = [password[j], password[i]];
  }

  return password.join("");
};

export const PasswordStrength = (rules: PassRules) => {
  let score = 0;

  if (rules.uppercase) score++;
  if (rules.lowercase) score++;
  if (rules.number) score++;
  if (rules.symbol) score++;

  if (rules.length >= 8) score++;
  if (rules.length >= 12) score++;
  if (rules.length >= 16) score++;

  if (score <= 2) {
    return { label: "Weak", color: "#ff5c5c", score };
  }

  if (score <= 4) {
    return { label: "Medium", color: "#ffc857", score };
  }

  return { label: "Strong", color: "#7bd88f", score };
};

export const CopyPassword = async (password: string): Promise<void> => {
  if (!password) {
    throw new Error("No password to copy");
  }

  await navigator.clipboard.writeText(password);
};
