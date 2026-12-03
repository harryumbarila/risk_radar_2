// ISV contact rules from the Risk System Requirements (ISV section) and PRD Requirement 002.
// The Partner User Class on the lead decides who Risk contacts about a merchant.
import type { PartnerUserClass } from '@/data/interfaces/partner';

export { PARTNER_USER_CLASSES } from '@/data/interfaces/partner';
export type { PartnerUserClass } from '@/data/interfaces/partner';

// Restricted (white label) partners asked to be contacted instead of the merchant.
export const RESTRICTED_PARTNER_CLASSES: readonly PartnerUserClass[] = ['ISV WL $', 'Reseller WL $'];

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

/** "Bead Pay LLC - Merchant Contact", or "—" when there is no ISV. */
export function formatIsvLabel(info: IsvInfo): string {
  const contactType = getIsvContactType(info);
  if (!info.isv || !contactType) return '—';
  return `${info.isv} - ${contactType}`;
}

export interface EmailRouting {
  to: string[];
  cc: string[];
  /** Label shown under the drawer title, e.g. "Restricted partner". */
  label: string;
  /** White label partner: only the partner may receive the email, and recipients are locked. */
  restricted: boolean;
  /** Sending is not allowed, e.g. a restricted partner with no contact email on file. */
  blocked: boolean;
}

/**
 * PRD Requirement 002:
 * - ISV WL $ / Reseller WL $: send only to the partner email. Never the merchant, never CC internal users.
 *   If the partner has no contact email, block sending instead of falling back to the merchant.
 * - Other partner classes: send to the merchant and CC the partner.
 * - No ISV: send to the merchant.
 */
export function getEmailRouting(info: IsvInfo, merchantEmail: string): EmailRouting {
  const partnerEmail = info.partnerContactEmail?.trim();
  if (info.isv && isRestrictedPartner(info.partnerUserClass)) {
    if (!partnerEmail) {
      return { to: [], cc: [], label: 'Restricted partner, no partner email on file', restricted: true, blocked: true };
    }
    return { to: [partnerEmail], cc: [], label: 'Restricted partner', restricted: true, blocked: false };
  }
  if (info.isv && partnerEmail) {
    return { to: [merchantEmail], cc: [partnerEmail], label: 'First Owner, partner in CC', restricted: false, blocked: false };
  }
  return { to: [merchantEmail], cc: [], label: 'First Owner', restricted: false, blocked: false };
}
