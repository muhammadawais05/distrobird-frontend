import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Subscription from "./subscription";
import NumberInput from "../../../../components/inputs/numberInput";

const PartnerPricingTab = ({ auth, online, partner }) => {
  const isWhiteLabel = partner?.attributes.partner_type === "white_label";

  return (
    <>
      <div className="user-info-block input-group has-static-input">
        <div className="user-info-head">
          <b>
            {isWhiteLabel
              ? "Subscription products discount"
              : "Subscription products referrer commission"}
          </b>
        </div>
        <div className="user-info-group">
          <div className="static-input-group small">
            <Field
              max={100}
              decimalPlaces={2}
              component={NumberInput}
              className="input-text static-right"
              name="subscription_products_discount"
            />
            <div className="static-content right">%</div>
          </div>
        </div>
      </div>
      <div className="user-info-block input-group has-static-input">
        <div className="user-info-head">
          <b>
            {isWhiteLabel
              ? "Metered products discount"
              : "Metered products referrer commission"}
          </b>
        </div>
        <div className="user-info-group">
          <div className="static-input-group small">
            <Field
              max={100}
              decimalPlaces={2}
              component={NumberInput}
              name="metered_products_discount"
              className="input-text static-right"
            />
            <div className="static-content right">%</div>
          </div>
        </div>
      </div>
      {isWhiteLabel && (
        <>
          <div className="user-info-block input-group has-static-input">
            <div className="user-info-head">
              <b>Markup commission</b>
            </div>
            <div className="user-info-group">
              <div className="static-input-group small">
                <Field
                  max={100}
                  decimalPlaces={2}
                  component={NumberInput}
                  name="markup_commission"
                  className="input-text static-right"
                />
                <div className="static-content right">%</div>
              </div>
            </div>
          </div>
          <hr />
          <Subscription online={online} partner={partner} />
        </>
      )}
    </>
  );
};

PartnerPricingTab.propTypes = {
  online: PropTypes.bool.isRequired,
  partner: PropTypes.instanceOf(Object).isRequired
};

export default PartnerPricingTab;
