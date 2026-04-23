import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useMemo, useCallback } from "react";

import OrgForm from "./form";
import getPath from "../../../config/url";
import SuspenseComponent from "../../../components/suspense";
import { FORM_WITH_DIRTY_VALUES } from "../../../config/form";
import generalNotification from "../../../lib/notifications/general";
import destroyLogo from "../../../actions/organizations/destroyLogo";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import OrgInfoSkeleton from "../../../components/skeletons/organization/info";
import updateOrganization from "../../../actions/organizations/updateOrganization";
import { doNothing, parse422Errors, dispatchOtherReplay } from "../../../lib/object";
import { onOrgUpdated, removeOrganizationLogo } from "../../../lib/resourceUtil/auth";
import { getFinalValues, getInitialValues } from "../../../lib/resourceUtil/organization";

const OrgInfo = ({
  auth,
  online,
  mutate,
  openToastr,
  destroyLogo,
  mutateResource,
  organizationData,
  updateOrganization
}) => {
  const finalForm = useRef();

  const initialValues = useMemo(() => {
    if (!organizationData) return undefined;

    const organization = organizationData.organization[auth.organization.id];
    const supportEmail = organizationData.email_inbox?.[organization.attributes.support_email_id];
    const supportPhoneNumber = organizationData.number?.[organization.attributes.support_phone_number_id];
    return getInitialValues(organization, supportEmail, supportPhoneNumber);
  }, [auth.organization?.id, organizationData]);

  const removeOrgLogo = useCallback(() => {
    if (!online) return;

    dispatchOtherReplay(removeOrgLogo);

    destroyLogo(auth.organization.id)
      .then(() => {
        mutateResource("organization", auth.organization.id, { logo: [] });
        removeOrganizationLogo();
        openToastr(
          generalNotification({
            resource: "organizations",
            notificationText: "Logo removed successfully"
          })
        );
      })
      .catch();
  }, [auth.organization?.id, destroyLogo, mutateResource, online, openToastr]);

  const updateUrl = useCallback((org) => {
    const { href, as } = getPath("organizationSettingsPath", {
      organization_id: org.attributes.slug
    });
    return Router.replace(href, as, { shallow: true });
  }, []);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const org = getFinalValues(values);

      dispatchOtherReplay(onSubmit, values);

      return updateOrganization(org)
        .then(async (response) => {
          mutate(response);
          const updatedOrg = response.organization[auth.organization.id];
          if (auth.organization.attributes.slug !== updatedOrg.attributes.slug) {
            await updateUrl(updatedOrg);
          }
          onOrgUpdated({ organization: updatedOrg });
          const supportPhoneNumber = response.number[updatedOrg.attributes.support_phone_number_id];
          const supportEmail = response.email_inbox[updatedOrg.attributes.support_email_id];
          finalForm.current.initialize(getInitialValues(updatedOrg, supportEmail, supportPhoneNumber));
          openToastr(
            generalNotification({
              resource: "organizations",
              notificationText: "Yor organization's information was updated successfully"
            })
          );
          setTimeout(finalForm.current.reset);
        })
        .catch((err) => {
          return parse422Errors(err, doNothing);
        });
    },
    [
      mutate,
      online,
      updateUrl,
      openToastr,
      updateOrganization,
      auth.organization?.id,
      auth.organization?.attributes?.slug
    ]
  );

  const renderForm = useCallback(() => {
    return (
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_WITH_DIRTY_VALUES}
        render={({ form, dirty, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;

          return (
            <OrgForm
              auth={auth}
              form={form}
              dirty={dirty}
              online={online}
              values={values}
              submitting={submitting}
              handleSubmit={handleSubmit}
              removeOrgLogo={removeOrgLogo}
              hasValidationErrors={hasValidationErrors}
              organization={organizationData.organization[auth.organization.id]}
            />
          );
        }}
      />
    );
  }, [auth, online, onSubmit, initialValues, removeOrgLogo, organizationData?.organization]);

  return (
    <div className="profile-settings-wrapper">
      <div className="settings-form-container">
        <div className="settings-form-inner">
          <SuspenseComponent
            hasData
            auth={auth}
            data={initialValues}
            component={renderForm}
            skeleton={OrgInfoSkeleton}
          />
        </div>
      </div>
    </div>
  );
};

OrgInfo.defaultProps = {
  mutate: undefined,
  mutateResource: undefined,
  organizationData: undefined
};

OrgInfo.propTypes = {
  mutate: PropTypes.func,
  mutateResource: PropTypes.func,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  destroyLogo: PropTypes.func.isRequired,
  updateOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationData: PropTypes.instanceOf(Object)
};

export default connect(null, { openToastr, destroyLogo, updateOrganization })(OrgInfo);
