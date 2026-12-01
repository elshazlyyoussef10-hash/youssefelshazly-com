type ContactMailto = {
  to: string;
  subject: string;
  nameLabel: string;
  emailLabel: string;
  name: string;
  email: string;
  message: string;
};

export function buildContactMailto({ to, subject, nameLabel, emailLabel, name, email, message }: ContactMailto) {
  const body = `${nameLabel}: ${name}\n${emailLabel}: ${email}\n\n${message}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
