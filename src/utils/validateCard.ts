export const validateCardNumber = (
  value: string
) => {

  const cleaned =
    value.replace(/\s/g, "");

  return cleaned.length >= 16;
};

export const validateExpiry = (
  value: string
) => {

  if (!/^\d{2}\/\d{2}$/.test(value)) {
    return false;
  }

  const [month, year] =
    value.split("/").map(Number);

  const now = new Date();

  const currentYear =
    now.getFullYear() % 100;

  const currentMonth =
    now.getMonth() + 1;

  if (month < 1 || month > 12) {
    return false;
  }

  if (year < currentYear) {
    return false;
  }

  if (
    year === currentYear &&
    month < currentMonth
  ) {
    return false;
  }

  return true;
};

export const validateCVV = (
  cvv: string,
  cardType: string
) => {

  if (cardType === "amex") {
    return /^\d{4}$/.test(cvv);
  }

  return /^\d{3}$/.test(cvv);
};

export const validateAmount = (
  amount: string
) => {

  return Number(amount) > 0;
};

export const detectCardType = (
  number: string
) => {

  const cleaned =
    number.replace(/\s/g, "");

  if (/^4/.test(cleaned)) {
    return "visa";
  }

  if (
    /^(5[1-5]|2[2-7])/.test(cleaned)
  ) {
    return "mastercard";
  }

  if (/^3[47]/.test(cleaned)) {
    return "amex";
  }

  if (
    /^(60|65|81|82|508)/.test(cleaned)
  ) {
    return "rupay";
  }

  return "";
};