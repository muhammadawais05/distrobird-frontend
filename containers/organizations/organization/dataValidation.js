import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import Image from "../../../components/image";
import { dispatchOtherReplay } from "../../../lib/object";
import SuspenseComponent from "../../../components/suspense";
import generalNotification from "../../../lib/notifications/general";
import CheckboxSlider from "../../../components/inputs/checkboxSlider";
import dotsLoadingsImage from "../../../public/images/dots-loadings.gif";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import updateOrganization from "../../../actions/organizations/updateOrganization";
import DataValidationSkeleton from "../../../components/skeletons/organization/dataValidation";

const DataValidation = ({ auth, online, mutate, openToastr, organizationData, updateOrganization }) => {
  const [enrichEmailBusy, setEnrichEmailBusy] = useState(false);
  const [validateEmailBusy, setValidateEmailBusy] = useState(false);
  const [enrichPhoneNumberBusy, setEnrichPhoneNumberBusy] = useState(false);
  const [validatePhoneNumberBusy, setValidatePhoneNumberBusy] = useState(false);

  const afterToggleValidation = useCallback(
    (res) => {
      mutate(res);
      openToastr(
        generalNotification({
          resource: "organizations",
          notificationText: "Your validation settings was updated successfully"
        })
      );
    },
    [mutate, openToastr]
  );

  const afterToggleEnrichment = useCallback(
    (res) => {
      mutate(res);
      openToastr(
        generalNotification({
          resource: "organizations",
          notificationText: "Your enrichment settings was updated successfully"
        })
      );
    },
    [mutate, openToastr]
  );

  const toggleValidateEmail = useCallback(() => {
    if (!online || validateEmailBusy) return;

    setValidateEmailBusy(true);
    dispatchOtherReplay(toggleValidateEmail);

    const organization = organizationData.organization[auth.organization.id];

    updateOrganization({
      data: {
        data_validation: {
          validate_email: !organization.attributes.data_validation.validate_email
        }
      }
    })
      .then(afterToggleValidation)
      .catch()
      .finally(() => setValidateEmailBusy(false));
  }, [
    online,
    validateEmailBusy,
    updateOrganization,
    afterToggleValidation,
    auth.organization?.id,
    organizationData?.organization
  ]);

  const toggleValidatePhoneNumber = useCallback(() => {
    if (!online || validatePhoneNumberBusy) return;

    setValidatePhoneNumberBusy(true);
    dispatchOtherReplay(toggleValidatePhoneNumber);

    const organization = organizationData.organization[auth.organization.id];

    updateOrganization({
      data: {
        data_validation: {
          validate_phone_number: !organization.attributes.data_validation.validate_phone_number
        }
      }
    })
      .then(afterToggleValidation)
      .catch()
      .finally(() => setValidatePhoneNumberBusy(false));
  }, [
    online,
    updateOrganization,
    auth.organization?.id,
    afterToggleValidation,
    validatePhoneNumberBusy,
    organizationData?.organization
  ]);

  const toggleEnrichEmail = useCallback(() => {
    if (!online || enrichEmailBusy) return;

    setEnrichEmailBusy(true);
    dispatchOtherReplay(toggleEnrichEmail);

    const organization = organizationData.organization[auth.organization.id];

    updateOrganization({
      data: {
        contact_enrichment: {
          auto_enrich_email: !organization.attributes.contact_enrichment.auto_enrich_email
        }
      }
    })
      .then(afterToggleEnrichment)
      .catch()
      .finally(() => setEnrichEmailBusy(false));
  }, [
    online,
    enrichEmailBusy,
    updateOrganization,
    afterToggleEnrichment,
    auth.organization?.id,
    organizationData?.organization
  ]);

  const toggleEnrichPhoneNumber = useCallback(() => {
    if (!online || enrichPhoneNumberBusy) return;

    setEnrichPhoneNumberBusy(true);
    dispatchOtherReplay(toggleEnrichPhoneNumber);

    const organization = organizationData.organization[auth.organization.id];

    updateOrganization({
      data: {
        contact_enrichment: {
          auto_enrich_phone_number: !organization.attributes.contact_enrichment.auto_enrich_phone_number
        }
      }
    })
      .then(afterToggleEnrichment)
      .catch()
      .finally(() => setEnrichPhoneNumberBusy(false));
  }, [
    online,
    updateOrganization,
    afterToggleEnrichment,
    auth.organization?.id,
    enrichPhoneNumberBusy,
    organizationData?.organization
  ]);

  const renderValidation = useCallback(() => {
    const {
      attributes: {
        data_validation: { validate_email: validateEmail, validate_phone_number: validatePhoneNumber },
        contact_enrichment: { auto_enrich_email: autoEnrichEmail, auto_enrich_phone_number: autoEnrichPhoneNumber }
      }
    } = organizationData.organization[auth.organization.id];

    return (
      <div className="settings-misc-content-container">
        <div className="settings-misc-toggle-container">
          <div className="settings-misc-toggle-left-content adjusted">
            <div className="settings-rand-toggle-wrapper">
              <CheckboxSlider
                className="check"
                checked={validateEmail}
                onChange={toggleValidateEmail}
                disabled={!online || validateEmailBusy}
              />
            </div>
            <label>Validate email address</label>
            {validateEmailBusy && (
              <>
                &nbsp;&nbsp;
                <Image src={dotsLoadingsImage} alt="" />
              </>
            )}
          </div>
          <div className="settings-misc-toggle-right-content adjusted">$0.045 each</div>
        </div>
        <div className="settings-misc-toggle-container">
          <div className="settings-misc-toggle-left-content adjusted">
            <div className="settings-rand-toggle-wrapper">
              <CheckboxSlider
                className="check"
                checked={validatePhoneNumber}
                onChange={toggleValidatePhoneNumber}
                disabled={!online || validatePhoneNumberBusy}
              />
            </div>
            <label>Validate phone number</label>
            {validatePhoneNumberBusy && (
              <>
                &nbsp;&nbsp;
                <Image src={dotsLoadingsImage} alt="" />
              </>
            )}
          </div>
          <div className="settings-misc-toggle-right-content adjusted">$0.045 each</div>
        </div>
        <hr className="settings-divider" />
        <div>
          <h3 className="settings-form-title">Data enrichment</h3>
        </div>
        <div className="settings-misc-toggle-container">
          <div className="settings-misc-toggle-left-content adjusted">
            <div className="settings-rand-toggle-wrapper">
              <CheckboxSlider
                className="check"
                checked={autoEnrichEmail}
                onChange={toggleEnrichEmail}
                disabled={!online || enrichEmailBusy}
              />
            </div>
            <label>Enrich email address</label>
            {enrichEmailBusy && (
              <>
                &nbsp;&nbsp;
                <Image src={dotsLoadingsImage} alt="" />
              </>
            )}
          </div>
          <div className="settings-misc-toggle-right-content adjusted">$0.045 each</div>
        </div>
        <div className="settings-misc-toggle-container">
          <div className="settings-misc-toggle-left-content adjusted">
            <div className="settings-rand-toggle-wrapper">
              <CheckboxSlider
                className="check"
                checked={autoEnrichPhoneNumber}
                onChange={toggleEnrichPhoneNumber}
                disabled={!online || enrichPhoneNumberBusy}
              />
            </div>
            <label>Enrich phone number</label>
            {enrichPhoneNumberBusy && (
              <>
                &nbsp;&nbsp;
                <Image src={dotsLoadingsImage} alt="" />
              </>
            )}
          </div>
          <div className="settings-misc-toggle-right-content adjusted">$0.045 each</div>
        </div>
      </div>
    );
  }, [
    online,
    enrichEmailBusy,
    toggleEnrichEmail,
    validateEmailBusy,
    toggleValidateEmail,
    auth.organization?.id,
    enrichPhoneNumberBusy,
    toggleEnrichPhoneNumber,
    validatePhoneNumberBusy,
    toggleValidatePhoneNumber,
    organizationData?.organization
  ]);

  return (
    <div className="profile-settings-wrapper">
      <div className="settings-form-container narrow">
        <div className="settings-form-inner">
          <div className="settings-title-container">
            <h3 className="settings-form-title">Data validation</h3>
            <p>
              <b>Warning:</b> Disabling data validation will likely result in failed emails, text messages and calls.
              Also note that we require phone numbers in E.164 format
            </p>
          </div>
          <SuspenseComponent
            hasData
            auth={auth}
            data={organizationData}
            component={renderValidation}
            skeleton={DataValidationSkeleton}
          />
        </div>
      </div>
    </div>
  );
};
DataValidation.defaultProps = {
  mutate: undefined,
  organizationData: undefined
};

DataValidation.propTypes = {
  mutate: PropTypes.func,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationData: PropTypes.instanceOf(Object)
};

export default connect(null, { openToastr, updateOrganization })(DataValidation);
