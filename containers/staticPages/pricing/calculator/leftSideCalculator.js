import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useCallback } from "react";

import PricingNumberField from "./pricingNumberField";
import Checkbox from "../../../../components/inputs/checkbox";
import SuspenceComponent from "../../../../components/suspense";
import RangeInput from "../../../../components/inputs/rangeInput";
import { productIsFree } from "../../../../lib/resourceUtil/billing";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import LeftSideCalculatorSkeleton from "../../../../components/skeletons/pricing/leftSideCalculator";

const LeftSideCalculator = ({ form, auth, values, scaleOptions, productsHash }) => {
  const onCheckboxChange = useCallback(
    (event) => {
      if (values[event.target.name]) {
        form.change(event.target.name, false);
      } else {
        form.change(event.target.name, true);
        if (!values[`${event.target.name}_tier`]) {
          form.change(`${event.target.name}_tier`, scaleOptions[event.target.name][0]);
        }
        if (!values[`${event.target.name}_licenses`]) {
          form.change(
            `${event.target.name}_licenses`,
            productsHash[event.target.name].tiers[scaleOptions[event.target.name][0].value].restrictions.min_licenses ||
              1
          );
        }
      }
    },
    [form, productsHash, scaleOptions, values]
  );

  const onTierChange = useCallback(
    (productKey, obj) => {
      const min = productsHash[productKey].tiers[obj.value].restrictions.min_licenses || 1;
      form.change(`${productKey}_tier`, obj);
      if (values[`${productKey}_licenses`] && values[`${productKey}_licenses`] < min) {
        form.change(`${productKey}_licenses`, productsHash[productKey].tiers[obj.value].restrictions.min_licenses || 1);
      }
    },
    [form, productsHash, values]
  );

  const renderLeftSide = useCallback(
    () => (
      <div className="price-calc-wrapper-left">
        <h3>Get a price estimate</h3>
        <div className="price-calc-wrapper-item">
          <span className="price-calc-wrapper-item-title">Choose products</span>
          <div className="label-main-container">
            {Object.values(productsHash).map((productHash) => (
              <label
                key={productHash.productKey}
                className={`input-label-as-container ${values[productHash.productKey] ? "active" : ""}`}
              >
                <Field
                  type="checkbox"
                  className="checkbox"
                  component={Checkbox}
                  onChange={onCheckboxChange}
                  name={productHash.productKey}
                  disabled={!!productIsFree(productHash)}
                />
                <div className="custom-check" />
                <span>{productHash.productName}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="price-calc-wrapper-item">
          <span className="price-calc-wrapper-item-title">Select plans</span>
          <div className="price-calc-input-wrapper-item">
            <div className="settings-input-group">
              {Object.values(productsHash).map((productHash) => (
                <div key={productHash.productKey} className="settings-input-item">
                  <label>{productHash.productName}</label>
                  <Field
                    placeholder="Select"
                    component={SelectInput}
                    className="price-select"
                    name={`${productHash.productKey}_tier`}
                    disabled={!values[productHash.productKey]}
                    options={scaleOptions[productHash.productKey]}
                    onChange={(obj) => onTierChange(productHash.productKey, obj)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="price-calc-wrapper-item">
          <span className="price-calc-wrapper-item-title">Specify no. of users</span>
          <div className="price-calc-input-wrapper-item">
            <div className="settings-input-group">
              {Object.values(productsHash).map((productHash) => (
                <div key={productHash.productKey} className="settings-input-item">
                  <label>{productHash.productName}</label>
                  <div className="counter-input-group">
                    <PricingNumberField
                      form={form}
                      placeholder="Number of Licenses"
                      fieldName={`${productHash.productKey}_licenses`}
                      disabled={!(values[productHash.productKey] && values[`${productHash.productKey}_tier`])}
                      min={
                        productHash.tiers[values[`${productHash.productKey}_tier`]?.value]?.restrictions
                          ?.min_licenses || 1
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="price-calc-wrapper-item">
          <span className="price-calc-wrapper-item-title">SMS &amp; Voice usage</span>
          <div className="price-calc-input-wrapper-item">
            <div className="settings-input-group">
              <div className="settings-input-item is-fullwidth">
                <div className="calc-input-group">
                  <label>How many inbound &amp; outbound SMS will your team send in a month ?</label>
                  <br />
                  <div className="calc-external-val">
                    <small>
                      Up to&nbsp;<b>30k</b>&nbsp;SMS
                    </small>
                  </div>
                  <div className="calc-progress">
                    <Field
                      step={1}
                      name="sms"
                      minValue={0}
                      defaultValue={0}
                      maxValue={30000}
                      component={RangeInput}
                      className="calc-slider"
                      // onChange={onCommissionRateChange}
                      // formatLabel={(value) => `${value || 0}%`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <br />
          <br />
          <br />
          <div className="price-calc-input-wrapper-item">
            <div className="settings-input-group">
              <div className="settings-input-item is-fullwidth">
                <div className="calc-input-group">
                  <label>How many inbound &amp; outbound calls will your team send in a month ?</label>
                  <br />
                  <div className="calc-external-val">
                    <small>
                      Up to&nbsp;<b>30k</b>&nbsp;calls
                    </small>
                  </div>
                  <div className="calc-progress">
                    <Field
                      step={1}
                      minValue={0}
                      name="calls"
                      defaultValue={0}
                      maxValue={30000}
                      component={RangeInput}
                      className="calc-slider"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    [form, onCheckboxChange, onTierChange, productsHash, scaleOptions, values]
  );

  return (
    <SuspenceComponent
      noAuth
      hasData
      auth={auth}
      data={productsHash}
      component={renderLeftSide}
      skeleton={LeftSideCalculatorSkeleton}
    />
  );
};

LeftSideCalculator.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  scaleOptions: PropTypes.instanceOf(Object).isRequired,
  productsHash: PropTypes.instanceOf(Object).isRequired
};

export default LeftSideCalculator;
