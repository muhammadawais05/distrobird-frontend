import PropTypes from "prop-types";

import Image from "../../../components/image";
import { titleize } from "../../../lib/object";
import { numberWithCommas } from "../../../lib/number";
import tooltipIconImage from "../../../public/images/tooltip-icon.svg";

const ProductHeader = ({
  stbpp,
  onChange,
  recommended,
  subscriptionTier,
  platformFeatureGroup,
  platformSubscription
}) => {
  const {
    attributes: { id, amount, restrictions }
  } = stbpp;
  const licensesCount = platformSubscription?.attributes?.licenses_count || 0;
  const assignedLicensesCount = platformSubscription?.attributes?.assigned_licenses_count || 0;
  const percentageAssigned = licensesCount ? (assignedLicensesCount / licensesCount) * 100.0 : 100;

  return (
    <div onClick={() => onChange(id)} className="relay-pricing-sticky-header">
      <div className="relay-pricing-item-label">
        {`${titleize(platformFeatureGroup.attributes.name)} (${titleize(subscriptionTier.attributes.name)})`}
        {recommended && <span className="relay-pricing-item-tag">Recommended</span>}
      </div>
      <div className="relay-pricing-info">
        <h2 className="relay-pricing-value">
          {`${numberWithCommas(amount / 100.0)} USD `}
          {restrictions.discount?.year?.months_free ? (
            <div className="tooltip-group">
              <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
              <div className="tooltip-content bottom">
                {`${restrictions.discount.year.months_free} months off for annual subscriptions`}
                <div className="tooltip-content-ext" />
              </div>
            </div>
          ) : null}
        </h2>
        <small className="relay-pricing-value-disc">
          {`Per user/${restrictions.plans[0]} billed ${restrictions.plans[0]}ly`}
        </small>
      </div>
      <div className="relay-pricing-main-disc">{platformFeatureGroup.attributes.description}</div>
      <div>
        <span className="billing-item-info">
          <span>{`${assignedLicensesCount}/${licensesCount} `}</span>
          assigned
        </span>
        <div className="c-progress-bar">
          <div className="c-progress-bar-meter" style={{ width: `${percentageAssigned}%` }} />
        </div>
      </div>
    </div>
  );
};

ProductHeader.propTypes = {
  onChange: PropTypes.func.isRequired,
  recommended: PropTypes.bool.isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired,
  subscriptionTier: PropTypes.instanceOf(Object).isRequired,
  platformFeatureGroup: PropTypes.instanceOf(Object).isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default ProductHeader;
