import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useState, Fragment, useEffect } from "react";

import NewItem from "../../../items/newItem";
import CREDS from "../../../../config/creds";
import ItemCard from "../../../items/itemCard";
import ItemsSearch from "../../../items/search";
import { numberWithCommas } from "../../../../lib/number";
import { checkMemberCan } from "../../../common/can/member";
import NumberInput from "../../../../components/inputs/numberInput";
import { CREATE_ITEMS } from "../../../../config/ability/constants";

const CREATE_ACTIONS = [CREATE_ITEMS];

const Item = ({ auth, form, online, values, organizationStat }) => {
  const [addNewItem, setAddNewItem] = useState(false);

  const canCreate = checkMemberCan({ auth, actions: CREATE_ACTIONS });

  useEffect(() => {
    if (addNewItem) setAddNewItem(canCreate);
  }, [canCreate]);

  const toggleAddNewItem = () => {
    setAddNewItem(!addNewItem);
  };

  const afterSave = (response) => {
    const { attributes } = Object.values(response.item)[0];
    const option = { ...attributes };
    option.amounts = attributes.item_amount_ids.map((id) => {
      const item_amount = response.item_amount[id];
      return {
        id: item_amount.attributes.id,
        amount: item_amount.attributes.amount
      };
    });
    form.change("item", option);
    form.change("amount", option.amounts[0].amount / 100.0);
    form.change("item_amount_id", option.amounts[0].id);
    toggleAddNewItem();
  };

  const { item, amount, item_amount_id } = values;

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Item Details</div>
        </label>
        {addNewItem ? (
          <Field
            name="item"
            online={online}
            validate={(value) => (value ? undefined : " ")}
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
            <ItemsSearch
              auth={auth}
              withAmounts
              name="item"
              online={online}
              validate={(item) => (item ? undefined : " ")}
              handleOptionSelect={(option) => {
                form.change("item", option);
                form.change(
                  "item_amount_id",
                  option.amounts.length ? option.amounts[0].id : undefined
                );
                form.change(
                  "amount",
                  option.amounts.length
                    ? option.amounts[0].amount / 100.0
                    : undefined
                );
              }}
            />
            {canCreate && (
              <a className="form-link addition" onClick={toggleAddNewItem}>
                + Add new item
              </a>
            )}
          </>
        )}
      </div>
      {item ? (
        <>
          <div className="relay-modal-list charge-list input-group">
            <ItemCard
              item={item}
              amount={amount}
              classes={{
                desc: "relay-modal-list-info",
                name: "relay-modal-list-title",
                icon: "relay-modal-list-icon-lg",
                details: "relay-modal-list-details"
              }}
              remove={() => {
                form.change("item", undefined);
                form.change("amount", undefined);
                form.change("item_amount_id", undefined);
              }}
            />
          </div>
          <div className="payment-amount-wrapper">
            {item.amounts.length > 1
              ? item.amounts.map((item_amount) => {
                  return (
                    <Fragment key={item_amount.id}>
                      <label
                        onClick={() => {
                          form.change("item_amount_id", item_amount.id);
                          form.change("amount", item_amount.amount / 100.0);
                        }}
                        className="radio-select-label"
                      >
                        {numberWithCommas(item_amount.amount / 100.0)}
                      </label>
                      <input
                        readOnly
                        type="radio"
                        className="radio-select"
                        name="radio-select-amount"
                        checked={item_amount_id === item_amount.id}
                      />
                    </Fragment>
                  );
                })
              : ""}
            {item.allow_customer_specify_different_amount && (
              <div className="static-input-group input-group">
                <label className="static-content" htmlFor="custom-amount">
                  $
                </label>
                <Field
                  name="amount"
                  placeholder="--"
                  decimalPlaces={2}
                  component={NumberInput}
                  min={CREDS.stripeMinAmount}
                  max={CREDS.stripeMaxAmount}
                  className="input-text static-left"
                  onChange={(_, amount) => {
                    form.change("amount", amount);
                    form.change("item_amount_id", undefined);
                  }}
                  validate={(val) => (val ? undefined : "Required")}
                />
              </div>
            )}
          </div>
        </>
      ) : (
        ""
      )}
    </>
  );
};

Item.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Item;
