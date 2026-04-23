import PropTypes from "prop-types";
import { useRef } from "react";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";

import getPath from "../../../../config/url";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { useWithSWR } from "../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../components/suspense";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import MeteredProductAccordions from "./meteredProductAccordions";
import NumberInput from "../../../../components/inputs/numberInput";
import updatePartner from "../../../../actions/partners/updatePartner";
import { dispatchOtherReplay, formatFloat } from "../../../../lib/object";
import SubscriptionProductAccordions from "./subscriptionProductAccordions";
import getPlatformData from "../../../../actions/platformData/getPlatformData";
import getSubscriptionTierBillablePlatformProducts from "../../../../actions/subscriptionTierBillablePlatformProducts/getSubscriptionTierBillablePlatformProducts";

const WhiteLabelSlideOut = ({
  auth,
  online,
  partner,
  onUpdate,
  updatePartner,
  closeSlideOut,
  getPlatformData,
  getSubscriptionTierBillablePlatformProducts
}) => {
  const initialValues = useRef({
    metered_products_markup: formatFloat(partner.attributes.metered_products_markup),
    subscription_products_markup: formatFloat(partner.attributes.subscription_products_markup)
  });

  const stbppBaseUrl = useRef("");
  const platformDataBaseUrl = useRef("");

  if (stbppBaseUrl.current === "") {
    stbppBaseUrl.current = getPath("subscriptionTierBillablePlatformProductsPath").as;
  }

  if (platformDataBaseUrl.current === "") {
    platformDataBaseUrl.current = getPath("platformDataPath").as;
  }

  const fetchOn = () => {
    if (auth.user?.attributes.role === "admin") return true;
    throw "incomplete parameters";
  };

  const stbpps = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl: stbppBaseUrl.current,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getSubscriptionTierBillablePlatformProducts
  });

  const platformData = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getPlatformData,
    config: DISABLE_ALL_REVALIDATION,
    baseUrl: platformDataBaseUrl.current
  });

  const submit = (values) => {
    const params = {
      id: partner.id,
      partner: {
        type: "for_white_label_pricing",
        metered_products_markup: values.metered_products_markup || 0,
        subscription_products_markup: values.subscription_products_markup || 0
      }
    };

    dispatchOtherReplay(submit, values);

    updatePartner(params).then((response) => {
      onUpdate(response);
      closeSlideOut();
    });
  };

  const isWhiteLabel = partner.attributes.partner_type === "white_label";

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ handleSubmit, values }) => {
        return (
          <>
            <header className="slideout-header level">
              <div className="level-left">
                <div className="level-item tasks-title">
                  <i className="fas fa-check" /> Subscription product discount
                </div>
              </div>
              <div className="level-right header-action">
                <div className="close-button" onClick={closeSlideOut} />
              </div>
            </header>
            <article className="pricing form-section is-active">
              <section className="form-body">
                {isWhiteLabel ? (
                  <div className="user-info-block input-group has-static-input">
                    <div className="user-info-head">
                      <b>Subscription products markup</b>
                    </div>
                    <div className="user-info-group">
                      <div className="static-input-group small">
                        <Field
                          max={100}
                          decimalPlaces={2}
                          component={NumberInput}
                          name="subscription_products_markup"
                          className="input-text static-right"
                        />
                        <div className="static-content right">%</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="user-info-block input-group has-static-input">
                    <div className="user-info-head">
                      <b>Subscription products referrer commission</b>
                    </div>
                    <div className="user-info-group">{`${partner.attributes.subscription_products_discount}%`}</div>
                  </div>
                )}
                <SuspenseComponent
                  hasData
                  auth={auth}
                  skeleton={() => <></>}
                  component={SubscriptionProductAccordions}
                  data={stbpps.data ? { data: stbpps.data, values, partner } : undefined}
                />
                <hr className="user-info-divider" />
                {isWhiteLabel ? (
                  <div className="user-info-block input-group has-static-input">
                    <div className="user-info-head">
                      <b>Metered products markup</b>
                    </div>
                    <div className="user-info-group">
                      <div className="static-input-group small">
                        <Field
                          max={100}
                          decimalPlaces={2}
                          component={NumberInput}
                          name="metered_products_markup"
                          className="input-text static-right"
                        />
                        <div className="static-content right">%</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="user-info-block input-group has-static-input">
                    <div className="user-info-head">
                      <b>Metered products referrer commission</b>
                    </div>
                    <div className="user-info-group">{`${partner.attributes.metered_products_discount}%`}</div>
                  </div>
                )}
                <SuspenseComponent
                  hasData
                  auth={auth}
                  skeleton={() => <></>}
                  component={MeteredProductAccordions}
                  data={platformData.data ? { data: platformData.data, values, partner } : undefined}
                />
              </section>
              <footer className="form-footer level">
                <div className="level-left" />
                <div className="level-right">
                  <div className="level-item">
                    <button onClick={handleSubmit} className="next button is-small is-link">
                      Save
                    </button>
                  </div>
                </div>
              </footer>
            </article>
          </>
        );
      }}
    />
  );
};

WhiteLabelSlideOut.propTypes = {
  online: PropTypes.bool.isRequired,
  onUpdate: PropTypes.func.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  updatePartner: PropTypes.func.isRequired,
  getPlatformData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  partner: PropTypes.instanceOf(Object).isRequired,
  getSubscriptionTierBillablePlatformProducts: PropTypes.func.isRequired
};

export default connect(null, {
  updatePartner,
  getPlatformData,
  getSubscriptionTierBillablePlatformProducts
})(WhiteLabelSlideOut);
