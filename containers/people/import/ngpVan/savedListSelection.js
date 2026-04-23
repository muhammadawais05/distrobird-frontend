import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useEffect, useCallback, useRef } from "react";

import { FORM_SUBSCRIPTION } from "../../../../config/form";
import SuspenseComponent from "../../../../components/suspense";
import RadioInput from "../../../../components/inputs/radioInput";
import getSavedLists from "../../../../actions/ngpVan/getSavedLists";
import ListSkeleton from "../../../../components/skeletons/modals/saveList";

const NgpSavedListSelection = ({
  auth,
  nextStep,
  dataToSubmit,
  onCloseModal,
  previousStep,
  getSavedLists
}) => {
  const [error, setError] = useState(false);
  const [savedLists, setSavedLists] = useState([]);
  const [hideSavedListBackButton, setHideSavedListBackButton] = useState(
    "disabled"
  );
  const [hideSavedListNextButton, setHideSavedListNextButton] = useState(null);

  const page = useRef(0);
  const savedListParams = useRef({});

  const updateState = (data) => {
    if (data.error) setError(data.error);
    if (data.savedLists) setSavedLists(data.savedLists);
    if (data.hideSavedListNextButton)
      setHideSavedListNextButton(data.hideSavedListNextButton);
    if (data.hideSavedListBackButton)
      setHideSavedListBackButton(data.hideSavedListBackButton);
  };

  const handleSavedListsRequest = useCallback(
    (data) => {
      updateState({
        savedLists: [],
        hideSavedListNextButton: "disabled",
        hideSavedListBackButton: "disabled"
      });
      /**
       * Data contains the following:
       * - Organization ID
       * NGP Van Type
       * Saved List Params - used for paginating saved lists using $top and $skip
       * New Page - used to determine the number for the next page the user is about to view
       */
      const { newPage, ...rest } = data;
      getSavedLists(rest)
        .then((response) => {
          const values = response.data;
          let hideSavedListNextButtonState = "disabled";
          if (values.items.length === 11) {
            hideSavedListNextButtonState = null;
            values.items.pop();
          }
          savedListParams.current = data.newSavedListParams;
          page.current = data.newPage;
          if (page.current >= 2) {
            updateState({
              savedLists: values.items,
              hideSavedListBackButton: null,
              hideSavedListNextButton: hideSavedListNextButtonState
            });
          } else {
            updateState({
              savedLists: values.items,
              hideSavedListNextButton: null,
              hideSavedListBackButton: "disabled"
            });
          }
        })
        .catch((err) => {
          updateState({ error: true });
          return err;
        });
    },
    [getSavedLists]
  );

  useEffect(() => {
    const newPage = page.current + 1; // Needed in calculating the page user wants to view
    // saved_list_params contains pagination data for fetching saved lists
    const newSavedListParams = {
      $top: 10 * newPage + 1,
      $skip: page.current
    };
    const data = {
      newPage,
      newSavedListParams,
      ngp_van_type: dataToSubmit.data.van_type
    };
    handleSavedListsRequest(data);
  }, [dataToSubmit.data.van_type, handleSavedListsRequest]);

  const handlePagination = (action) => {
    let newPage; // Needed in calculating the page user wants to view
    let newSavedListParams = {};
    if (action === "next") {
      newPage = page.current + 1;
      newSavedListParams = {
        $top: 10 * newPage + 1,
        $skip: 10 * page.current
      };
    } else {
      newPage = page.current - 1;
      newSavedListParams = {
        $top: savedListParams.current.$top - 10,
        $skip: savedListParams.current.$skip - 10
      };
    }
    const data = {
      newPage,
      newSavedListParams,
      ngp_van_type: dataToSubmit.data.van_type
    };
    handleSavedListsRequest(data);
  };

  const onSubmit = (values) => {
    dataToSubmit.data.saved_list_id = values.saved_list;
    nextStep();
  };

  const validate = (values) => {
    const errors = {};
    if (!values.saved_list) {
      errors.saved_list = "Saved list is required!";
    }
    return errors;
  };

  const renderList = () => {
    return (
      <>
        {error ? (
          <p className="error-toast">
            We're sorry, there was an error fetching your saved lists.
          </p>
        ) : (
          <>
            <div className="relay-modal-info progress-wrapper">
              <progress className="progress" value="87" max="100" />
            </div>
            <div className="relay-modal-table">
              <div className="relay-modal-table-row">
                <div className="relay-modal-table-column head">Action</div>
                <div className="relay-modal-table-column head">Name</div>
                <div className="relay-modal-table-column head">List Count</div>
              </div>
              <>
                {savedLists.map((item) => {
                  return (
                    <div
                      key={item.savedListId}
                      className="relay-modal-table-row"
                    >
                      <div className="relay-modal-table-column">
                        <div className="radio-button-wrapper">
                          <Field
                            type="radio"
                            name="saved_list"
                            component={RadioInput}
                            className="radio-button"
                            value={item.savedListId.toString()}
                          />
                        </div>
                      </div>
                      <div className="relay-modal-table-column">
                        {item.name}
                      </div>
                      <div className="relay-modal-table-column">
                        {item.listCount}
                      </div>
                    </div>
                  );
                })}
                <div className="table-dir-wrapper">
                  <div
                    onClick={() => handlePagination("back")}
                    className={`table-dir-button ${hideSavedListBackButton}`}
                  >
                    <div className="table-dir-icon">
                      <i className="fas fa-chevron-left" />
                    </div>
                    <p className="table-dir-text">Back</p>
                  </div>
                  <div
                    onClick={() => handlePagination("next")}
                    className={`table-dir-button ${hideSavedListNextButton}`}
                  >
                    <p className="table-dir-text">Next</p>
                    <div className="table-dir-icon">
                      <i className="fas fa-chevron-right" />
                    </div>
                  </div>
                </div>
              </>
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, hasValidationErrors, submitting }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Import NGP List</div>
            <div className="close-button" onClick={onCloseModal} />
          </header>
          <div className="progress-nav-wrapper">
            <div className="progress-nav done">
              <div className="progress-nav-status">
                <i className="fas fa-sm fa-check" />
              </div>
              <div className="progress-nav-name">Select Category</div>
            </div>
            <div className="progress-nav done">
              <div className="progress-nav-status">
                <i className="fas fa-sm fa-check" />
              </div>
              <div className="progress-nav-name">Map Attributes</div>
            </div>
            <div className="progress-nav current">
              <div className="progress-nav-status">3</div>
              <div className="progress-nav-name">Import List</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">4</div>
              <div className="progress-nav-name">Enrich data</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">5</div>
              <div className="progress-nav-name">Validate & import</div>
            </div>
          </div>
          <div className="relay-modal-body form-body">
            <h6 className="relay-modal-head">Importing list</h6>
            <SuspenseComponent
              hasData
              auth={auth}
              component={renderList}
              skeleton={() => <ListSkeleton />}
              data={savedLists.length ? { data: savedLists } : undefined}
            />
          </div>
          <footer className="relay-modal-footer">
            <button
              type="button"
              onClick={onCloseModal}
              className="button left is-outlined"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={previousStep}
              className="button is-outlined"
            >
              Previous Step
            </button>
            <button
              type="submit"
              className="button is-link"
              disabled={hasValidationErrors || submitting}
            >
              {" "}
              Continue
            </button>
          </footer>
        </form>
      )}
    />
  );
};

NgpSavedListSelection.propTypes = {
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  previousStep: PropTypes.func.isRequired,
  getSavedLists: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSavedLists })(NgpSavedListSelection);
