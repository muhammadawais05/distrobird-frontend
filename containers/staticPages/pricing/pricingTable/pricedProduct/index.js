import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import Tier from "./tier";
import ComparisonTable from "./comparisonTable";
import { capitalize } from "../../../../../lib/object";

const PricedProduct = ({ auth, frequency, setFrequency, productHash, productAmount }) => {
  const plans = useMemo(() => {
    const obj = {};
    Object.values(productHash.tiers).forEach(({ restrictions }) => {
      restrictions.plans.forEach((plan) => {
        obj[plan] = true;
      });
    });
    return obj;
  }, [productHash.tiers]);

  const onFrequencyChange = useCallback(
    (e) => {
      setFrequency(e.target.value);
    },
    [setFrequency]
  );

  const tiers = useMemo(
    () => Object.values(productHash.tiers).filter((tierHash) => tierHash.restrictions.plans_hash[frequency]),
    [frequency, productHash.tiers]
  );

  useEffect(() => {
    if (!frequency) {
      setFrequency(Object.keys(plans)[0]);
    }
  }, [frequency, plans, setFrequency]);

  const popularIdx = useMemo(() => {
    return Math.floor(tiers.length / 2);
  }, [tiers.length]);

  return (
    <article className="pricing-tab-content xtend is-opened">
      <section className="pricing-table-section has-4 section-wrapper">
        <div className="content-wrapper no-grid">
          <div className="control-container">
            <div className="level">
              <div className="level-item">
                <label>Billed&nbsp;</label>
                <select className="p-control" value={frequency} onChange={onFrequencyChange}>
                  {Object.keys(plans).map((plan) => (
                    <option key={plan} value={plan}>
                      {`${capitalize(plan)}ly`}
                    </option>
                  ))}
                </select>
              </div>
              {frequency === "month" && (
                <>
                  &nbsp; &nbsp;
                  <div className="level-item">
                    <span className="tag">
                      <span className="has-text-gr">2 months</span>&nbsp;free for yearly subscriptions.
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <section className="content-wrapper">
          {tiers.map((tierHash, idx) => (
            <Tier
              auth={auth}
              plans={plans}
              tierHash={tierHash}
              frequency={frequency}
              key={tierHash.tierKey}
              popular={idx === popularIdx}
              previousTierHash={idx ? tiers[idx - 1] : undefined}
              amount={productAmount(productHash.productKey, tierHash.tierKey)}
            />
          ))}
        </section>
      </section>
      <ComparisonTable auth={auth} productHash={productHash} />
    </article>
  );
};

PricedProduct.defaultProps = {
  frequency: undefined
};

PricedProduct.propTypes = {
  frequency: PropTypes.string,
  setFrequency: PropTypes.func.isRequired,
  productAmount: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  productHash: PropTypes.instanceOf(Object).isRequired
};

export default PricedProduct;
