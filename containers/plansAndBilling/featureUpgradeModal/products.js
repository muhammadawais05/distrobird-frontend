import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import ProductHeader from "./productHeader";
import ProductFeatures from "./productFeatures";
import { periodOptions } from "../../../lib/resourceUtil/billing";

const Products = ({
  form,
  stbpps,
  values,
  platformFeaturesData,
  platformSubscriptionsByStbpp
}) => {
  const stbppsArr = useMemo(() => {
    if (!stbpps) return undefined;

    return Object.values(stbpps);
  }, [stbpps]);

  const onChange = useCallback(
    (stbppId) => {
      form.change("stbppId", stbppId);
      const stbpp = stbpps[stbppId];
      const { plans } = stbpp.attributes.restrictions;
      form.change(
        "billing_frequency",
        plans[1] ? periodOptions.month : periodOptions.year
      );

      const minLicenses = stbpp.attributes.restrictions.min_licenses;
      const platformSubscription = platformSubscriptionsByStbpp[stbppId];
      if (platformSubscription) {
        form.change("quantity", 1);
      } else {
        form.change("quantity", minLicenses);
      }
    },
    [form, platformSubscriptionsByStbpp, stbpps]
  );

  const recommendedStbppIndex = useMemo(() => {
    if (!stbppsArr) return undefined;

    return Math.floor(stbppsArr.length / 2);
  }, [stbppsArr]);

  useEffect(() => {
    if (recommendedStbppIndex !== undefined) {
      onChange(stbppsArr[recommendedStbppIndex].attributes.id);
    }
  }, [recommendedStbppIndex]);

  const subscriptionTiers = platformFeaturesData?.subscription_tier;
  const platformFeatureGroups = platformFeaturesData?.platform_feature_group;
  const stbppfs =
    platformFeaturesData?.subscription_tier_billable_platform_product_platform_feature;

  return (
    <div className="relay-pricing-container">
      {stbppsArr
        ? stbppsArr.map((stbpp, idx) => {
            const {
              attributes: {
                id,
                billable_id: billableId,
                subscription_tier_id: subscriptionTierId
              }
            } = stbpp;
            const recommended = idx === recommendedStbppIndex;
            const platformSubscription = platformSubscriptionsByStbpp[id];
            const subscriptionTier = subscriptionTiers[subscriptionTierId];
            const platformFeatureGroup = platformFeatureGroups[billableId];

            return (
              <div
                key={id}
                className={`relay-pricing-item ${
                  values.stbppId === id ? " selected" : ""
                }`}
              >
                <ProductHeader
                  stbpp={stbpp}
                  onChange={onChange}
                  recommended={recommended}
                  subscriptionTier={subscriptionTier}
                  platformFeatureGroup={platformFeatureGroup}
                  platformSubscription={platformSubscription}
                />
                <ProductFeatures
                  form={form}
                  stbpp={stbpp}
                  stbppfs={stbppfs}
                  onChange={onChange}
                  subscriptionTiers={subscriptionTiers}
                  prevStbpp={idx ? stbppsArr[idx - 1] : undefined}
                />
              </div>
            );
          })
        : null}
    </div>
  );
};

Products.defaultProps = {
  stbpps: undefined,
  platformFeaturesData: undefined,
  platformSubscriptionsByStbpp: undefined
};

Products.propTypes = {
  stbpps: PropTypes.instanceOf(Object),
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  platformFeaturesData: PropTypes.instanceOf(Object),
  platformSubscriptionsByStbpp: PropTypes.instanceOf(Object)
};

export default Products;
