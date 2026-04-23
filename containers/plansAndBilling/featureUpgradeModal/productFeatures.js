import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../components/image";
import { titleize } from "../../../lib/object";
import greenCheckImage from "../../../public/images/green-check.svg";
import { stbppfsByStbppId } from "../../../lib/resourceUtil/billing";
import tooltipIconImage from "../../../public/images/tooltip-icon.svg";

const ProductFeatures = ({ stbpp, stbppfs, onChange, prevStbpp, subscriptionTiers }) => {
  const [collapsed, setCollapsed] = useState(true);

  const stbppfsByStbpp = stbppfsByStbppId(stbppfs);
  const stbppfIds = stbpp.attributes.subscription_tier_billable_platform_product_platform_feature_ids;
  const prevSubscriptionTier = subscriptionTiers[prevStbpp?.attributes?.subscription_tier_id];

  return (
    <div onClick={() => onChange(stbpp.attributes.id)} className={`relay-pricing-body${collapsed ? " collapsed" : ""}`}>
      <div className="relay-view-link">
        {stbppfIds.length > (prevStbpp ? 7 : 6) && (
          <a
            onClick={(e) => {
              e.stopPropagation();
              setCollapsed(false);
            }}
          >
            {collapsed && (
              <>
                View more <i className="fas fa-chevron-down" />
              </>
            )}
          </a>
        )}
      </div>
      <ul className="relay-pricing-list">
        {prevSubscriptionTier ? (
          <li>
            <Image alt="" className="relay-pricing-list-check" src={greenCheckImage} />
            <b>{`Everything in ${titleize(prevSubscriptionTier.attributes.name)} +`}</b>
          </li>
        ) : null}
        {stbppfIds.map((stbppfId) => {
          const stbppf = stbppfs[stbppfId];
          const {
            attributes: { id, data, platform_feature_id: platformFeatureid }
          } = stbppf;
          const prevStbppf = stbppfsByStbpp[prevStbpp?.attributes?.id]?.[platformFeatureid];

          if (data.description && (!prevStbpp || data.value !== prevStbppf.attributes.data.value)) {
            return (
              <li key={id}>
                <Image alt="" className="relay-pricing-list-check" src={greenCheckImage} />
                <span>
                  {data.description}
                  {data.details ? (
                    <div className="tooltip-group">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content bottom">​​{data.details}</div>
                    </div>
                  ) : null}
                </span>
              </li>
            );
          }

          return null;
        })}
      </ul>
    </div>
  );
};

ProductFeatures.defaultProps = {
  prevStbpp: undefined
};

ProductFeatures.propTypes = {
  onChange: PropTypes.func.isRequired,
  prevStbpp: PropTypes.instanceOf(Object),
  stbpp: PropTypes.instanceOf(Object).isRequired,
  stbppfs: PropTypes.instanceOf(Object).isRequired,
  subscriptionTiers: PropTypes.instanceOf(Object).isRequired
};

export default ProductFeatures;
