/** The cards of the home page, in the order of the page. `heading` is the title of the page that opens. */
export const HOME_CARDS = [
  { name: 'UI Testing', path: '/ui-testing/', heading: 'UI Testing' },
  { name: 'API Testing', path: '/api-testing/', heading: 'API Testing' },
  { name: 'DB Testing', path: '/db-testing/', heading: 'DB Testing' },
  { name: 'Full Stack Testing', path: '/full-stack-testing/', heading: 'Full Stack Testing' },
  { name: 'Demo Shop', path: '/demo-shop/', heading: 'Gear for your next night outside' },
] as const;

export const MAILBOX = { name: 'Test Mailbox', url: 'https://mail.hakdogan.com/' } as const;
