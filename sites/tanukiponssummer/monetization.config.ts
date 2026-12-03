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
    'Official store links open directly. Discounted digital wallet card links (LootBar) may earn a referral commission at no extra cost to you.',
  offers: [
    {
      id: 'lootbar-game-pass',
      storeName: 'Xbox & PC Game Pass Ultimate (Play Day-1)',
      badge: 'Best Value · Included in Pass',
      drm: 'US Digital Subscription Code via LootBar · PC & Xbox',
      priceLabel: 'Get Discounted Game Pass →',
      affiliateUrl: 'https://www.lootbar.com/gift-card/xbox-game-pass?aff_short=dropcodex',
    },
    {
      id: 'lootbar-psn-wallet',
      storeName: 'PlayStation Store Gift Cards (PS4 / PS5)',
      badge: 'Console Wallet Savings',
      drm: 'US PSN Wallet Top-Up Code via LootBar',
      priceLabel: 'Get PSN Gift Card Deal →',
      affiliateUrl: 'https://www.lootbar.com/gift-card/playstation-gift-card?aff_short=dropcodex',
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
