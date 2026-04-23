import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Field } from "react-final-form";
import { useCallback } from "react";

import getPath from "../../config/url";
import getItems from "../../actions/items/getItems";
import { stringifyUrlAndParams } from "../../lib/object";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const placeholder = "Search by item name";

const ItemsSearch = ({
  auth,
  name,
  online,
  validate,
  getItems,
  withAmounts,
  handleOptionSelect
}) => {
  const handleInputChange = useCallback(
    debounce((value, callback) => {
      if (!online) return;

      const inputValue = value.trim();
      if (inputValue.length) {
        const params = {
          name: value,
          type: withAmounts ? "for_like_name_with_amounts" : "for_like_name"
        };
        const url = stringifyUrlAndParams(
          getPath("itemsPath", {
            organization_id: auth.organization.id
          }).as,
          params
        );
        getItems(url, withAmounts)
          .then(response => {
            if (withAmounts) {
              const options = [];
              Object.keys(response.item).forEach(key => {
                const { attributes } = response.item[key];
                const option = { ...attributes };
                option.item_id = attributes.id;
                if (attributes.item_amount_ids) {
                  option.amounts = attributes.item_amount_ids.map(id => {
                    const item_amount = response.item_amount[id];
                    return {
                      id: item_amount.attributes.id,
                      value: item_amount.attributes.id,
                      amount: item_amount.attributes.amount,
                      label: `${item_amount.attributes.amount / 100.0}`
                    };
                  });
                } else {
                  option.amounts = [];
                }
                options.push(option);
              });
              callback(options);
            } else {
              callback(response.data.map(item => item.attributes));
            }
          })
          .catch(() => callback([]));
      } else {
        callback([]);
      }
    }, 300),
    []
  );

  return (
    <Field
      clearable
      searchable
      name={name}
      validate={validate}
      className="select-option"
      render={({ input, meta }) => (
        <AsyncSelectInput
          searchable
          meta={meta}
          input={input}
          placeholder={placeholder}
          loadOptions={handleInputChange}
          getOptionLabel={item => item.name}
          getOptionValue={item => item.item_id}
          onChange={option => handleOptionSelect(option, input.onChange)}
        />
      )}
    />
  );
};

ItemsSearch.defaultProps = {
  validate: () => undefined,
  withAmounts: false
};

ItemsSearch.propTypes = {
  validate: PropTypes.func,
  withAmounts: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  name: PropTypes.string.isRequired,
  getItems: PropTypes.func.isRequired,
  handleOptionSelect: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(
  null,
  { getItems }
)(ItemsSearch);
