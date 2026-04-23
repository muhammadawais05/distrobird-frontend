import PropTypes from "prop-types";
import { singular } from "pluralize";
import { connect } from "react-redux";
import { useState } from "react";
import { Form, Field } from "react-final-form";

import PersonFields from "./fields";
import GroupsSearch from "../../../groups/groupsSearch";
import { createGroup } from "../../../../actions/groups";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { dispatchOtherReplay } from "../../../../lib/object";
import createPerson from "../../../../actions/people/createPerson";
import { orgVocab } from "../../../../lib/resourceUtil/organization";
import AssignablesSearch from "../../../assignable/assignablesSearch";
import generalNotification from "../../../../lib/notifications/general";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import updateOrganizationStat from "../../../../actions/reports/organizationStats/updateOrganizationStat";

const GROUP_SEARCH_PARAMS = { type: "for_like_name" };

const PersonInfo = ({
  auth,
  online,
  nextStep,
  openToastr,
  createGroup,
  createPerson,
  dataToSubmit,
  onCloseModal,
  updateOrganizationStat
}) => {
  const [disableSubmit, setDisableSubmit] = useState(false);
  const [channelsData, setChannelsData] = useState({ channelIds: [] });

  const onSubmit = (values) => {
    if (!online || !auth.organization?.id) return undefined;

    dispatchOtherReplay(onSubmit, values);
    const data = { full_name: values.full_name };

    if (values.assignables)
      data.assignables = values.assignables.map((item) => {
        return {
          assignable_id: item.id,
          assignable_type: item.value.split("-")[0]
        };
      });

    if (values.group_ids?.length) data.group_ids = values.group_ids.value;

    if (channelsData.channelIds.length) data.channel_ids = channelsData.channelIds;

    if (channelsData.defaultEmailChannelId) data.default_email_channel_id = channelsData.defaultEmailChannelId;

    if (channelsData.defaultPhoneChannelId) data.default_phone_channel_id = channelsData.defaultPhoneChannelId;

    return createPerson(data).then((response) => {
      if (response.person) {
        dataToSubmit.personResponse = response;
        updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
        openToastr(
          generalNotification({
            resource: "people",
            notificationText: `${singular(orgVocab(auth).contacts)} created sucessfully`
          })
        );
        nextStep();
      }
    });
  };

  const handleGroupChange = (values, actionMeta, change) => {
    if (actionMeta.action === "select-option" || actionMeta.action === "remove-value") {
      change("group_ids", values);
    } else if (actionMeta.action === "create-option") {
      if (!online) return;

      const last = values[values.length - 1];
      createGroup({ name: last.label }).then((response) => {
        let group_ids = [];
        const obj = Object.values(response.group)[0];
        values.forEach((elem) => {
          elem["__isNew__"]
            ? group_ids.push({ label: obj.attributes.name, value: obj.id })
            : group_ids.push({ ...elem });
        });
        change("group_ids", group_ids);
      });
    } else if (actionMeta.action === "clear") {
      change("group_ids", null);
    }
  };

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_WITH_VALUES}
      render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Add Person</div>
              <div
                tabIndex="0"
                role="button"
                onClick={onCloseModal}
                className="close-button"
                onKeyUp={(e) => isEnterKeyEvent(e) && onCloseModal()}
              />
            </header>
            <div className="progress-nav-wrapper is-small">
              <div className="progress-nav current">
                <div className="progress-nav-status">1</div>
                <div className="progress-nav-name">Add person data</div>
              </div>
              <div className="progress-nav ">
                <div className="progress-nav-status">2</div>
                <div className="progress-nav-name">Add attributes</div>
              </div>
              <div className="progress-nav">
                <div className="progress-nav-status">3</div>
                <div className="progress-nav-name">Enrich data</div>
              </div>
            </div>

            <div className="relay-modal-body form-body no-scroll">
              <PersonFields
                auth={auth}
                form={form}
                online={online}
                values={values}
                errors={errors}
                setChannelsData={setChannelsData}
                setDisableSubmit={setDisableSubmit}
              />
              <div className="input-group">
                <label className="input-label">
                  <p className="label-text">Manage Visibility</p>
                </label>
                <Field
                  multi
                  usePortal
                  clearable
                  searchable
                  auth={auth}
                  online={online}
                  name="assignables"
                  className="select-option"
                  component={AssignablesSearch}
                  placeholder="Enter a team or team member"
                />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="select-groups">
                  <div className="label-text">Select group(s)</div>
                </label>
                <Field
                  multi
                  usePortal
                  creatable
                  clearable
                  searchable
                  auth={auth}
                  cacheOptions
                  online={online}
                  name="group_ids"
                  component={GroupsSearch}
                  params={GROUP_SEARCH_PARAMS}
                  placeholder="Search or create groups"
                  onChange={(value) => form.change("group_ids", value)}
                />
              </div>
            </div>

            <footer className="relay-modal-footer">
              <button
                type="button"
                onClick={onCloseModal}
                className="button left is-outlined"
                disabled={disableSubmit || submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="button is-link"
                disabled={
                  !online || submitting || disableSubmit || hasValidationErrors || channelsData.channelIds.length === 0
                }
              >
                Create Person &amp; Continue
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

PersonInfo.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  createGroup: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  createPerson: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  createGroup,
  createPerson,
  updateOrganizationStat
})(PersonInfo);
