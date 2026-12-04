// ISV contact rules from the Risk System Requirements (ISV section), PRD Requirement 002 and
// Risk's feedback (Dec 2026): every Partner User Class below is communication restricted.
// The Partner User Class on the lead decides who Risk contacts about a merchant.
import { PARTNER_USER_CLASSES, type PartnerUserClass } from '@/data/interfaces/partner';

export { PARTNER_USER_CLASSES } from '@/data/interfaces/partner';
export type { PartnerUserClass } from '@/data/interfaces/partner';

// Communication-restricted partners: Risk contacts the partner instead of the merchant by default.
// All 8 classes are restricted (ISV/Reseller Full Serv, Par Serv, Tal Serv and WL).
export const RESTRICTED_PARTNER_CLASSES: readonly PartnerUserClass[] = PARTNER_USER_CLASSES;

export type IsvContactType = 'ISV Contact' | 'Merchant Contact';

export interface IsvInfo {
  isv?: string;
  partnerUserClass?: PartnerUserClass;
  partnerContactEmail?: string;
}

export function isRestrictedPartner(partnerUserClass?: PartnerUserClass): boolean {
  return !!partnerUserClass && RESTRICTED_PARTNER_CLASSES.includes(partnerUserClass);
}

/** Who Risk should contact. Null when the merchant has no ISV. */
export function getIsvContactType(info: IsvInfo): IsvContactType | null {
  if (!info.isv) return null;
  return isRestrictedPartner(info.partnerUserClass) ? 'ISV Contact' : 'Merchant Contact';
}

/** "Bead Pay LLC - ISV Contact", or "—" when there is no ISV. */
export function formatIsvLabel(info: IsvInfo): string {
  const contactType = getIsvContactType(info);
  if (!info.isv || !contactType) return '—';
  return `${info.isv} - ${contactType}`;
}

export interface EmailRouting {
  /** Default To. The analyst can remove it and add any email, the merchant's included. */
  to: string[];
  cc: string[];
  /** Label shown under the drawer title, e.g. "Restricted partner". */
  label: string;
  /** Communication-restricted partner: the email goes to the partner by default. */
  restricted: boolean;
  /** Restricted partner with no contact email on file: To starts empty and the analyst types one. */
  noPartnerEmail: boolean;
}

/**
 * - Restricted partner (all 8 Partner User Classes): default To is the partner email only.
 *   With no partner email on file, To starts empty so the analyst can add one; sending is never blocked.
 * - ISV with an unknown class: send to the merchant and CC the partner.
 * - No ISV: send to the merchant.
 * Recipients stay editable in every case.
 */
export function getEmailRouting(info: IsvInfo, merchantEmail: string): EmailRouting {
  const partnerEmail = info.partnerContactEmail?.trim();
  if (info.isv && isRestrictedPartner(info.partnerUserClass)) {
    if (!partnerEmail) {
      return { to: [], cc: [], label: 'Restricted partner, no partner email on file', restricted: true, noPartnerEmail: true };
    }
    return { to: [partnerEmail], cc: [], label: 'Restricted partner', restricted: true, noPartnerEmail: false };
  }
  if (info.isv && partnerEmail) {
    return { to: [merchantEmail], cc: [partnerEmail], label: 'First Owner, partner in CC', restricted: false, noPartnerEmail: false };
  }
  return { to: [merchantEmail], cc: [], label: 'First Owner', restricted: false, noPartnerEmail: false };
}
