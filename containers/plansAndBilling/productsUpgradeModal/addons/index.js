import PropTypes from "prop-types";

import ProductsSummary from "../summary";
import Image from "../../../../components/image";
import { capitalize } from "../../../../lib/object";
import { numberWithCommas } from "../../../../lib/number";
import NumberInput from "../../../../components/inputs/numberInput";
import counterSubImage from "../../../../public/images/counter-sub.svg";
import counterAddImage from "../../../../public/images/counter-add.svg";

const Addons = ({ form, values, productMatrix }) => {
  const onCheckboxChange = (stbppId) => {
    const addons = { ...values.addons };
    const { checked } = values.addons[stbppId];
    addons[stbppId].checked = !checked;
    form.change("addons", addons);
  };

  const onQuantityChange = (addon, value) => {
    if (value) {
      const addons = { ...values.addons };
      addons[addon.stbppId].quantity = parseInt(value, 10);
      form.change("addons", addons);
    }
  };

  return (
    <div className="relay-modal-body form-body no-scroll">
      <ProductsSummary values={values} productMatrix={productMatrix} />
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Select add-ons</div>
        </label>
        <div className="product-plan-wrapper for-addons">
          {Object.values(productMatrix.addons).map((addon) => {
            const { checked, quantity } = values.addons[addon.stbppId];
            return (
              <div key={addon.stbppId} className="product-plan-block">
                <input
                  type="checkbox"
                  checked={checked}
                  className="product-block-checkbox"
                  onChange={() => {
                    onCheckboxChange(addon.stbppId);
                  }}
                />
                <label
                  className="product-plan-content"
                  onClick={(e) => {
                    e.preventDefault();
                    onCheckboxChange(addon.stbppId);
                  }}
                >
                  <b className="product-addon-name">{capitalize(addon.addonName)}</b>
                  <p className="product-addon-price">
                    <span className="price-top">
                      <b>{`${numberWithCommas(addon.amount / 100.0)}/month`}</b>
                    </span>
                    <span className="price-bottom">
                      {addon.restrictions.num_of_units ? (
                        ` for ${addon.restrictions.num_of_units} ${addon.addonName.toLowerCase()}`
                      ) : (
                        <>&nbsp;</>
                      )}
                    </span>
                  </p>
                  <p className="product-addon-desc">{addon.description}</p>
                  {addon.restrictions.num_of_units ? (
                    <div className="product-addon-desc">
                      <div className="input-group">
                        <div className="counter-input-group">
                          <div
                            className="counter-action"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onQuantityChange(addon, quantity - 1);
                            }}
                          >
                            <Image alt="counter reduce action icon" src={counterSubImage} />
                          </div>
                          <NumberInput
                            disabled
                            isInteger
                            name="quantity"
                            onChange={() => {}}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="input-text counter-input"
                            min={addon.restrictions.num_of_units}
                            value={quantity * addon.restrictions.num_of_units}
                          />
                          <div
                            className="counter-action"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onQuantityChange(addon, quantity + 1);
                            }}
                          >
                            <Image alt="counter add action icon" src={counterAddImage} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

Addons.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  productMatrix: PropTypes.instanceOf(Object).isRequired
};

export default Addons;
