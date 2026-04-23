import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";
import { Form, Field } from "react-final-form";
import { parseDomain, fromUrl } from "parse-domain";

import PeopleSearch from "../people/peopleSearch";
import { parse422Errors } from "../../lib/object";
import createDnc from "../../actions/dncs/createDnc";
import { FORM_SUBSCRIPTION } from "../../config/form";
import TextInput from "../../components/inputs/textInput";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const AddModal = ({ auth, online, dncType, createDnc, openToastr, onCloseModal, updateOrganizationStat }) => {
  const [error, setError] = useState();

  const blockableToUrl = useCallback(
    (blockable) => (blockable.includes("@") ? blockable.split("@")[1] : blockable),
    []
  );

  const getParsedDomain = useCallback(
    (domain) => parseDomain(fromUrl(blockableToUrl(domain.trim()))),
    [blockableToUrl]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      let blockables;
      if (dncType.type !== "for_domain") {
        blockables = values.blockables.map((blockable) => blockable.value);
      } else {
        const { domain, topLevelDomains } = getParsedDomain(values.blockables);
        blockables = [`${domain}${topLevelDomains.length ? `.${topLevelDomains.join(".")}` : ""}`];
      }

      return createDnc({ blockables, type: dncType.type })
        .then((response) => {
          updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
          openToastr(
            generalNotification({
              resource: "dnc",
              notificationText: "Contact successfully added to DNC"
            })
          );
          onCloseModal(response);
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [online, createDnc, openToastr, dncType.type, onCloseModal, getParsedDomain, updateOrganizationStat]
  );

  const parseResults = useCallback((response) => {
    const emails = [];
    const phoneNumbers = [];
    Object.values(response?.channel || {}).forEach(({ attributes: { channel, channel_type } }) => {
      if (channel_type === "phone_number") phoneNumbers.push({ value: channel, label: channel });
      if (channel_type === "email") emails.push({ value: channel, label: channel });
    });

    return [
      { label: "Emails", options: emails },
      { label: "Phone Numbers", options: phoneNumbers }
    ];
  }, []);

  const validate = useCallback(
    (value) => {
      const { domain } = getParsedDomain(value);
      return !!domain;
    },
    [getParsedDomain]
  );

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_SUBSCRIPTION}
      render={({ hasValidationErrors, submitting, handleSubmit }) => {
        return (
          <>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Add to {dncType.header}</div>
              <div className="close-button" onClick={onCloseModal} />
            </header>
            <div className="relay-modal-body form-body no-scroll">
              {error && <p className="error-toast">{error.detail}</p>}
              <div className="input-group">
                <label className="input-label" htmlFor="dnc-input">
                  <div className="label-text">Who would you like to add to {dncType.header}</div>
                </label>
                {dncType.type === "for_domain" ? (
                  <Field
                    type="text"
                    id="dnc-input"
                    name="blockables"
                    component={TextInput}
                    className="input-text"
                    placeholder="@example.com"
                    validate={(val) => {
                      if (val) return validate(val) ? undefined : "Pattern mismatch";

                      return "Required";
                    }}
                  />
                ) : (
                  <Field
                    multi
                    usePortal
                    searchable
                    auth={auth}
                    cacheOptions
                    id="dnc-input"
                    online={online}
                    name="blockables"
                    component={PeopleSearch}
                    className="select-option"
                    parseResults={parseResults}
                    params={PEOPLE_SEARCH_PARAMS}
                    placeholder="Search by name, email or phone Number"
                    validate={(vals) => {
                      return (vals || []).length ? undefined : "Required";
                    }}
                  />
                )}
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                className="button is-dark"
                disabled={!online || submitting || hasValidationErrors}
              >
                Add to {dncType.header}
              </button>
            </footer>
          </>
        );
      }}
    />
  );
};

AddModal.propTypes = {
  online: PropTypes.bool.isRequired,
  createDnc: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dncType: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired
};

export default connect(null, { createDnc, updateOrganizationStat, openToastr })(AddModal);
