const calculateCommission = (quota, commissionRate) => {
  return (parseFloat(quota) || 0) * (parseFloat(commissionRate || 0) / 100);
};

const calculateVariableCompensationA = (quota, quotaSize, commissionRate) => {
  return (
    parseFloat(quota || 0) *
    parseFloat(quotaSize) *
    (parseFloat(commissionRate) / 100)
  );
};

const calculateOte = (variableComp, baseSalary) => {
  return parseFloat(variableComp) + parseFloat(baseSalary || 0);
};

const calculateCommissionRate = (variableComp, quota, quotaSize) => {
  return (
    (parseFloat(variableComp || 0) * 100) /
    (parseFloat(quota || 0) * parseFloat(quotaSize || 0))
  );
};

const calculateVariableCompensationB = (ote, baseSalary) => {
  return parseFloat(ote || 0) - parseFloat(baseSalary || 0);
};

const calculateQuota = (variableComp, commissionRate, quotaSize) => {
  return (
    (parseFloat(variableComp) * 100) /
    (parseFloat(commissionRate || 0) * parseFloat(quotaSize))
  );
};

const calculateQuotaB = (quota, oldQuotaSize, newQuotaSize) => {
  return (
    (parseFloat(quota || 0) / (12 / parseFloat(oldQuotaSize || 0))) *
    (12 / parseFloat(newQuotaSize))
  );
};

export {
  calculateOte,
  calculateQuota,
  calculateQuotaB,
  calculateCommission,
  calculateCommissionRate,
  calculateVariableCompensationA,
  calculateVariableCompensationB
};
