// Partner User Class from the Partner Lead profile. It decides who Risk contacts about a merchant.
export const PARTNER_USER_CLASSES = [
  'ISV Full Serv $',
  'ISV Full Serv',
  'ISV Tal Serv $',
  'Reseller Full Serv $',
  'Reseller Par Serv $',
  'Reseller Tal Serv $',
  'ISV WL $',
  'Reseller WL $',
] as const;

export type PartnerUserClass = (typeof PARTNER_USER_CLASSES)[number];
