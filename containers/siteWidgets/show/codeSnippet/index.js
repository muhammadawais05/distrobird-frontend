import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { useState, useCallback, useEffect, useMemo } from "react";

import getPath from "../../../../config/url";
import CREDS from "../../../../config/creds";
import Portal from "../../../../components/portal";
import DistroModal from "../../../../components/modal";
import { FORM_WITH_DIRT } from "../../../../config/form";
import SendCodeToTeammateModal from "./sendCodeToTeammateModal";
import TextInput from "../../../../components/inputs/textInput";
import generalNotification from "../../../../lib/notifications/general";
import asyncValidate from "../../../../actions/utilities/asyncValidate";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import updateSiteWidget from "../../../../actions/siteWidgets/updateSiteWidget";
import AsyncValidateTextInput from "../../../../components/fields/asyncTextInput";
import { nakedUrl, clickableUrl, urlValidator, parse422Errors, dispatchOtherReplay } from "../../../../lib/object";

const CodeSnippet = ({
  auth,
  online,
  mutate,
  canEdit,
  siteWidget,
  openToastr,
  siteWidgetId,
  actionsNodeId,
  asyncValidate,
  updateSiteWidget
}) => {
  const [codeString, setCodeString] = useState("");

  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const openSendToTeammateModal = useCallback(() => setOpenModal(true), []);
  const closeSendToTeammateModal = useCallback(() => setOpenModal(false), []);

  const { website_url = "" } = siteWidget.attributes || {};

  const setupGuidePath = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("setupGuidePath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  useEffect(() => {
    if (siteWidget.attributes?.uid) {
      setCodeString(
        `<script async type="text/javascript" src="${CREDS.aws_assets_url}/analytics/distrobird_widget.js" data-widget-uid="${siteWidget.attributes.uid}" data-host="${nakedUrl}" id="distrobird-script"></script>`
      );
    }
  }, [siteWidget.attributes?.uid]);

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.name) errors.name = "Enter a name for the widget";
    if (!values.website_url || !urlValidator(values.website_url)) {
      errors.website_url = "Enter a valid URL";
    }
    return errors;
  }, []);

  const saveChanges = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(saveChanges, values);

      return updateSiteWidget({ ...values, id: siteWidget.id })
        .then((response) => {
          mutate(response);
          openToastr(
            generalNotification({
              resource: "site-widgets",
              notificationText: "Changes have been saved!"
            })
          );
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [mutate, online, openToastr, siteWidget.id, updateSiteWidget]
  );

  const toggleIsAsyncValidatingName = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const validateSiteWidgetName = useCallback(
    (event, onAsyncValidation) => {
      const name = event.target.value.trim();

      if (name) {
        if (name.toLowerCase() === siteWidget.attributes.name.toLowerCase()) {
          onAsyncValidation({ asyncValidating: false, asyncErrorMessage: "" });
          return;
        }

        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { name, id: siteWidget.id };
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
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [online, siteWidget.id, asyncValidate, auth.organization?.id, siteWidget?.attributes?.name]
  );

  const renderSendCodeToTeammateModal = useCallback(() => {
    return (
      <DistroModal open={openModal} closeModal={closeSendToTeammateModal}>
        <SendCodeToTeammateModal
          online={online}
          codeString={codeString}
          siteWidgetId={siteWidgetId}
          closeModal={closeSendToTeammateModal}
        />
      </DistroModal>
    );
  }, [closeSendToTeammateModal, codeString, online, openModal, siteWidgetId]);

  return (
    <>
      {renderSendCodeToTeammateModal()}
      <Form
        validate={validate}
        onSubmit={saveChanges}
        subscription={FORM_WITH_DIRT}
        initialValues={{
          name: siteWidget?.attributes?.name,
          website_url: siteWidget?.attributes?.website_url
        }}
        render={({ dirty, submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
          <div className="team-settings-wrapper">
            <div className="settings-tab-container">
              <div className="settings-tab-inner">
                <div className="settings-tab-inner-flex">
                  <div className="settings-tab-wrapper">
                    <section className="table-options-wrapper">
                      <div className="table-options-group level has-text">
                        <div className="level-left filters-section has-text">
                          <div className="level-item">
                            <p className="filter-text">
                              You're required to first embed the code below on your website before you'd be able to
                              configure this widget.
                            </p>
                          </div>
                        </div>
                      </div>
                    </section>

                    <div className="settings-input-container retract">
                      <div className="input-group">
                        <label htmlFor="widget-website-url" className="input-label single-line">
                          <div className="label-text">Widget name</div>
                        </label>

                        <AsyncValidateTextInput
                          name="name"
                          id="widget-name"
                          disabled={!canEdit}
                          className="input-text"
                          placeholder="Widget Name"
                          onBlur={validateSiteWidgetName}
                          onChange={(e) => {
                            if (canEdit) change("name", e.target.value);
                          }}
                          setAsyncValidatingState={toggleIsAsyncValidatingName}
                        />
                      </div>

                      <div className="input-group">
                        <label htmlFor="widget-website-url" className="input-label single-line">
                          <div className="label-text">Website URL</div>
                          <a
                            target="_blank"
                            rel="noreferrer noopener"
                            className="form-link addition"
                            href={clickableUrl(website_url)}
                          >
                            Test installation
                          </a>
                        </label>
                        <Field
                          type="text"
                          name="website_url"
                          disabled={!canEdit}
                          component={TextInput}
                          className="input-text"
                          id="widget-website-url"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <figure className="embed-code-wrapper">
              <pre>
                <div className="snippet-header">
                  <b>Code snippet</b>
                </div>

                <code>{codeString}</code>
              </pre>

              <div className="embed-code-footer">
                <div className="buttons-group">
                  <button type="button" onClick={openSendToTeammateModal} className="button is-outlined is-rounded">
                    Send to teammate
                  </button>
                  {/* //todo: LINK TO HELP GUIDE */}
                  <a className="setup-link" href={setupGuidePath}>
                    Setup guide
                  </a>
                </div>
                <div className="buttons-group">
                  <div className="copy-code-confirm">{codeCopied ? "Code copied!" : ""}</div>

                  <CopyToClipboard text={codeString} onCopy={() => setCodeCopied(true)}>
                    <button type="button" className="button is-link copy-code">
                      Copy code
                    </button>
                  </CopyToClipboard>
                </div>
              </div>
            </figure>
            <Portal childClass="level-item" id={actionsNodeId}>
              {canEdit && (
                <div className="level-item">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="button is-link"
                    disabled={!dirty || !online || submitting || hasValidationErrors}
                  >
                    Save changes
                  </button>
                </div>
              )}
            </Portal>
            {error && <p className="error-toast">{error.detail}</p>}
          </div>
        )}
      />
    </>
  );
};

CodeSnippet.defaultProps = {
  siteWidget: {},
  mutate: undefined,
  siteWidgetId: undefined
};

CodeSnippet.propTypes = {
  mutate: PropTypes.func,
  siteWidgetId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  siteWidget: PropTypes.instanceOf(Object),
  asyncValidate: PropTypes.func.isRequired,
  actionsNodeId: PropTypes.string.isRequired,
  updateSiteWidget: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  updateSiteWidget
})(CodeSnippet);
