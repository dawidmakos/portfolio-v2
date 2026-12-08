export const LIMITS = { name: 100, email: 254, message: 5000 };

const EMAIL =
  /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i;

type Field = keyof typeof LIMITS;

export const fieldError = (key: Field, value: string) => {
  if (!value) return 'required';
  if (value.length > LIMITS[key]) return 'tooLong';
  if (key === 'email' && !EMAIL.test(value)) return 'invalidEmail';
  return null;
};

export const readFields = (formData: FormData) => {
  const get = (key: Field) => {
    return String(formData.get(key) ?? '');
  };

  return { name: get('name'), email: get('email'), message: get('message') };
};

export const parseMessage = (formData: FormData) => {
  const get = (key: Field) => {
    return String(formData.get(key) ?? '')
      .replaceAll('\r\n', '\n')
      .trim();
  };
  const name = get('name');
  const email = get('email');
  const message = get('message');

  const valid =
    !fieldError('name', name) &&
    !/[\r\n]/.test(name) &&
    !fieldError('email', email) &&
    !fieldError('message', message);

  return valid ? { name, email, message } : null;
};
