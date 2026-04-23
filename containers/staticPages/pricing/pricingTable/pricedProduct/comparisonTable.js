import Link from "next/link";
import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";

import getPath from "../../../../../config/url";
import Image from "../../../../../components/image";
import redCloseImage from "../../../../../public/images/red-close.svg";
import greenCheckImage from "../../../../../public/images/green-check.svg";

const ComparisonTable = ({ auth, productHash }) => {
  const [expand, setExpand] = useState(false);

  const tierKeys = useMemo(() => Object.values(productHash.tiers).map(({ tierKey }) => tierKey), [productHash.tiers]);

  const features = useMemo(() => {
    const obj = {};
    Object.values(productHash.tiers).forEach((tierHash) => {
      Object.values(tierHash.features).forEach((feature) => {
        if (!obj[feature.featureKey]) {
          obj[feature.featureKey] = { featureName: feature.featureName };
        }
        obj[feature.featureKey][tierHash.tierKey] = {
          tierKey: tierHash.tierKey,
          stbppId: tierHash.stbppId,
          ...feature
        };
      });
    });
    return Object.values(obj);
  }, [productHash.tiers]);

  const redirectPath = useCallback(
    (tierKey) => {
      if (!auth.organization) {
        return getPath("signUpPath").as;
      }

      return getPath(tierKey === "free" ? "setupGuidePath" : "productPath", {
        stbpp_id: productHash.tiers[tierKey].stbppId,
        organization_id: auth.organization?.attributes?.slug
      }).as;
    },
    [auth.organization, productHash.tiers]
  );

  return (
    <section className="features-comparison-section section-wrapper">
      <section className="content-wrapper">
        <section className="features-comparison-accordion">
          <div onClick={() => setExpand((val) => !val)} className="features-comparison-table-trigger">
            <span>View complete features comparison table</span>
            &nbsp;
            <i className={`fa ${expand ? "fa-chevron-up" : "fa-chevron-down"}`} />
          </div>
          {expand && (
            <article className={`features-comparison-table ${expand ? "active" : ""}`}>
              <section className="features-comparison-tr for-header">
                <p className="features-comparison-th for-title">Features</p>
                {tierKeys.map((key) => {
                  const { tierName } = productHash.tiers[key];
                  return (
                    <p key={tierName} className="features-comparison-th for-plan">
                      {tierName}
                    </p>
                  );
                })}
              </section>
              {features.map((feature) => {
                return feature.featureName ? (
                  <section key={feature.featureKey} className="features-comparison-tr">
                    <p className="features-comparison-td for-title">{feature.featureName}</p>
                    {tierKeys.map((tierKey) => {
                      return (
                        <p key={`${feature[tierKey]}-${tierKey}`} className="features-comparison-td for-plan">
                          {feature[tierKey]?.data?.value === true ? (
                            <Image
                              src={greenCheckImage}
                              className="pricing-feature-icon"
                              alt="green check icon for available feature"
                            />
                          ) : (
                            feature[tierKey]?.data?.value || (
                              <Image alt="not available" src={redCloseImage} className="pricing-feature-icon" />
                            )
                          )}
                        </p>
                      );
                    })}
                  </section>
                ) : null;
              })}
              <section className="features-comparison-tr features-cta">
                <p className="features-comparison-td for-title" />
                {tierKeys.map((tierKey) => {
                  return (
                    <p key={tierKey} className="features-comparison-td for-plan">
                      <Link passHref href={redirectPath(tierKey)}>
                        <a className="button is-black is-mid">
                          <span>Get Started</span>
                          <i className="fa fa-chevron-right" />
                        </a>
                      </Link>
                    </p>
                  );
                })}
              </section>
            </article>
          )}
        </section>
      </section>
    </section>
  );
};

ComparisonTable.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  productHash: PropTypes.instanceOf(Object).isRequired
};

export default ComparisonTable;
