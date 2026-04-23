import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field, FormSpy } from "react-final-form";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Image from "../image";
import getPath from "../../config/url";
import Checkbox from "../inputs/checkbox";
import { useWithSWR } from "../swr/withSWR";
import { doNothing } from "../../lib/object";
import useOrgBalance from "../hooks/useOrgBalance";
import OnFormFieldChange from "../onFormFieldChange";
import CheckboxSlider from "../inputs/checkboxSlider";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import showOrganization from "../../actions/organizations/showOrganization";
import { FORM_WITH_VALUES, PHONE_ENRICHMENT_OPTIONS, EMAIL_ENRICHMENT_OPTIONS } from "../../config/form";

const phoneEnrichmentOptionsNames = PHONE_ENRICHMENT_OPTIONS.map((item) => item.name);

const EnrichmentForm = ({ auth, callback, showOrganization }) => {
  const [fetched, setFetched] = useState(false);
  const [enrichAll, setEnrichAll] = useState(false);

  const { hasCredit, toggleAddCredit } = useOrgBalance();

  const finalForm = useRef();
  const orgDataParams = useRef({
    type: "for_data_validation"
  });

  const orgId = auth.organization?.id;

  const baseUrl = useMemo(() => {
    if (orgId) {
      return getPath("showOrganizationPath", {
        organization_id: orgId
      }).route;
    }
    return "";
  });

  const fetchOn = () => true;

  const { data } = useWithSWR({
    auth,
    fetchOn,
    baseUrl,
    fetcher: showOrganization,
    params: orgDataParams.current
  });

  useEffect(() => {
    if (fetched || !data) return;

    setFetched(true);

    finalForm.current.change("validate_email", !!data.organization[orgId].attributes.data_validation.validate_email);
  }, [fetched, data, orgId]);

  const onFormChange = useCallback(
    (data) => {
      const enrichment_info = {
        enrich_email: data.values.enrich_email || false,
        enrich_number: phoneEnrichmentOptionsNames.reduce((ary, name) => {
          if (data.values[name]) ary.push(name);
          return ary;
        }, [])
      };
      callback({ validate_email: data.values.validate_email, enrichment_info });
    },
    [callback]
  );

  const phoneOptionsChange = useCallback(
    (value, values) => {
      if (!value && enrichAll) {
        setEnrichAll(false);
      } else if (value) {
        let allChecked = false;
        phoneEnrichmentOptionsNames.some((item) => {
          allChecked = !!values[item];
          return !allChecked;
        });
        setEnrichAll(allChecked);
      }
    },
    [enrichAll]
  );

  const handleSelectAll = useCallback(
    (change, values) => {
      if (values.enrich_number) change("enrich_number", false);
      else change("enrich_number", true);

      if (!enrichAll) toggleAddCredit();

      if (enrichAll || hasCredit) {
        setEnrichAll((state) => !state);
        PHONE_ENRICHMENT_OPTIONS.map((item) => change(item.name, !enrichAll));
      }
    },
    [hasCredit, enrichAll, toggleAddCredit]
  );

  return (
    <Form
      onSubmit={doNothing}
      subscription={FORM_WITH_VALUES}
      render={({ handleSubmit, values, form }) => {
        finalForm.current = form;
        return (
          <form noValidate="" onSubmit={handleSubmit}>
            <div className="unlink-template-notification">
              <div className="unlink-msg-wrapper">
                <p>
                  Look up a contact's social and professional information by their email and, or phone number. You only
                  pay for data points we find. Data is sourced from publicly available information, hence be prepared
                  for some inherent inaccuracy in the results.
                </p>
              </div>
            </div>
            <div className="relay-modal-body form-body">
              <div className="list-section-main-wrapper">
                <div className="level">
                  <div className="level-left">
                    <div className="level-item">
                      <div className="list-checkbox-title">
                        <div className="toggle-block">
                          <Field
                            className="check"
                            component={CheckboxSlider}
                            labelClassName="toggle-text"
                            name="enrich_email"
                            label="Enrich email addresses"
                            onChange={() => {
                              if (values.enrich_email) {
                                form.change("enrich_email", false);
                              } else {
                                toggleAddCredit();
                                if (hasCredit) form.change("enrich_email", true);
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="level-right">
                    <div className="level-item">
                      <b>$0.045</b>
                    </div>
                  </div>
                </div>
                <div className="list-section-container">
                  {EMAIL_ENRICHMENT_OPTIONS.map((item) => (
                    <div key={item} className="list-section-item">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <br />
              <div className="list-section-main-wrapper is-fullwidth">
                <div className="level">
                  <div className="level-left">
                    <div className="level-item">
                      <div className="list-checkbox-title">
                        <div className="toggle-block">
                          <Field disabled={!data} className="check" name="validate_email" component={CheckboxSlider} />
                        </div>
                        <label htmlFor="validate-email">
                          <span className="list-item-key">
                            Validate email &nbsp;
                            <span className="tooltip-group">
                              <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
                              <span className="tooltip-content">
                                Manage who sees the contacts you've just uploaded. If no team or member selection is
                                made in the dropdown below, the uploaded contacts will automatically be assigned to you.
                                <span className="tooltip-content-ext" />
                              </span>
                            </span>
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="level-right">
                    <div className="level-item">
                      <b>$0.045 each</b>
                    </div>
                  </div>
                </div>
              </div>

              <div className="list-section-main-wrapper">
                <div className="level">
                  <div className="level-left">
                    <div className="level-item">
                      <div className="list-checkbox-title">
                        <div className="toggle-block">
                          <Field
                            className="check"
                            name="enrich_number"
                            component={CheckboxSlider}
                            labelClassName="toggle-text"
                            label="Enrich phone numbers"
                            onChange={() => handleSelectAll(form.change, values)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="level-right">
                    <div className="level-item">
                      <b>$0.030 each</b>
                    </div>
                  </div>
                </div>
                <div className="list-section-container">
                  {PHONE_ENRICHMENT_OPTIONS.map((item) => (
                    <div key={item.name} className="list-section-item no-check">
                      <Field
                        type="checkbox"
                        name={item.name}
                        label={item.label}
                        className="checkbox"
                        component={Checkbox}
                        labelclassname="checkbox-label"
                        onChange={() => {
                          if (values[item.name]) {
                            form.change(item.name, false);
                          } else {
                            toggleAddCredit();
                            if (hasCredit) form.change(item.name, true);
                          }
                        }}
                      />
                      <OnFormFieldChange field={item.name} onChange={(value) => phoneOptionsChange(value, values)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />
          </form>
        );
      }}
    />
  );
};

EnrichmentForm.propTypes = {
  callback: PropTypes.func.isRequired,
  showOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showOrganization })(EnrichmentForm);
