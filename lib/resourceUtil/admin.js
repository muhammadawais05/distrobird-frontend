import getModel from "../../config/modelMap";
import { numberWithCommas } from "../number";

export const gracePeriods = {
  0: { value: 0, label: "None" },
  7: { value: 7, label: "1 week" },
  14: { value: 14, label: "2 week" },
  28: { value: 28, label: "4 weeks" }
};

export const gracePeriodOptions = Object.values(gracePeriods);

export const billingMethods = {
  wire: { value: "wire", label: "Wire" },
  ach: { value: "ach", label: "ACH" }
};

export const billingMethodOptions = Object.values(billingMethods);

export const parseStbppsForWhiteLabel = (data) => {
  const products = {};
  const addons = {};
  Object.values(data.subscription_tier_billable_platform_product).forEach(({ attributes }) => {
    if (attributes.billable_type === getModel("platformFeatureGroup")) {
      const subscriptionTier = data.subscription_tier[attributes.subscription_tier_id];
      if (subscriptionTier.attributes.key === "free") return;

      const group = data.platform_feature_group[attributes.billable_id];
      const {
        attributes: { key, name }
      } = group;
      if (!products[key]) products[key] = { key, name, tiers: [] };
      products[key].tiers.push({
        attributes,
        label: `${subscriptionTier.attributes.name} plan | ${attributes.period}`
      });
    } else {
      const addon = data.platform_addon[attributes.billable_id];
      const {
        attributes: { key, name }
      } = addon;
      if (!addons[key]) addons[key] = { key, name, tiers: [] };
      addons[key].tiers.push({ attributes, label: "" });
    }
  });
  return { products, addons };
};

export const referrerPricingDetails = (partner, amount, forSubscription = true) => {
  let {
    attributes: { metered_products_discount, subscription_products_discount }
  } = partner;

  metered_products_discount = parseFloat(metered_products_discount);
  subscription_products_discount = parseFloat(subscription_products_discount);

  const retailPrice =
    amount - ((forSubscription ? subscription_products_discount : metered_products_discount) / 100.0) * amount;
  const net = amount - retailPrice;
  return {
    net: numberWithCommas(net / 100.0),
    wholeSale: numberWithCommas(amount / 100.0),
    retail: numberWithCommas(retailPrice / 100.0)
  };
};

export const whiteLabelPricingDetails = (partner, amount, markup = 0, forSubscription = true) => {
  let {
    attributes: { markup_commission, metered_products_discount, subscription_products_discount }
  } = partner;

  markup_commission = parseFloat(markup_commission);
  metered_products_discount = parseFloat(metered_products_discount);
  subscription_products_discount = parseFloat(subscription_products_discount);

  const retailPrice =
    amount - ((forSubscription ? subscription_products_discount : metered_products_discount) / 100) * amount;
  const whiteLabelPrice = amount + (markup / 100.0) * amount;
  const commission = (markup_commission / 100.0) * (whiteLabelPrice - amount);
  const net = whiteLabelPrice - retailPrice - commission;

  return {
    net: numberWithCommas(net / 100.0),
    wholeSale: numberWithCommas(amount / 100.0),
    retail: numberWithCommas(retailPrice / 100.0),
    commission: numberWithCommas(commission / 100.0),
    whiteLabel: numberWithCommas(whiteLabelPrice / 100.0)
  };
};

export const parseStbppsForOverrides = (data) => {
  const addons = {};
  const products = {};
  Object.values(data.subscription_tier_billable_platform_product).forEach(({ attributes }) => {
    if (attributes.billable_type === getModel("platformFeatureGroup")) {
      const subscriptionTier = data.subscription_tier[attributes.subscription_tier_id];
      const {
        attributes: { key, name }
      } = data.platform_feature_group[attributes.billable_id];
      if (!products[key]) products[key] = [];
      products[key].push({
        value: attributes.id,
        label: `${name} | ${subscriptionTier.attributes.name}`
      });
    } else {
      // const {
      //   attributes: { key, name }
      // } = data.platform_addon[attributes.billable_id];
      // if (!addons[key]) addons[key] = [];
      // addons[key].push({ value: attributes.id, label: name });
    }
  });
  return [...Object.values(products), ...Object.values(addons)].flat();
};

export const meteredPricingLabels = {
  number: "Phone number",
  inbound_sms: "Inbound SMS",
  inbound_mms: "Inbound MMS",
  outbound_sms: "Outbound SMS",
  outbound_mms: "Outbound MMS",
  email_enrichment: "Email enrichment",
  email_verification: "Email verification",
  call_recording: "Call/Voicemail recording",
  phone_number_enrichment: "Number enrichment",
  inbound_call_per_min: "Inbound call per minute",
  outbound_call_per_min: "Outbound call per minute",
  call_transcription: "Call/voicemail transcription"
};
