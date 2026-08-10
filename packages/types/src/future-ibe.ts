export type IbeVendor = 'synxis' | 'mews' | 'siteminder' | 'cloudbeds' | 'opera_cloud';

export interface FutureIbeConfiguration {
  propertyId: string;
  vendor: IbeVendor;
  ibePropertyCode: string;
  active: boolean;
}

export interface FutureIbeRoomMapping {
  roomSanityId: string;
  ibeRoomTypeCode: string;
  ibeRatePlanCode?: string;
}
