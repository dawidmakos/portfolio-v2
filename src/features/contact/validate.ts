export const LIMITS = { name: 100, email: 254, message: 5000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const parseMessage = (formData: FormData) => {
  const get = (key: keyof typeof LIMITS) => {
    return String(formData.get(key) ?? '').trim();
  };
  const name = get('name');
  const email = get('email');
  const message = get('message');

  const valid =
    name.length > 0 &&
    name.length <= LIMITS.name &&
    EMAIL.test(email) &&
    email.length <= LIMITS.email &&
    message.length > 0 &&
    message.length <= LIMITS.message;

  return valid ? { name, email, message } : null;
};
