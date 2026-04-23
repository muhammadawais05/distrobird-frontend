import Link from "next/link";
import PropTypes from "prop-types";
import { useState, useMemo } from "react";

import getPath from "../../../../../config/url";
import Image from "../../../../../components/image";
import { numberWithCommas } from "../../../../../lib/number";
import greenCheckImage from "../../../../../public/images/green-check.svg";
import tooltipIconImage from "../../../../../public/images/tooltip-icon.svg";

const Tier = ({ amount, popular, frequency, tierHash, auth, previousTierHash }) => {
  const [expand, setExpand] = useState(false);

  const getStartedPath = useMemo(() => {
    if (!auth.organization) {
      return getPath("signUpPath").as;
    }

    return getPath(tierHash.tierKey === "free" ? "setupGuidePath" : "productPath", {
      stbpp_id: tierHash.stbppId,
      organization_id: auth.organization?.attributes?.slug
    }).as;
  }, [auth.organization, tierHash.stbppId, tierHash.tierKey]);

  const featureKeys = useMemo(() => Object.keys(tierHash.features), [tierHash.features]);

  return (
    <article className={`pricing-column ${expand ? " active" : ""}${popular ? " for-subscription" : ""}`}>
      <header className="pricing-column-header">
        <p className={`pricing-column-info sub-price${popular ? " has-tag" : ""}`}>
          {tierHash.tierName}
          {popular && <span className="price-tag">Popular</span>}
        </p>
        <h5 className="pricing-column-price section-header">
          {`${numberWithCommas(amount)} USD`}&nbsp;
          {frequency === "month" &&
          tierHash.restrictions.plans_hash?.year &&
          tierHash.restrictions.discount?.year?.months_free ? (
            <div className="tooltip-group bottom">
              <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
              <div className="tooltip-content">
                ​​ ​​​​{`${tierHash.restrictions.discount.year.months_free} months free for yearly subscriptions`}
                <div className="tooltip-content-ext" />
              </div>
            </div>
          ) : null}
        </h5>
        <p className="monthly-billing">{`Per user billed ${frequency}ly`}</p>
        <p className="best-for">
          {tierHash.restrictions.description}
          {tierHash.restrictions.commitment_in_months ? (
            <>
              &nbsp;
              <b>
                <a>Contact sales</a>
              </b>
            </>
          ) : null}
        </p>
        <Link passHref href={getStartedPath}>
          <a className="button is-black is-mid">
            <span>Get Started</span>
            <i className="fas fa-chevron-right" />
          </a>
        </Link>
      </header>
      <section className="pricing-column-body">
        <ul className="pricing-feature-list">
          {previousTierHash ? (
            <li className="pricing-feature">
              <Image
                src={greenCheckImage}
                className="pricing-feature-icon"
                alt="green check icon for available feature"
              />
              <p className="pricing-feature-name">{`Everything in ${previousTierHash.tierName} +`}</p>
            </li>
          ) : null}
          {featureKeys.map((key) => {
            const feature = tierHash.features[key];
            if (
              feature.featureName &&
              feature.data.description &&
              (!previousTierHash || feature.data.value !== previousTierHash.features[key]?.data?.value)
            ) {
              return (
                <li key={`${key}-${tierHash.tierKey}`} className="pricing-feature">
                  <Image
                    src={greenCheckImage}
                    className="pricing-feature-icon"
                    alt="green check icon for available feature"
                  />
                  <p className="pricing-feature-name">
                    {feature.data.description} &nbsp;
                    {feature.data.details ? (
                      <div className="tooltip-group bottom">
                        <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
                        <div className="tooltip-content">
                          ​​ {feature.data.details}
                          <div className="tooltip-content-ext" />
                        </div>
                      </div>
                    ) : null}
                  </p>
                </li>
              );
            }
            return null;
          })}
        </ul>
        <button
          type="button"
          onClick={() => setExpand((exp) => !exp)}
          className="button is-outlined is-fullwidth is-mid iis-dark"
        >
          <span>
            <b>View {expand ? "less" : "all"}</b>
          </span>
          <span className="icon is-small">
            <i className={`fas fa-angle-${expand ? "up" : "down"}`} aria-hidden="true" />
          </span>
        </button>
      </section>
    </article>
  );
};
Tier.defaultProps = {
  previousTierHash: undefined
};

Tier.propTypes = {
  popular: PropTypes.bool.isRequired,
  amount: PropTypes.number.isRequired,
  frequency: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  previousTierHash: PropTypes.instanceOf(Object),
  tierHash: PropTypes.instanceOf(Object).isRequired
};

export default Tier;
