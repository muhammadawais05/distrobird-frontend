import PropTypes from "prop-types";
import { FormSpy } from "react-final-form";

import { themeColors } from "../../../../config/theme";
import FormLabel from "../../../../components/formLabel";
import SelectField from "../../../../components/fields/selectField";
import { themeOptions } from "../../../../lib/resourceUtil/products";
import ColorThemePicker from "../../../../components/fields/colorThemePicker";

const PaymentFormTheme = ({ form }) => (
  <>
    <div className="input-group">
      <FormLabel label="Theme Color" showTooltip />
      <SelectField name="theme" options={themeOptions} />
      <FormSpy subscription={{ values: true }}>
        {({ values }) => {
          return (
            <>
              {values.theme.value === "custom_theme" ? (
                <div className="input-sub-group">
                  <ColorThemePicker
                    form={form}
                    itemName="theme_color"
                    label="Set a custom theme color"
                    colorValue={values.theme_color || themeColors[0]}
                  />
                </div>
              ) : (
                ""
              )}
            </>
          );
        }}
      </FormSpy>
    </div>
  </>
);

PaymentFormTheme.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired
};

export default PaymentFormTheme;
