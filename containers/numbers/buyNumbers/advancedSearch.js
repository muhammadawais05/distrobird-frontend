import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";

import { FORM_WITH_VALUES } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import NumberInput from "../../../components/inputs/numberInput";
import searchNumbers from "../../../actions/numbers/searchNumbers";
import SelectInput from "../../../components/inputs/selectInput/selectInput";
import { freeNumberCountries, telnyxCallCountries } from "../../../config/countries";
import { NUMBER_TYPES, INITIAL_COUNTRY, NUMBER_FEATURES, NANPA_COUNTRIES } from "../../../constants/numbers";

const initialValues = {
  ...INITIAL_COUNTRY,
  features: NUMBER_FEATURES,
  number_type: NUMBER_TYPES[0]
};

const AdvancedSearch = ({
  free,
  auth,
  online,
  onResponse,
  setSearching,
  searchNumbers,
  resetCheckboxes,
  orderSubmitting,
  resetNumberPayload
}) => {
  const onSearchSubmit = (values) => {
    if (!online || !auth.organization?.id) return undefined;

    dispatchOtherReplay(onSearchSubmit, values);
    const data = {
      country_code: values.country_code.value
    };

    if (values.features) {
      const features = values.features.map((feature) => feature.value);
      if (features.length) data.features = features;
    }

    if (NANPA_COUNTRIES.includes(data.country_code)) {
      data.number_type = values.number_type.value;
      data.national_destination_code = values.national_destination_code;
    }
    setSearching(true);
    resetNumberPayload();

    return searchNumbers(data)
      .then((response) => {
        resetCheckboxes();
        onResponse(response);
      })
      .finally(() => {
        setSearching(false);
      });
  };

  return (
    <Form
      onSubmit={onSearchSubmit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ hasValidationErrors, submitting, handleSubmit, values }) => (
        <form onSubmit={handleSubmit}>
          <div className="buy-numbers-field-group advanced is-opened">
            <div className="input-group">
              <label className="input-label" htmlFor="bnm-features">
                <div className="label-text">Features</div>
              </label>
              <Field
                multi
                name="features"
                disabled={free}
                component={SelectInput}
                className="select-option"
                options={NUMBER_FEATURES}
                placeholder="Select feature(s)"
              />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="bnm-country">
                <div className="label-text">Country</div>
              </label>
              <Field
                searchable
                name="country_code"
                component={SelectInput}
                className="select-option"
                options={free ? freeNumberCountries : telnyxCallCountries}
              />
            </div>
            {NANPA_COUNTRIES.includes(values.country_code.value) && (
              <>
                <div className="input-group">
                  <label className="input-label">
                    <div className="label-text">Number type</div>
                  </label>
                  <Field
                    searchable
                    disabled={free}
                    name="number_type"
                    options={NUMBER_TYPES}
                    component={SelectInput}
                    className="select-option"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="bnm-search-pattern">
                    <div className="label-text">Area code</div>
                  </label>
                  <Field
                    isInteger
                    max={999}
                    placeholder="Ex. 415"
                    className="input-text"
                    component={NumberInput}
                    name="national_destination_code"
                  />
                </div>
              </>
            )}
            <div className="input-group for-search-numbers">
              <button
                type="submit"
                className="button search-numbers is-link"
                disabled={!online || submitting || orderSubmitting || hasValidationErrors}
              >
                {submitting ? "Searching" : "Search numbers"}
              </button>
            </div>
          </div>
        </form>
      )}
    />
  );
};

AdvancedSearch.propTypes = {
  free: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  onResponse: PropTypes.func.isRequired,
  setSearching: PropTypes.func.isRequired,
  searchNumbers: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  orderSubmitting: PropTypes.bool.isRequired,
  resetNumberPayload: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { searchNumbers })(AdvancedSearch);
