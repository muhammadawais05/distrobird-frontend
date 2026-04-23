import pluralize from "pluralize";
import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useRef, useMemo } from "react";

import LeftSideCalculator from "./leftSideCalculator";
import RightSideCalculator from "./rightSideCalculator";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { productIsFree } from "../../../../lib/resourceUtil/billing";

const PricingCalculator = ({ auth, frequency, productsHash, productAmount }) => {
  const finalForm = useRef();

  const scaleOptions = useMemo(() => {
    if (!productsHash) return undefined;

    const obj = {};

    Object.values(productsHash).forEach((productHash) => {
      if (!obj[productHash.productKey]) {
        obj[productHash.productKey] = [];
      }
      Object.values(productHash.tiers).forEach((tierHash) => {
        const min = tierHash.restrictions.min_licenses;
        obj[productHash.productKey].push({
          label: `${tierHash.tierName}${min ? ` - ${min} min ${pluralize("user", min)}` : ""}`,
          value: tierHash.tierKey
        });
      });
    });

    return obj;
  }, [productsHash]);

  const formInitialValues = useMemo(() => {
    if (!productsHash) return undefined;

    const obj = {};

    Object.values(productsHash).forEach((productHash) => {
      if (productIsFree(productHash)) {
        obj[productHash.productKey] = true;
        obj[`${productHash.productKey}_licenses`] = 1;
        obj[`${productHash.productKey}_tier`] = scaleOptions[productHash.productKey][0];
      }
    });

    return obj;
  }, [productsHash, scaleOptions]);

  const submit = () => {};

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      initialValues={formInitialValues}
      render={({ form, values }) => {
        finalForm.current = form;

        return (
          <section className="price-calc-section section-wrapper">
            <div className="content-wrapper">
              <div className="price-calc-wrapper">
                <LeftSideCalculator
                  auth={auth}
                  form={form}
                  values={values}
                  scaleOptions={scaleOptions}
                  productsHash={productsHash}
                />
                <RightSideCalculator
                  auth={auth}
                  values={values}
                  frequency={frequency}
                  productsHash={productsHash}
                  productAmount={productAmount}
                />
              </div>
            </div>
          </section>
        );
      }}
    />
  );
};

PricingCalculator.defaultProps = {
  frequency: undefined,
  productsHash: undefined
};

PricingCalculator.propTypes = {
  frequency: PropTypes.string,
  productAmount: PropTypes.func.isRequired,
  productsHash: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default PricingCalculator;
