const numberWithCommas = (number, currency = "USD", minimumFractionDigits = 0) => {
  return new Intl.NumberFormat("en-US", {
    currency,
    style: "currency",
    minimumFractionDigits,
    maximumFractionDigits: 2
  }).format(number);
};

const numberWithCommas2 = (number) => {
  return new Intl.NumberFormat("en-US").format(number);
};

const percentageOf = (num1, num2, round = true) => {
  if (num1 && num2) {
    const percentage = (num1 * 100.0) / num2;
    if (round) return Math.round(percentage);
    if (percentage % 1) return percentage.toFixed(2);
    return percentage;
  }
  return 0;
};

const orgBalanceToUsd = (balance) => balance / 100000;

const usdToOrgBalance = (balance) => balance * 100000;

const feeTypesObj = {
  value_markup: { label: "Value markup", value: "value_markup" },
  percentage_markup: { label: "Percentage markup", value: "percentage_markup" }
};

const feeTypes = Object.values(feeTypesObj);

export { feeTypes, feeTypesObj, percentageOf, orgBalanceToUsd, usdToOrgBalance, numberWithCommas, numberWithCommas2 };
