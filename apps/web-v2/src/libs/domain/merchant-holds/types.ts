/** Hold categories Risk can choose when placing a hold. */
export type RiskHoldCategory = 'Risk' | 'ACH';
/** Underwriting holds are set in IRIS (New Account Hold), never from Risk Radar. */
export type HoldCategory = RiskHoldCategory | 'Underwriting';
export type HoldOrigin = 'risk-radar' | 'iris';

export const HOLD_CATEGORY_COLORS: Record<HoldCategory, string> = {
  Risk: 'purple',
  ACH: 'teal',
  Underwriting: 'yellow',
};

export const HOLD_ORIGIN_LABELS: Record<HoldOrigin, string> = {
  'risk-radar': 'Risk Radar',
  iris: 'IRIS (Underwriting)',
};

export const UW_HOLD_RELEASE_MESSAGE =
  'This is an Underwriting hold. It can only be removed by Underwriting.';

/** Risk can release only holds that were placed from Risk Radar. */
export const canRiskReleaseHold = (hold: Pick<MerchantHold, 'origin'>) => hold.origin === 'risk-radar';

const formatMemoDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });

/** Automatic IRIS memo text for a Risk Radar hold. New Account Hold (UW) is never changed. */
export const buildIrisHoldMemo = (
  action: 'placed' | 'released',
  category: HoldCategory,
  user: string,
  date: Date,
) =>
  `${action === 'placed' ? 'Account on divert' : 'Removed from divert'} - ${category} hold by ${user} on ${formatMemoDate(date)}`;

export interface MerchantHold {
  id: string;
  dbaName: string;
  mid: string;
  holdType: 'Manual' | 'Auto-Hold';
  /** What kind of hold this is. Shown in the IRIS memo (JOBOX-3817). */
  holdCategory: HoldCategory;
  /** Where the hold command came from. Risk can only release Risk Radar holds (JOBOX-3818). */
  origin: HoldOrigin;
  reason: string;
  datePlaced: Date;
  placedBy: 'analyst' | 'system';
  placedByName: string;
  holdStatus: 'Active' | 'Released';
  expirationDate?: Date;
  releasedDate?: Date;
  releasedBy?: 'analyst' | 'system';
  releasedByName?: string;
}

export interface HoldHistoryEntry {
  id: string;
  action: 'placed' | 'released' | 'extended' | 'modified';
  date: Date;
  performedBy: string;
  performedByType: 'analyst' | 'system';
  reason?: string;
  notes?: string;
}

export interface PlaceHoldData {
  mid: string;
  dbaName: string;
  holdCategory: RiskHoldCategory;
  reason: string;
  expirationDate?: Date;
}

export interface ActivityEntry {
  id: string;
  transmissionDate: string;
  transactionDate: string;
  transactionAmt: string;
  authCode: string;
  cardF6: string;
  cardL4: string;
  cardType: string;
  posEntryMode: string;
  posEntryModeCalculated: string;
  cardNotPresent: 'Yes' | 'No';
  timestamp: Date; // For sorting and filtering
}