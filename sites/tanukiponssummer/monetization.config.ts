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
      id: 'steam-official',
      storeName: 'Steam Store (Official PC)',
      badge: 'Official Store',
      drm: 'Windows · Steam App 3218570',
      priceLabel: '$19.99 USD',
      officialUrl: 'https://store.steampowered.com/app/3218570/TANUKI_Pons_Summer/',
      affiliateUrl: '',
    },
    {
      id: 'lootbar-game-pass',
      storeName: 'Xbox & PC Game Pass Ultimate (LootBar)',
      badge: 'Day-1 Game Pass Title',
      drm: 'US Digital Subscription Code · PC & Xbox',
      priceLabel: 'Check Game Pass Deal',
      affiliateUrl: 'https://www.lootbar.com/gift-card/xbox-game-pass?aff_short=dropcodex',
    },
    {
      id: 'lootbar-psn-wallet',
      storeName: 'PlayStation Store Gift Cards (LootBar)',
      badge: 'PS4 & PS5 Console Edition',
      drm: 'US PSN Wallet Denomination',
      priceLabel: 'Check PSN Card Deal',
      affiliateUrl: 'https://www.lootbar.com/gift-card/playstation-gift-card?aff_short=dropcodex',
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
