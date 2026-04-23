import Link from "next/link";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useMemo, useCallback } from "react";

import getPath from "../../../../config/url";
import { capitalize } from "../../../../lib/object";
import { numberWithCommas } from "../../../../lib/number";
import SuspenceComponent from "../../../../components/suspense";
import RightSideCalculatorSkeleton from "../../../../components/skeletons/pricing/rightSideCalculator";

const RightSideCalculator = ({ auth, values, frequency, productsHash, productAmount }) => {
  const totalAmount = useMemo(() => {
    return productsHash
      ? Object.values(productsHash).reduce((sum, productHash) => {
          if (values[productHash.productKey]) {
            return (
              sum +
              productAmount(productHash.productKey, values[`${productHash.productKey}_tier`].value) *
                values[`${productHash.productKey}_licenses`]
            );
          }
          return sum;
        }, 0)
      : undefined;
  }, [productAmount, productsHash, values]);

  const getStartedPath = useMemo(() => {
    if (!auth.organization) {
      return getPath("signUpPath").as;
    }

    return getPath("billingPath", {
      organization_id: auth.organization?.attributes?.slug
    }).as;
  }, [auth.organization]);

  const renderRightSide = useCallback(
    () => (
      <div className="price-calc-wrapper-right">
        <div className="calc-result-container">
          <div className="calc-block-section">
            <h3 className="calc-title smallest center">{`${capitalize(frequency)}ly estimate`}</h3>
            <div className="calc-block-item-wrapper">
              <span className="calc-block-item-title">Subscriptions</span>
              {Object.values(productsHash).map((productHash) =>
                values[productHash.productKey] ? (
                  <div key={productHash.productKey} className="calc-block-item-flex">
                    <div>
                      <h3>{productHash.productName}</h3>
                      <span>
                        {values[`${productHash.productKey}_tier`].label} plan{" "}
                        <b>({pluralize("user", values[`${productHash.productKey}_licenses`] || 0, true)})</b>
                      </span>
                    </div>
                    <span className="calc-block-item-price">
                      {numberWithCommas(
                        productAmount(productHash.productKey, values[`${productHash.productKey}_tier`].value) *
                          values[`${productHash.productKey}_licenses`],
                        "USD",
                        2
                      )}
                    </span>
                  </div>
                ) : null
              )}
            </div>
            <div className="calc-block-item-wrapper">
              <span className="calc-block-item-title">Usage</span>
              <div className="calc-block-item-flex">
                <div>
                  <h3>SMS</h3>
                  <span>
                    <b>{values.sms}</b> messages
                  </span>
                </div>
                <span className="calc-block-item-price">$14.00</span>
              </div>
              <div className="calc-block-item-flex">
                <div>
                  <h3>Calls</h3>
                  <span>
                    <b>{values.calls}</b> calls
                  </span>
                </div>
                <span className="calc-block-item-price">$09.00</span>
              </div>
            </div>
          </div>
          <div className="calc-block-info">
            <p>You pay</p>
            <span>{`${numberWithCommas(totalAmount, "USD", 2)}/${frequency}`}</span>
          </div>

          <Link passHref href={getStartedPath}>
            <a className="button calc-button is-large is-fullwidth is-dark">Get Started</a>
          </Link>
        </div>
      </div>
    ),
    [frequency, getStartedPath, productAmount, productsHash, totalAmount, values]
  );

  return (
    <SuspenceComponent
      noAuth
      hasData
      auth={auth}
      component={renderRightSide}
      data={productsHash && frequency}
      skeleton={RightSideCalculatorSkeleton}
    />
  );
};

RightSideCalculator.propTypes = {
  frequency: PropTypes.string.isRequired,
  productAmount: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  productsHash: PropTypes.instanceOf(Object).isRequired
};

export default RightSideCalculator;
