import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Form, Field } from "react-final-form";
import { useCallback, useState, useEffect } from "react";

import { FORM_SUBSCRIPTION } from "../../../config/form";
import TagInput from "../../../components/inputs/tagInput";
import searchNumbers from "../../../actions/numbers/searchNumbers";
import { dispatchOtherReplay, doNothing } from "../../../lib/object";
import { NUMBER_FEATURES, NUMBER_TYPES } from "../../../constants/numbers";
import getGooglePlacePredictions from "../../../actions/utilities/getGooglePlacePredictions";

const PLACEHOLDER = "Ex. New York";

const QuickSearch = ({
  auth,
  free,
  online,
  onResponse,
  setSearching,
  searchNumbers,
  resetCheckboxes,
  orderSubmitting,
  resetNumberPayload,
  getGooglePlacePredictions
}) => {
  const [places, setPlaces] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [inputAttributes, setInputAttributes] = useState({});
  const [placeholder, setPlaceholder] = useState(PLACEHOLDER); // TODO fix the UI issue with placeholder. it's a width issue

  const onHandleDelete = useCallback(() => {
    setPlaces([]);
    setInputAttributes({});
    setPlaceholder(PLACEHOLDER);
  }, []);

  const onHandleAddition = useCallback(
    (prediction) => {
      if (!online || !auth.organization?.id) return;

      setPlaceholder("");
      setSearching(true);
      resetNumberPayload();
      setPlaces([prediction]);
      setInputAttributes({ disabled: "disabled" });
      dispatchOtherReplay(onHandleAddition, prediction);

      const params = { place_id: prediction.id };

      if (free) {
        params.number_type = NUMBER_TYPES[0].value;
        params.features = NUMBER_FEATURES.map((feature) => feature.value);
      }

      searchNumbers(params)
        .then((response) => {
          resetCheckboxes();
          onResponse(response);
        })
        .finally(() => {
          setSearching(false);
        });
    },
    [free, online, onResponse, setSearching, searchNumbers, resetCheckboxes, resetNumberPayload, auth.organization?.id]
  );

  const getPlaceSuggestions = useCallback(
    (query) => {
      if (!online || !auth.organization?.id || !query.trim().length) return;

      getGooglePlacePredictions(query, free ? ["US", "CA"] : undefined).then((res) => {
        setSuggestions(res?.predictions ? res.predictions : []);
      });
    },
    [online, auth.organization?.id, getGooglePlacePredictions, free]
  );

  const debounceHandlePlaceSearch = useCallback(debounce(getPlaceSuggestions, 300), [getPlaceSuggestions]);

  useEffect(() => {
    setInputAttributes(orderSubmitting ? { disabled: "disabled" } : {});
  }, [orderSubmitting]);

  return (
    <Form
      onSubmit={doNothing}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <div className="buy-numbers-field-group basic is-opened">
            <div className="input-group">
              <label className="input-label" htmlFor="bnm-country">
                <div className="label-text">Search</div>
              </label>

              <Field
                allowNew
                name="name"
                tags={places}
                component={TagInput}
                suggestions={suggestions}
                placeholder={placeholder}
                handleDelete={onHandleDelete}
                handleAddition={onHandleAddition}
                inputAttributes={inputAttributes}
                getSuggestions={debounceHandlePlaceSearch}
              />
            </div>
          </div>
        </form>
      )}
    />
  );
};

QuickSearch.propTypes = {
  free: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  onResponse: PropTypes.func.isRequired,
  setSearching: PropTypes.func.isRequired,
  searchNumbers: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  orderSubmitting: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resetNumberPayload: PropTypes.func.isRequired,
  getGooglePlacePredictions: PropTypes.func.isRequired
};

export default connect(null, { searchNumbers, getGooglePlacePredictions })(QuickSearch);
