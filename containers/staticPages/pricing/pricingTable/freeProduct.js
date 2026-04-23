import Link from "next/link";
import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";

import getPath from "../../../../config/url";
import Image from "../../../../components/image";
import greenCheckImage from "../../../../public/images/green-check.svg";

const FreeProduct = ({ auth, productHash }) => {
  const [expand, setExpand] = useState(false);

  const toggleExpand = useCallback(() => setExpand(!expand), [expand]);

  const getStartedPath = useMemo(() => {
    if (!auth.organization) {
      return getPath("signUpPath").as;
    }

    return getPath("setupGuidePath", {
      organization_id: auth.organization?.attributes?.slug
    }).as;
  }, [auth.organization]);

  const features = useMemo(() => Object.values(productHash.tiers.free.features), [productHash.tiers.free.features]);

  return (
    <article data-content={3} className="pricing-tab-content xtend is-opened">
      <section className="pricing-table-section section-wrapper">
        <section className="content-wrapper">
          <div className={`price-custom-container${expand ? " expanded" : ""}`}>
            <div className="price-custom-container-left">
              <div>
                <span className="price-header-label">Free</span>
                {"  "}
                <div className="price-header">
                  $0&nbsp;<span className="price-header-sm">USD</span>
                </div>
              </div>

              <Link passHref href={getStartedPath}>
                <a className="button is-fullwidth is-light is-green is-large">
                  <span>Get Started</span>
                  <i className="fa fa-chevron-right" />
                </a>
              </Link>

              <div className="price-txt-info">
                <h4>No credit card needed</h4>
                <p>{productHash.description}</p>
              </div>
            </div>
            <div className="price-custom-container-right">
              <div className="price-custom-container-right-inner">
                <h4>{productHash.productName}</h4>
                <p>{`List of features on the ${productHash.productName.toLowerCase()} product`}</p>
                <div className="price-custom-container-list">
                  {features.map((feature) => {
                    if (feature.featureName && feature.data.value)
                      return (
                        <div key={feature.featureKey} className="price-custom-container-item">
                          <Image src={greenCheckImage} alt="" />
                          &nbsp;&nbsp;
                          <span className="price-custom-text">{feature.data.description}</span>
                        </div>
                      );
                    return null;
                  })}
                </div>
                <button
                  type="button"
                  onClick={toggleExpand}
                  className="button is-outlined is-fullwidth is-large is-grey"
                >
                  {expand ? "Collapse list" : "Expand list"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>
    </article>
  );
};

FreeProduct.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  productHash: PropTypes.instanceOf(Object).isRequired
};

export default FreeProduct;
