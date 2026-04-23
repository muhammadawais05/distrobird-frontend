import PropTypes from "prop-types";
import { FormSpy } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import ItemCard from "../../../items/itemCard";
import ItemsSearch from "../../../items/search";
import FormLabel from "../../../../components/formLabel";

const PaymentFormItems = ({ auth, online }) => {
  return (
    <FormSpy subscription={{ values: true }}>
      {({ values: { items } }) => {
        const handleOptionsSelect = (option, onChange) => {
          if (!items.find(item => item.id === option.id)) {
            onChange([...items, option]);
          }
        };
        return (
          <>
            <div className="input-group">
              <FormLabel label="Add Item" />
              {items ? (
                <ItemsSearch
                  auth={auth}
                  name="items"
                  online={online}
                  handleOptionSelect={handleOptionsSelect}
                  validate={(_, allValues) =>
                    allValues.items.length ? undefined : "Required"
                  }
                />
              ) : (
                <></>
              )}
            </div>
            {items ? (
              <FieldArray
                name="items"
                render={({ fields }) => (
                  <>
                    {fields.map((_, index) => {
                      const item = fields.value[index];
                      return (
                        <div className="payment-form-item" key={item.id}>
                          <ItemCard
                            item={item}
                            remove={() => fields.remove(index)}
                            classes={{
                              desc: "payment-form-item-info",
                              icon: "payment-form-item-icon",
                              name: "payment-form-item-title",
                              details: "payment-form-item-details"
                            }}
                          />
                        </div>
                      );
                    })}
                  </>
                )}
              />
            ) : (
              <></>
            )}
          </>
        );
      }}
    </FormSpy>
  );
};

PaymentFormItems.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.objectOf(PropTypes.any).isRequired
};

export default PaymentFormItems;
