import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";

import MembersSearch from "../../../members/membersSearch";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import { dispatchOtherReplay } from "../../../../lib/object";
import assignLicenses from "../../../../actions/licenses/assignLicenses";

const memberSearchParams = { type: "for_org_members" };

const AssignLicenseModal = ({
  auth,
  online,
  license,
  assignLicenses,
  afterAssignLicenses,
  platformSubscription,
  platformFeatureGroup,
  toggleShowBuyLicensesModal
}) => {
  const submit = async (values) => {
    if (!online) return undefined;

    const params = {
      id: license?.id,
      member_ids: license ? values.members.value : values.members.map(({ value }) => value),
      platform_subscription_id: platformSubscription.id,
      platform_feature_group_id: platformFeatureGroup.id
    };

    dispatchOtherReplay(assignLicenses, params);

    return assignLicenses(params).then(afterAssignLicenses).catch();
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_SUBSCRIPTION}
      render={({ submitting, handleSubmit, hasValidationErrors }) => (
        <>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">{`Assign license to ${license ? "member" : "members"}`}</div>
            <div className="close-button" onClick={toggleShowBuyLicensesModal} />
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <p className="info-text-colored">
              Search for members in your organisation by name or email to assign them a license
            </p>
            <br />
            <div className="input-group">
              <label className="input-label">
                <div className="label-text">{license ? "Select member" : "Select members"}</div>
              </label>
              <Field
                searchable
                auth={auth}
                name="members"
                online={online}
                multi={!license}
                clearable={!license}
                className="select-option"
                component={MembersSearch}
                params={memberSearchParams}
                validate={(selected) => {
                  if ((license && selected) || (!license && selected?.length)) return undefined;
                  return "Required";
                }}
              />
            </div>
          </div>
          <footer className="relay-modal-footer ">
            <button
              type="button"
              disabled={submitting}
              className="button is-outlined"
              onClick={toggleShowBuyLicensesModal}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
              disabled={!online || submitting || hasValidationErrors}
            >
              {submitting ? "Assigning" : "Assign"}
            </button>
          </footer>
        </>
      )}
    />
  );
};

AssignLicenseModal.defaultProps = {
  license: null
};

AssignLicenseModal.propTypes = {
  online: PropTypes.bool.isRequired,
  license: PropTypes.instanceOf(Object),
  assignLicenses: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  afterAssignLicenses: PropTypes.func.isRequired,
  toggleShowBuyLicensesModal: PropTypes.func.isRequired,
  platformFeatureGroup: PropTypes.instanceOf(Object).isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { assignLicenses })(AssignLicenseModal);
