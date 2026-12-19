const name = 'Jake Mulley';
const role = 'Global Head of Cloud';
const employer = {
  name: 'PhysicsX',
  url: 'https://www.physicsx.ai',
};

export default {
  name,
  role,
  employer,
  yearsExperience: new Date().getUTCFullYear() - 2012,
  description: `${name} is ${role} at ${employer.name}, and a hands-on technical leader, software engineer, and technical architect.`,
  email: 'me@jakemulley.com',
  socialLinks: {
    LinkedIn: 'https://linkedin.com/in/jakemulley',
    GitHub: 'https://github.com/jakemulley',
    Mastodon: 'https://mastodon.social/@jsm',
  },
};
