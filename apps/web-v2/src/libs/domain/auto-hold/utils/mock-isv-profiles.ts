import type { IsvInfo } from './isv-contact';

// Mock ISV profiles for the prototype. Partner classes and emails are placeholders, not confirmed data.
// Empty entries are merchants with no ISV. Keep the order: rows pick a profile by MID.
export const MOCK_ISV_PROFILES: IsvInfo[] = [
  { isv: 'Global365 LLC', partnerUserClass: 'ISV WL $', partnerContactEmail: 'support@global365.com' },
  { isv: 'Bead Pay LLC', partnerUserClass: 'ISV Full Serv $', partnerContactEmail: 'support@beadpay.com' },
  {},
  { isv: 'SIT', partnerUserClass: 'Reseller WL $', partnerContactEmail: 'risk@sit-partner.com' },
  { isv: 'Jade Pay LLC', partnerUserClass: 'Reseller Full Serv $', partnerContactEmail: 'support@jadepay.com' },
  // Restricted partner with no contact email on file.
  { isv: 'Harbor Pay LLC', partnerUserClass: 'ISV Tal Serv $' },
];
