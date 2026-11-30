export type AdSlotConfig = {
  id: string;
  format: string;
  scriptSrc?: string;
  invokeBase?: string;
  containerPrefix?: string;
};

const slots = {
  afterQuickAnswer: {
    id: '',
    format: 'native-banner',
    scriptSrc: '',
  },
} as const satisfies Record<string, AdSlotConfig>;

export const adsConfig = {
  network: 'none' as 'adsense' | 'none',
  enabled: false,
  adsense: {
    enabled: false,
    client: 'ca-pub-2671209221089689',
  },
  invokeBase: '',
  scriptSrc: '',
  containerPrefix: 'container-',
  slots,
};

export type AdSlotName = keyof typeof slots;

export function resolveAdPlacement(name: AdSlotName) {
  const slot: AdSlotConfig = slots[name];
  return {
    id: slot.id,
    format: slot.format,
    invokeBase: '',
    containerId: `container-${slot.id}`,
    scriptSrc: '',
    active: false,
  };
}
