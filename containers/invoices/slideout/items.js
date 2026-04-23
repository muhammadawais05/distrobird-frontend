import PropTypes from "prop-types";
import { FormSpy } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import Item from "./item";
import SuspenseComponent from "../../../components/suspense";
import ItemSkeleton from "../../../components/skeletons/billings/invoice/items";

const Items = ({ auth, form, online, organizationStat }) => {
  const renderItems = () => {
    return (
      <FieldArray name="items">
        {({ fields }) => {
          return (
            <div className="input-sub-group">
              {fields.map((field, idx) => {
                const item = fields.value[idx];
                return (
                  <Item
                    idx={idx}
                    key={field}
                    auth={auth}
                    item={item}
                    field={field}
                    online={online}
                    fields={fields}
                    change={form.change}
                    organizationStat={organizationStat}
                  />
                );
              })}
            </div>
          );
        }}
      </FieldArray>
    );
  };

  return (
    <FormSpy subscription={{ values: true }}>
      {({ values: { items } }) => (
        <div className="input-group item-input">
          <label className="input-label">
            <div className="label-text">Items</div>
          </label>
          <SuspenseComponent
            hasData
            auth={auth}
            component={renderItems}
            data={items ? { items } : undefined}
            skeleton={() => <ItemSkeleton />}
          />
        </div>
      )}
    </FormSpy>
  );
};

Items.propTypes = {
  online: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Items;
