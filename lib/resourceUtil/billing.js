import { appName } from "../object";
import CREDS from "../../config/creds";
import getModel from "../../config/modelMap";

export const parseProductData = (platformSubscriptionsData, subscriptionTiersData) => {
  const data = {
    platformPlans: {},
    stripeCoupons: {},
    platformAddons: {},
    subscriptionTiers: {},
    platformSubscriptions: {},
    platformFeatureGroups: {},
    subscriptionTierBillablePlatformProducts: {}
  };

  if (!platformSubscriptionsData || !subscriptionTiersData) return data;

  [platformSubscriptionsData, subscriptionTiersData].forEach((response) => {
    if (response.platform_plan) {
      Object.keys(response.platform_plan).forEach((id) => {
        data.platformPlans[id] = response.platform_plan[id];
      });
    }

    if (response.platform_addon) {
      Object.keys(response.platform_addon).forEach((id) => {
        data.platformAddons[id] = response.platform_addon[id];
      });
    }

    if (response.stripe_coupon) {
      Object.keys(response.stripe_coupon).forEach((id) => {
        data.stripeCoupons[id] = response.stripe_coupon[id];
      });
    }

    if (response.subscription_tier) {
      Object.keys(response.subscription_tier).forEach((id) => {
        data.subscriptionTiers[id] = response.subscription_tier[id];
      });
    }

    if (response.platform_subscription) {
      Object.keys(response.platform_subscription).forEach((id) => {
        data.platformSubscriptions[id] = response.platform_subscription[id];
      });
    }

    if (response.platform_feature_group) {
      Object.keys(response.platform_feature_group).forEach((id) => {
        data.platformFeatureGroups[id] = response.platform_feature_group[id];
      });
    }

    if (response.subscription_tier_billable_platform_product) {
      Object.keys(response.subscription_tier_billable_platform_product).forEach((id) => {
        data.subscriptionTierBillablePlatformProducts[id] = response.subscription_tier_billable_platform_product[id];
      });
    }
  });

  return data;
};

export const buildProductMatrix = (stbppsData, platformSubscriptionsData) => {
  const matrix = { products: {}, addons: {}, groups: {}, licenses: {} };

  Object.values(stbppsData.subscription_tier_billable_platform_product).forEach((stbpp) => {
    const {
      attributes: {
        id,
        amount,
        restrictions,
        billable_id: billableId,
        billable_type: billableType,
        subscription_tier_id: subscriptionTierId
      }
    } = stbpp;
    if (billableType === getModel("platformFeatureGroup")) {
      const {
        attributes: { key, name: tierName }
      } = stbppsData.subscription_tier[subscriptionTierId];
      const productName = stbppsData.platform_feature_group[billableId].attributes.name;

      if (platformSubscriptionsData || key !== "free") {
        matrix.products[id] = {
          tierName,
          productName,
          stbppId: id,
          id: billableId
        };
        if (!matrix.groups[billableId]) {
          matrix.groups[billableId] = {
            stbpps: {},
            licensesCount: 0,
            assignedLicensesCount: 0,
            platformFeatureGroup: stbppsData.platform_feature_group[billableId]
          };
        }
        matrix.groups[billableId].stbpps[id] = stbpp;
      }
    } else {
      const {
        description,
        name: addonName,
        payment_type: paymentType
      } = stbppsData.platform_addon[billableId].attributes;
      matrix.addons[id] = {
        stbpp,
        amount,
        addonName,
        paymentType,
        stbppId: id,
        description,
        restrictions,
        id: billableId
      };
    }
  });

  Object.values(platformSubscriptionsData?.platform_subscription || {}).forEach(
    ({
      attributes: {
        status,
        licenses_count: licensesCount,
        assigned_licenses_count: assignedLicensesCount,
        subscription_tier_billable_platform_product_id: stbppId
      }
    }) => {
      const stbpp = stbppsData.subscription_tier_billable_platform_product[stbppId];
      if (stbpp.attributes.billable_type === getModel("platformFeatureGroup")) {
        matrix.groups[stbpp.attributes.billable_id].licensesCount += licensesCount;
        matrix.groups[stbpp.attributes.billable_id].assignedLicensesCount += assignedLicensesCount;
      }
      const obj = matrix.products[stbppId] || matrix.addons[stbppId];
      obj.status = status;
      obj.stbppId = stbppId;
      obj.licensesCount = licensesCount;
      obj.assignedLicensesCount = assignedLicensesCount;
    }
  );

  return matrix;
};

export const billingEventsMapping = {
  monthly_number_bill: "Recurring number bill",
  call_transcription: "Call transcription",
  product_subscription: "License purchase",
  phone_number_enrichment: "Enrichment",
  email_enrichment: "Enrichment",
  email_verification: "Email verification",
  inbound_sms: "Inbound sms",
  outbound_sms: "Outbound sms",
  add_credit: "Balance top up",
  inbound_mms: "Inbound mms",
  outbound_mms: "Outbound mms"
};

export const creditOptions = {
  1000: { label: "$10", value: 1000 },
  2500: { label: "$25", value: 2500 },
  5000: { label: "$50", value: 5000 },
  10000: { label: "$100", value: 10000 },
  25000: { label: "$250", value: 25000 },
  50000: { label: "$500", value: 50000 },
  100000: { label: "$1000", value: 100000 }
};

export const periodOptions = {
  month: { label: "Monthly subscription", value: "month" },
  year: { label: "Annual subscription", value: "year" }
};

export const statusColors = {
  unpaid: "red",
  trial: "yellow",
  active: "green",
  canceled: "red",
  past_due: "red",
  incomplete: "orange",
  incomplete_expired: "grey"
};

export const addTaxes = (amount) => {
  return amount + (CREDS.platformTaxRate / 100.0) * amount;
};

export const addCoupon = (amount, coupon) => {
  if (!coupon) return amount;

  if (coupon.attributes.details.percent_off) {
    return amount - (coupon.attributes.details.percent_off / 100.0) * amount;
  }
  return amount - coupon.attributes.details.amount_off;
};

export const cancelReasons = [
  { value: "missing_feature", label: "Missing feature" },
  {
    value: "alternative_product",
    label: `I found a better alternative to ${appName}`
  },
  {
    value: "another_account",
    label: `I have another account with ${appName}`
  },
  { value: "bugs", label: "Too many technical issues/bugs" },
  { value: "seldom_use", label: `I'm not using ${appName} as often` },
  {
    value: "short_term_use",
    label: `I only needed ${appName} for a short-term project`
  },
  {
    value: "complexity_issue",
    label: "Features are too complicated, it was difficult to use"
  },
  { value: "costly", label: "It's too expensive" },
  { value: "other", label: "Other" }
];

export const getProductMatrix = ({ subscriptionTiers, subscriptionTierBillablePlatformProducts }) => {
  const matrix = {};
  Object.keys(subscriptionTierBillablePlatformProducts).forEach((key) => {
    const stbpp = subscriptionTierBillablePlatformProducts[key];
    if (stbpp.attributes.billable_type === getModel("platformFeatureGroup")) {
      const tier = subscriptionTiers[stbpp.attributes.subscription_tier_id];
      if (!matrix[stbpp.attributes.billable_id]) {
        matrix[stbpp.attributes.billable_id] = {};
      }
      if (!matrix[stbpp.attributes.billable_id][tier.attributes.key]) {
        matrix[stbpp.attributes.billable_id][tier.attributes.key] = {
          subscriptionTierId: tier.id,
          subscriptionTierBillablePlatformProductIds: []
        };
      }
      matrix[stbpp.attributes.billable_id][tier.attributes.key].subscriptionTierBillablePlatformProductIds.push(
        stbpp.id
      );
    }
  });
  return matrix;
};

export const plaidEnv = () => {
  if (process.env.NEXT_PUBLIC_STAGE === "staging") return "sandbox";
  if (process.env.NEXT_PUBLIC_STAGE === "development") return "sandbox";
  if (process.env.NEXT_PUBLIC_STAGE === "production") return "production";
  return undefined;
};

export const platformSubscriptionsByStbppId = (platformSubscriptionsData) => {
  const obj = {};
  Object.values(platformSubscriptionsData.platform_subscription || {}).forEach((platformSubscription) => {
    obj[platformSubscription.attributes.subscription_tier_billable_platform_product_id] = platformSubscription;
  });
  return obj;
};

export const productTierFeaturesHash = (data) => {
  const hash = {};
  const {
    platform_feature: platformFeatures,
    subscription_tier: subscriptionTiers,
    platform_feature_group: platformFeatureGroups,
    subscription_tier_billable_platform_product: stbpps,
    subscription_tier_billable_platform_product_platform_feature: stbpfs
  } = data;

  Object.values(stbpps).forEach(
    ({
      attributes: {
        amount,
        id: stbppId,
        restrictions,
        billable_id: billableId,
        subscription_tier_id: subscriptionTierId,
        subscription_tier_billable_platform_product_platform_feature_ids: stbpfIds
      }
    }) => {
      const subscriptionTier = subscriptionTiers[subscriptionTierId];
      const platformFeatureGroup = platformFeatureGroups[billableId];
      if (!hash[platformFeatureGroup.attributes.key]) {
        hash[platformFeatureGroup.attributes.key] = {
          tiers: {},
          productKey: platformFeatureGroup.attributes.key,
          productName: platformFeatureGroup.attributes.name,
          description: platformFeatureGroup.attributes.description
        };
      }

      const { tiers } = hash[platformFeatureGroup.attributes.key];
      tiers[subscriptionTier.attributes.key] = {
        amount,
        stbppId,
        features: {},
        restrictions,
        subscriptionTierId,
        tierKey: subscriptionTier.attributes.key,
        tierName: subscriptionTier.attributes.name
      };

      const { features } = tiers[subscriptionTier.attributes.key];
      stbpfIds.forEach((stbpfId) => {
        const stbpf = stbpfs[stbpfId];
        const platformFeature = platformFeatures[stbpf.attributes.platform_feature_id];
        features[platformFeature.attributes.key] = {
          data: stbpf.attributes.data,
          featureKey: platformFeature.attributes.key,
          featureName: platformFeature.attributes.name
        };
      });
    }
  );

  return hash;
};

export const productIsFree = (productHash) => {
  return Object.keys(productHash.tiers).length === 1 && productHash.tiers.free;
};

export const findUpgradeStbpps = (
  platformSubscriptionsByStbpp,
  platformFeaturesData,
  permissionValue,
  permissionKey,
  productKey
) => {
  const obj = {};

  const products = platformFeaturesData.platform_feature_group;
  const stbpps = platformFeaturesData.subscription_tier_billable_platform_product;
  const stbppfs = platformFeaturesData.subscription_tier_billable_platform_product_platform_feature;
  Object.values(stbppfs).forEach((stbppf) => {
    const stbpp = stbpps[stbppf.attributes.subscription_tier_billable_platform_product_id];
    const product = products[stbpp.attributes.billable_id];

    if (obj[product.attributes.key]?.[stbpp.attributes.id]) return undefined;

    if (productKey && product.attributes.key !== productKey) return undefined;

    const stbppfPermissionValue = stbppf.attributes.data.permissions[permissionKey];
    if (
      stbppfPermissionValue === true ||
      stbppfPermissionValue === "unlimited" ||
      stbppfPermissionValue > permissionValue
    ) {
      const platformSubscription = platformSubscriptionsByStbpp[stbpp.attributes.id];
      if (platformSubscription) {
        const maxLicenses = stbpp.attributes.restrictions.max_licenses;
        if (maxLicenses && platformSubscription.attributes.licenses_count >= maxLicenses) {
          return undefined;
        }
      }

      obj[product.attributes.key] = obj[product.attributes.key] || {};

      obj[product.attributes.key][stbpp.attributes.id] = stbpp;
    }

    return undefined;
  });

  return obj;
};

export const pickUpgradeProduct = (productsObj, platformSubscriptionsByStbpp) => {
  const keys = Object.keys(productsObj);
  const productKey = keys.find((key) => {
    const productObj = productsObj[key];
    return !!Object.keys(productObj).find((stbppId) => !!platformSubscriptionsByStbpp[stbppId]);
  });

  return productKey || keys[0];
};

export const stbppfsByStbppId = (stbppfs) => {
  const obj = {};

  Object.values(stbppfs).forEach((stbppf) => {
    const platformFeatureId = stbppf.attributes.platform_feature_id;
    const stbppId = stbppf.attributes.subscription_tier_billable_platform_product_id;
    obj[stbppId] = obj[stbppId] || {};
    obj[stbppId][platformFeatureId] = stbppf;
  });

  return obj;
};
