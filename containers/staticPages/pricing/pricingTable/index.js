import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";

import Product from "./product";
import Image from "../../../../components/image";
import curveImage from "../../../../public/images/curve.png";
import curve2Image from "../../../../public/images/curve-2.png";
import SuspenceComponent from "../../../../components/suspense";
import { productIsFree } from "../../../../lib/resourceUtil/billing";
import PricingTableSkeleton from "../../../../components/skeletons/pricing/pricingTable";

const PricingTable = ({ auth, frequency, setFrequency, productsHash, productAmount }) => {
  const [currentTab, setCurrentTab] = useState(1);

  const tabs = useMemo(() => Object.values(productsHash || {}).map(({ productName }) => productName), [productsHash]);
  const tabKeys = useMemo(() => Object.values(productsHash || {}).map(({ productKey }) => productKey), [productsHash]);

  const renderTable = useCallback(
    () => (
      <div>
        <section className="pricing-plan-tabs xtend">
          <div className="tabs is-centered">
            <ul>
              {tabs.map((tab, index) => (
                <li
                  key={index}
                  onClick={() => setCurrentTab(index)}
                  className={index === currentTab ? "is-active" : ""}
                >
                  <Image src={curveImage} className="left-curve" alt="" />
                  <a>
                    {tab}
                    {productIsFree(productsHash[tabKeys[index]]) ? (
                      <>
                        &nbsp;<span className="tag">free</span>
                      </>
                    ) : null}
                  </a>
                  <Image src={curve2Image} className="right-curve" alt="" />
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Product
          auth={auth}
          frequency={frequency}
          setFrequency={setFrequency}
          productAmount={productAmount}
          productHash={productsHash[tabKeys[currentTab]]}
        />
      </div>
    ),
    [auth, currentTab, frequency, productAmount, productsHash, setFrequency, tabKeys, tabs]
  );

  return (
    <SuspenceComponent
      noAuth
      hasData
      auth={auth}
      data={productsHash}
      component={renderTable}
      skeleton={PricingTableSkeleton}
    />
  );
};

PricingTable.defaultProps = {
  frequency: undefined,
  productsHash: undefined
};

PricingTable.propTypes = {
  frequency: PropTypes.string,
  setFrequency: PropTypes.func.isRequired,
  productAmount: PropTypes.func.isRequired,
  productsHash: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default PricingTable;
