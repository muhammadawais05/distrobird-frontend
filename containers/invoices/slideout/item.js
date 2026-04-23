import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useState, useEffect } from "react";

import NewItem from "../../items/newItem";
import CREDS from "../../../config/creds";
import ItemsSearch from "../../items/search";
import { numberWithCommas } from "../../../lib/number";
import { checkMemberCan } from "../../common/can/member";
import NumberInput from "../../../components/inputs/numberInput";
import SelectField from "../../../components/fields/selectField";
import { defaultItem } from "../../../lib/resourceUtil/invoices";
import { CREATE_ITEMS } from "../../../config/ability/constants";
import SelectCreatable from "../../../components/inputs/selectInput/selectCreatable";

const CREATE_ACTIONS = [CREATE_ITEMS];

const Item = ({
  idx,
  auth,
  item,
  field,
  change,
  fields,
  online,
  organizationStat
}) => {
  const [addNewItem, setAddNewItem] = useState(false);

  const [inputValue, setInputValue] = useState("");

  const canCreate = checkMemberCan({ auth, actions: CREATE_ACTIONS });

  useEffect(() => {
    if (addNewItem) setAddNewItem(canCreate);
  }, [canCreate]);

  const handleInputChange = (value) => {
    if (value.trim() === "") {
      setInputValue(value);
    } else if (/^(0|[1-9]\d*)[.]?$|^(0|[1-9]\d*)(\.\d+)?$/.test(value)) {
      const [beforeDecimal, afterDecimal] = value.split(".", 2);
      if (afterDecimal && afterDecimal.length > 2) {
        value = `${beforeDecimal}.${afterDecimal.slice(0, 2)}`;
      }
      setInputValue(value);
    }
  };

  const toggleAddNewItem = () => {
    setAddNewItem(!addNewItem);
  };

  const afterSave = (response) => {
    const { attributes } = Object.values(response.item)[0];
    const option = {
      ...attributes,
      qty: 1,
      item_id: attributes.id
    };
    option.amounts = attributes.item_amount_ids.map((id) => {
      const item_amount = response.item_amount[id];
      return {
        id: item_amount.attributes.id,
        value: item_amount.attributes.id,
        amount: item_amount.attributes.amount,
        label: numberWithCommas(item_amount.attributes.amount / 100.0)
      };
    });
    option.amount = option.amounts[0];
    fields.update(idx, option);
    toggleAddNewItem();
  };

  const amounts = Object.values(item.amounts);

  return (
    <>
      {addNewItem ? (
        <Field
          name={field}
          validate={() => (item.id ? undefined : " ")}
          render={() => (
            <NewItem
              auth={auth}
              online={online}
              afterSave={afterSave}
              cancel={toggleAddNewItem}
              organizationStat={organizationStat}
            />
          )}
        />
      ) : (
        <>
          <div className="item-input-block">
            <div className="for-item-name">
              <ItemsSearch
                auth={auth}
                withAmounts
                name={field}
                online={online}
                validate={() => (item.id ? undefined : " ")}
                handleOptionSelect={(option) => {
                  const selected = fields.value.some((invoice_item) => {
                    return invoice_item.item_id === option.item_id;
                  });
                  if (selected) return;
                  const item = { ...option, qty: 1 };
                  if (item.amounts.length) {
                    item.amount = option.amounts[0];
                  }
                  change(field, item);
                }}
              />
            </div>
            <Field
              isInteger
              readOnly={!item.id}
              name={`${field}.qty`}
              component={NumberInput}
              className="input-text for-quantity"
              validate={(value) => (value || !item.id ? undefined : " ")}
            />
            {item.allow_customer_specify_different_amount ? (
              <div className="for-amount">
                {amounts.length ? (
                  <Field
                    placeholder="Select"
                    inputValue={inputValue}
                    name={`${field}.amount`}
                    component={SelectCreatable}
                    options={Object.values(amounts)}
                    handleInputChange={handleInputChange}
                    styles={{
                      control: { minWidth: "0", width: "9.6rem" }
                    }}
                    filterOption={(option, inputValue) => {
                      if (inputValue && option.data.amount) {
                        return `${inputValue}` === option.label;
                      }
                      return true;
                    }}
                    formatCreateLabel={(value) => `$${value}`}
                    isValidNewOption={(option) => {
                      return option && !item.amounts[option];
                    }}
                    getNewOptionData={(inputValue, optionLabel) => ({
                      value: inputValue,
                      label: `${optionLabel}`
                    })}
                  />
                ) : (
                  <Field
                    decimalPlaces={2}
                    readOnly={!item.id}
                    component={NumberInput}
                    name={`${field}.amount`}
                    min={CREDS.stripeMinAmount}
                    max={CREDS.stripeMaxAmount}
                    className="input-text for-quantity"
                    validate={(value) =>
                      value || !item.id ? undefined : "Required"
                    }
                  />
                )}
              </div>
            ) : (
              <div className="for-amount">
                <SelectField
                  name={`${field}.amount`}
                  options={Object.values(amounts)}
                  styles={{
                    control: { minWidth: "0", width: "9.6rem" }
                  }}
                />
              </div>
            )}
            <div
              className="delete-entry"
              onClick={() => {
                if (fields.length > 1) fields.remove(idx);
              }}
            />
          </div>
          <div className="input-sub-group-child single-line">
            {idx === fields.length - 1 ? (
              <a
                className="form-link addition"
                onClick={() => fields.push(defaultItem)}
              >
                + Add more items
              </a>
            ) : (
              ""
            )}
            {canCreate && (
              <a
                className="right-text form-link addition"
                onClick={toggleAddNewItem}
              >
                + Create new item
              </a>
            )}
          </div>
        </>
      )}
    </>
  );
};

Item.propTypes = {
  idx: PropTypes.number.isRequired,
  change: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  field: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  item: PropTypes.instanceOf(Object).isRequired,
  fields: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Item;
