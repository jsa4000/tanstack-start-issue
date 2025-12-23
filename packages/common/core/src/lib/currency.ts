const currencies = Intl.supportedValuesOf("currency");

export const DEFAULT_CURRENCY_LANGUAGE = "en";
export const DEFAULT_CURRENCY_CODE = "EUR";
export const DEFAULT_ALLOW_DECIMAL = false;
export const DEFAULT_DECIMAL_SCALE = 2;

type FormatParams = {
  value?: number;
  allowDecimal?: boolean;
  decimalScale?: number;
};

export type Currency = {
  value: string;
  label: string;
  symbol: string;
};

export const CURRENCIES: Currency[] = currencies.map((code) => ({
  value: code,
  label: code,
  symbol:
    new Intl.NumberFormat(DEFAULT_CURRENCY_LANGUAGE, {
      style: "currency",
      currency: code,
    })
      .formatToParts(0)
      .find((p) => p.type === "currency")?.value || code,
}));

export const CURRENCIES_MAP = new Map(CURRENCIES.map((curr) => [curr.value, curr]));

export const getCurrency = (code: string): Currency | undefined => CURRENCIES_MAP.get(code);

export const getSeparators = (locale: string) => {
  const parts = new Intl.NumberFormat(locale).formatToParts(1111.1);
  const decimal = parts.find((p) => p.type === "decimal")?.value || ".";
  const group = parts.find((p) => p.type === "group")?.value || (decimal === "." ? "," : ".");
  return { decimal, group };
};

export const formatPrice = ({
  amount,
  currency,
  language,
}: {
  amount?: number | null;
  currency?: string | null;
  language?: string;
}) =>
  new Intl.NumberFormat(language, {
    style: "currency",
    currency: currency || DEFAULT_CURRENCY_CODE,
    minimumFractionDigits: 0,
    maximumFractionDigits: DEFAULT_DECIMAL_SCALE,
  }).format((amount ?? 0) / 100);

export const parseAmount = ({
  value,
  allowDecimal = DEFAULT_ALLOW_DECIMAL,
  decimalScale = DEFAULT_DECIMAL_SCALE,
}: FormatParams) => {
  if (!value) return 0;
  return allowDecimal ? value : value * 10 ** decimalScale;
};

export const formatAmount = ({
  value,
  allowDecimal = DEFAULT_ALLOW_DECIMAL,
  decimalScale = DEFAULT_DECIMAL_SCALE,
}: FormatParams) => (value ? value / (allowDecimal ? 1 : 10 ** decimalScale) : 0);
