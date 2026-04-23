import PropTypes from "prop-types";
import { Fragment, useState } from "react";

import {
  referrerPricingDetails,
  whiteLabelPricingDetails
} from "../../../../lib/resourceUtil/admin";

const SubscriptionProductAccordion = ({ partner, product, values }) => {
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen(!open);

  const isWhiteLabel = partner.attributes.partner_type === "white_label";

  return (
    <div className={`block-accordion-wrapper${open ? " is-opened" : ""}`}>
      <div className="block-accordion-head" onClick={toggleOpen}>
        <p>
          <b>{product.name}</b>{" "}
          <i className={`fas fa-chevron-${open ? "up" : "down"}`} />
        </p>
      </div>
      {open && (
        <div className="block-accordion-content">
          {product.tiers.map((tier, idx) => {
            const pricingDetails = isWhiteLabel
              ? whiteLabelPricingDetails(
                  partner,
                  tier.attributes.amount,
                  values.subscription_products_markup
                )
              : referrerPricingDetails(partner, tier.attributes.amount);
            return (
              <Fragment key={tier.attributes.id}>
                <p className="block-accordion-info">
                  <b>{tier.label}</b>
                </p>
                <div className="block-accordion-info">
                  <span>
                    Wholesale price:{" "}
                    <span className="user-info">
                      {pricingDetails.wholeSale}
                    </span>
                  </span>
                </div>
                <div className="block-accordion-info">
                  <span>
                    Retail price:{" "}
                    <span className="user-info">{pricingDetails.retail}</span>
                  </span>
                </div>
                {isWhiteLabel && (
                  <div className="block-accordion-info">
                    <span>
                      Your price:{" "}
                      <span className="user-info">
                        {pricingDetails.whiteLabel}
                      </span>
                    </span>
                  </div>
                )}
                {isWhiteLabel && (
                  <div className="block-accordion-info">
                    <span>
                      Markup commission:{" "}
                      <span className="user-info">
                        {pricingDetails.commission}
                      </span>
                    </span>
                  </div>
                )}
                <div className="block-accordion-info">
                  <span>
                    Net earnings:{" "}
                    <span className="user-info">{pricingDetails.net}</span>
                  </span>
                </div>
                {idx !== product.tiers.length - 1 && (
                  <hr className="user-info-divider" />
                )}
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
};

SubscriptionProductAccordion.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired,
  product: PropTypes.instanceOf(Object).isRequired,
  partner: PropTypes.instanceOf(Object).isRequired
};

export default SubscriptionProductAccordion;
