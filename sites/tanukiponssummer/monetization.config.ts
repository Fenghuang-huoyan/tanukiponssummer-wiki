export type StoreOffer = {
  id: string;
  storeName: string;
  badge: string;
  drm: string;
  priceLabel: string;
  officialUrl?: string;
  affiliateUrl: string;
};

export const monetizationConfig = {
  disclosure:
    'Official store links open directly. Discounted Xbox & PlayStation balance top-up links (U7BUY) may earn a referral commission at no extra cost to you.',
  offers: [
    {
      id: 'u7buy-xbox-topup',
      storeName: 'Xbox & PC Game Pass / Balance Recharge (Play Day-1)',
      badge: 'Save 10–15% · Included in Pass',
      drm: 'US & EU Xbox / Microsoft Balance Top-Up via U7BUY',
      priceLabel: 'Get Discounted Game Pass →',
      affiliateUrl: 'https://www.u7buy.com/xbox/top-up?referral-code=IoX8zaUp',
    },
    {
      id: 'u7buy-psn-topup',
      storeName: 'PlayStation PSN Wallet Top-Up (PS4 / PS5)',
      badge: 'Save 10–15% Console Balance',
      drm: 'Discounted PSN Wallet Balance Recharge via U7BUY',
      priceLabel: 'Get PSN Top-Up Deal →',
      affiliateUrl: 'https://www.u7buy.com/playstation/top-up?referral-code=IoX8zaUp',
    },
    {
      id: 'steam-official',
      storeName: 'Steam Store (Official PC Full Price)',
      badge: 'Retail Benchmark',
      drm: 'Windows · Steam AppID 3218570',
      priceLabel: '$19.99 Retail',
      officialUrl: 'https://store.steampowered.com/app/3218570/TANUKI_Pons_Summer/',
      affiliateUrl: '',
    },
  ] satisfies StoreOffer[],
};

export function getActiveStoreOffers(): (StoreOffer & { resolvedUrl: string; isAffiliate: boolean })[] {
  return monetizationConfig.offers
    .map((o) => {
      const aff = o.affiliateUrl.trim();
      const off = (o.officialUrl ?? '').trim();
      return {
        ...o,
        resolvedUrl: aff || off,
        isAffiliate: aff.length > 0,
      };
    })
    .filter((o) => o.resolvedUrl.length > 0);
}
