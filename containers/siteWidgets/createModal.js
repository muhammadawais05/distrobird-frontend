import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useState, useCallback } from "react";

import getPath from "../../config/url";
import getModel from "../../config/modelMap";
import { FORM_SUBSCRIPTION } from "../../config/form";
import TextInput from "../../components/inputs/textInput";
import generalNotification from "../../lib/notifications/general";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import createSiteWidget from "../../actions/siteWidgets/createSiteWidget";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import { urlValidator, parse422Errors, dispatchOtherReplay } from "../../lib/object";

const CreateModal = ({
  auth,
  online,
  closeModal,
  openToastr,
  assignableId,
  asyncValidate,
  assignableType,
  createSiteWidget
}) => {
  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const validateSiteWidgetName = useCallback(
    (event, onAsyncValidation) => {
      const name = event.target.value.trim();
      if (name) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { name };
        const url = getPath("validateSiteWidgetName", {
          organization_id: auth.organization.id
        }).as;

        asyncValidate(url, params).then((response) => {
          if (response.valid) {
            onAsyncValidation({ asyncValidating: false });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Name has been taken"
            });
          }
        });
      } else {
        onAsyncValidation({
          asyncErrorMessage: "",
          asyncValidating: false
        });
      }
    },
    [asyncValidate, auth.organization.id, online]
  );

  const toggleIsAsyncValidatingName = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = { ...values };
      if (assignableId && assignableType) {
        data.assignable_id = assignableId;
        data.assignable_type = getModel(assignableType);
      }

      return new Promise((_resolve, reject) => {
        createSiteWidget(data)
          .then((response) => {
            const siteWidgetId = Object.values(response.site_widget)[0].id;
            const formPath = getPath("showSiteWidgetPath", {
              id: siteWidgetId,
              organization_id: auth.organization.attributes.slug
            }).as;
            openToastr(
              generalNotification({
                resource: "site-widgets",
                notificationText: "Widget added successfully"
              })
            );
            Router.push(formPath);
          })
          .catch((err) => {
            reject(err);
          });
      }).catch((err) => parse422Errors(err, setError));
    },
    [online, openToastr, assignableId, assignableType, createSiteWidget, auth.organization?.attributes?.slug]
  );

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.name) errors.name = "Enter a name for the widget";
    if (!values.website_url || !urlValidator(values.website_url)) {
      errors.website_url = "Enter a valid URL";
    }
    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ submitting, handleSubmit, form: { change }, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <div className="create-widget-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Create new widget</div>
                <div className="close-button" onClick={closeModal}></div>
              </header>

              <div className="relay-modal-body form-body">
                {error && <p className="error-toast">{error.detail}</p>}

                <div className="input-group">
                  <label className="input-label" htmlFor="widget-name">
                    <div className="label-text">Widget Name</div>
                  </label>

                  <AsyncValidateTextInput
                    name="name"
                    id="widget-name"
                    className="input-text"
                    placeholder="Widget Name"
                    onBlur={validateSiteWidgetName}
                    onChange={(e) => change("name", e.target.value)}
                    setAsyncValidatingState={toggleIsAsyncValidatingName}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="widget-website-url">
                    <div className="label-text">Website URL</div>
                  </label>

                  <div className="input-sub-group">
                    <Field
                      type="text"
                      name="website_url"
                      component={TextInput}
                      className="input-text"
                      id="widget-website-url"
                      placeholder="https://example.com"
                    />
                  </div>
                </div>
              </div>

              <footer className="relay-modal-footer">
                <button type="button" onClick={closeModal} className="button is-outlined">
                  Cancel
                </button>

                <button
                  type="submit"
                  className="button is-link"
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                >
                  Create Widget
                </button>
              </footer>
            </div>
          </form>
        );
      }}
    />
  );
};

CreateModal.defaultProps = {
  assignableId: undefined,
  assignableType: undefined
};

CreateModal.propTypes = {
  assignableId: PropTypes.string,
  assignableType: PropTypes.string,
  online: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  createSiteWidget: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createSiteWidget, asyncValidate, openToastr })(CreateModal);
