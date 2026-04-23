import PropTypes from "prop-types";
import { useState } from "react";

import {
  meteredPricingLabels,
  referrerPricingDetails,
  whiteLabelPricingDetails
} from "../../../../lib/resourceUtil/admin";

const MeteredProductAccordion = ({ partner, product, values }) => {
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen(!open);

  const isWhiteLabel = partner.attributes.partner_type === "white_label";

  const pricingDetails = isWhiteLabel
    ? whiteLabelPricingDetails(partner, parseFloat(product.value), values.metered_products_markup, false)
    : referrerPricingDetails(partner, parseFloat(product.value), false);

  return (
    <div className={`block-accordion-wrapper${open ? " is-opened" : ""}`}>
      <div className="block-accordion-head" onClick={toggleOpen}>
        <p>
          <b>{meteredPricingLabels[product.key]}</b> <i className={`fas fa-chevron-${open ? "up" : "down"}`} />
        </p>
      </div>
      {open && (
        <div className="block-accordion-content">
          <div className="block-accordion-info">
            <span>
              Wholesale price: <span className="user-info">{pricingDetails.wholeSale}</span>
            </span>
          </div>
          <div className="block-accordion-info">
            <span>
              Retail price: <span className="user-info">{pricingDetails.retail}</span>
            </span>
          </div>
          {isWhiteLabel && (
            <div className="block-accordion-info">
              <span>
                Your price: <span className="user-info">{pricingDetails.whiteLabel}</span>
              </span>
            </div>
          )}
          {isWhiteLabel && (
            <div className="block-accordion-info">
              <span>
                Markup commission: <span className="user-info">{pricingDetails.commission}</span>
              </span>
            </div>
          )}
          <div className="block-accordion-info">
            <span>
              Net earnings: <span className="user-info">{pricingDetails.net}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

MeteredProductAccordion.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired,
  product: PropTypes.instanceOf(Object).isRequired,
  partner: PropTypes.instanceOf(Object).isRequired
};

export default MeteredProductAccordion;
