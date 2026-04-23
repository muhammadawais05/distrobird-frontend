import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRouter } from "next/router";
import { useEffect, useState, useRef, useCallback } from "react";

import getPath from "../../config/url";
import SuspenseComponent from "../../components/suspense";
import useAppName from "../../components/hooks/useAppName";
import ClearbitForm from "../../components/auth/clearbitForm";
import { FORM_WITH_VALUES, ORG_TEAM_SIZE } from "../../config/form";
import getClearbitData from "../../actions/utilities/getClearbitData";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import createOrganization from "../../actions/organizations/createOrganization";
import NewWorkspaceSkeleton from "../../components/skeletons/auth/newWorkspace";
import stepTwoIllustrationImage from "../../public/images/step-two-illustration.png";
import { stringToNames, parse422Errors, dispatchOtherReplay } from "../../lib/object";
import OnboardingWrapperSkeleton from "../../components/skeletons/auth/onboardingWrapper";
import onboardingChooseWorkgroup2Image from "../../public/images/onboarding-choose-workgroup-2.png";

const setRevenue = (obj, data) => {
  // NOTE: formRef is a ref object
  const revenue = data.split("-").map((item) => item.replace("$", "").replace("M", ""));
  obj.min = revenue[0] * 10 ** 6 || 0;
  obj.max = revenue[1] * 10 ** 6 || 0;
};

const Component = ({ auth, online, logoUrl, getClearbitData, createOrganization }) => {
  const appName = useAppName();

  const { user } = auth;
  const router = useRouter();
  const finalForm = useRef();
  const industryTags = useRef([]);
  const estimatedRevenue = useRef({});

  const [createType] = useState(user.attributes.members_count === 0 ? "completeRegistration" : "newOrganization");
  const [error, setError] = useState(null);
  const [showClearbitForm, setShowClearbitForm] = useState(user.attributes.members_count !== 0);
  const [disableNameFields] = useState(user.attributes.members_count !== 0);

  const updateErrorState = (value) => setError(value);

  const clearbitData = useCallback(() => {
    getClearbitData({ email: user.attributes.email })
      .then((response) => {
        if (response?.person?.employment?.title) finalForm.current.change("title", response.person.employment.title);
        if (response?.company?.name) finalForm.current.change("name", response.company.name);

        // NOTE: Social logins provide name data
        if (user.attributes.name) {
          const names = stringToNames(user.attributes.name);
          if (names.lastName && names.firstName) {
            finalForm.current.change("full_name", `${names.firstName} ${names.lastName}`);
          }
        } else if (response?.person?.name?.givenName && response?.person?.name?.familyName)
          finalForm.current.change(
            "full_name",
            `${response?.person?.name?.givenName} ${response?.person?.name?.familyName}`
          );

        const range = response?.company?.metrics?.employeesRange || "";
        if (range) {
          finalForm.current.change("org_size", { label: range, value: range });
        } else {
          finalForm.current.change("org_size", ORG_TEAM_SIZE[0]);
        }
        const revenue = response?.company?.metrics?.estimatedAnnualRevenue || "";
        if (revenue) setRevenue(estimatedRevenue.current, revenue);

        if (response?.company?.tags) industryTags.current = response.company.tags;

        setShowClearbitForm(true);
      })
      .catch((err) => {
        Promise.resolve(err);
      });
  }, [getClearbitData, user?.attributes?.email, user?.attributes?.name]);

  const organizationRegistration = (values) => {
    if (!online) return undefined;

    const heardFrom = values.heard_from?.value === "Other" ? values.other : values.heard_from?.value;

    const data = {
      name: values.name,
      title: values.title,
      heard_from: heardFrom,
      org_size: values.org_size?.value,
      phone_number: values.phone_number,
      revenue: estimatedRevenue.current,
      industry_tags: industryTags.current,
      utc_offset: -(new Date().getTimezoneOffset() / 60)
    };

    // Handle Sign Ups through Partner or Email Links
    if (createType === "completeRegistration") {
      data.full_name = values.full_name;
      const partnerId = localStorage.getItem("PartnerId");
      const partnerToken = localStorage.getItem("PartnerToken");
      const resourceToken = localStorage.getItem("ResourceToken");
      if (partnerId) data.partner_id = partnerId;
      if (partnerToken) data.partner_token = partnerToken;
      if (resourceToken) data.resource_token = resourceToken;
      localStorage.removeItem("PartnerId");
      localStorage.removeItem("PartnerToken");
      localStorage.removeItem("ResourceToken");
    }

    dispatchOtherReplay(organizationRegistration, values);
    return createOrganization(data)
      .then(() => {
        router.push(getPath("connectEmailPath").as);
      })
      .catch((err) => parse422Errors(err, updateErrorState));
  };

  let buttonText;
  let onboardinginfo;
  let onboardingImage;
  let onboardingHeader;
  let onboardingFormHeader;
  let onboardingImgClassname;

  if (createType === "completeRegistration") {
    buttonText = "Complete Registration";
    onboardingImage = stepTwoIllustrationImage;
    onboardingHeader = "Tell us about yourself";
    onboardingFormHeader = "It’s great to meet you! 👋🏼";
    onboardingImgClassname = "onboarding-main-illustration step-two";
    onboardinginfo = `We’ll use this information to tailor your ${appName} experience`;
  } else {
    buttonText = "Create Workspace";
    onboardingFormHeader = "Basic info";
    onboardingHeader = "Add new workspace";
    onboardingImage = onboardingChooseWorkgroup2Image;
    onboardingImgClassname = "onboarding-main-illustration workspace-2";
    onboardinginfo = `Use workspaces to manage multiple organizations using a single ${appName} account`;
  }

  useEffect(() => {
    if (online && !showClearbitForm && createType === "completeRegistration") clearbitData();
    else {
      setShowClearbitForm(true);
    }
  }, [online, createType, showClearbitForm, clearbitData]);

  const renderClearbitForm = ({ values, change, submitting, hasValidationErrors }) => {
    return (
      <>
        <ClearbitForm
          values={values}
          change={change}
          disableName={disableNameFields}
          createOrganizationType={createType}
        />
        <div className="onboarding-submit-container">
          <button
            type="submit"
            disabled={hasValidationErrors || submitting || !online}
            className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
          >
            {buttonText}
          </button>
        </div>
      </>
    );
  };

  const renderForm = () => (
    <>
      <h3 className="no-sub">{onboardingFormHeader}</h3>
      <Form
        subscription={FORM_WITH_VALUES}
        onSubmit={organizationRegistration}
        render={({ form, values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <form onSubmit={handleSubmit}>
              {error && <p className="error-toast">{error.detail}</p>}
              <SuspenseComponent
                hasData
                auth={auth}
                component={() =>
                  renderClearbitForm({
                    values,
                    change,
                    submitting,
                    hasValidationErrors
                  })
                }
                data={showClearbitForm || undefined}
                skeleton={() => <NewWorkspaceSkeleton />}
              />
            </form>
          );
        }}
      />
    </>
  );

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={onboardingImage}
      onboardingImgClassname={onboardingImgClassname}
      renderWelcome={() => (
        <>
          <h1 className="onboarding-main-title">{onboardingHeader}</h1>
          <p className="onboarding-main-sub-title">{onboardinginfo}</p>
        </>
      )}
    >
      <div className="onboarding-content-wrapper">
        <div className="onboarding-content-form-card">
          {renderForm()}
          {createType === "newOrganization" && (
            <p className="onboarding-foot-text">
              <a onClick={() => router.back()}>Return to workspace</a>
            </p>
          )}

          {createType === "completeRegistration" && (
            <div className="onboarding-progress-bar">
              <span className="done" />
              <span className="in-progress" />
              <span />
              <span />
            </div>
          )}
        </div>
      </div>
    </OnboardingWrapper>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  getClearbitData: PropTypes.func.isRequired,
  createOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

const OrganizationCreate = ({ auth, online, logoUrl, getClearbitData, createOrganization }) => {
  const renderOrgForm = () => (
    <Component
      auth={auth}
      online={online}
      logoUrl={logoUrl}
      getClearbitData={getClearbitData}
      createOrganization={createOrganization}
    />
  );

  const renderSkeleton = () => (
    <OnboardingWrapperSkeleton>
      <NewWorkspaceSkeleton />
    </OnboardingWrapperSkeleton>
  );

  return <SuspenseComponent auth={auth} component={renderOrgForm} skeleton={renderSkeleton} />;
};

OrganizationCreate.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  getClearbitData: PropTypes.func.isRequired,
  createOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getClearbitData, createOrganization })(OrganizationCreate);
