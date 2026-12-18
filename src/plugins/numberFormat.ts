// Number formatting utility for Storybook
export const useNumberFormat = (value: number | undefined | null): string => {
  if (value === undefined || value === null) {
    return '0';
  }
  
  return new Intl.NumberFormat('en-US').format(value);
};

export const useCurrencyFormat = (value: number | undefined | null, currency: string = 'USD'): string => {
  if (value === undefined || value === null) {
    return '$0.00';
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

/** Usual precision, plus two decimals when the amount is under $1. Sub-cent costs get at least 4. */
export const costFractionDigits = (
  value: number,
  baseDigits: number,
): { minimumFractionDigits: number; maximumFractionDigits: number } => {
  if (!Number.isFinite(value) || value === 0 || Math.abs(value) >= 1) {
    return { minimumFractionDigits: baseDigits, maximumFractionDigits: baseDigits };
  }
  return {
    minimumFractionDigits: baseDigits,
    maximumFractionDigits: Math.max(baseDigits + 2, 4),
  };
};

export const useCostCurrencyFormat = (
  value: number | undefined | null,
  baseDigits = 2,
  currency = 'USD',
): string => {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return '$0.00';
  }
  const amount = Number(value);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    ...costFractionDigits(amount, baseDigits),
  }).format(amount);
};

export const useCompactNumberFormat = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return '0'

  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''

  if (abs >= 1_000_000) {
    const millions = abs / 1_000_000
    const formatted =
      millions >= 10 || Number.isInteger(millions)
        ? millions.toFixed(0)
        : millions.toFixed(1)
    return `${sign}${formatted}M`
  }
  if (abs >= 1_000) {
    const thousands = abs / 1_000
    const formatted =
      thousands >= 10 || Number.isInteger(thousands)
        ? thousands.toFixed(0)
        : thousands.toFixed(1)
    return `${sign}${formatted}K`
  }

  return `${sign}${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(abs)}`
}

export const useCompactCurrencyFormat = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return '0';

  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(2)}M`;
  }
  if (abs > 99_999) {
    return `${sign}${(abs / 1_000).toFixed(1)}K`;
  }
  return `${sign}${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(abs)}`;
};

