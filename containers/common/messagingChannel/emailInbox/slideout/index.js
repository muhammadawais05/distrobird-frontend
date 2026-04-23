import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useEffect, useCallback } from "react";

import Nav from "./nav";
import Body from "./body";
import Footer from "./footer";
import getPath from "../../../../../config/url";
import {
  emailSettingsValues,
  emailSettingsInitialValues
} from "../../../../../lib/resourceUtil/emailInboxes";
import { FORM_WITH_VALUES } from "../../../../../config/form";
import { useWithSWR } from "../../../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../../../config/swr";
import SlideoutSkeleton from "../../../../../components/skeletons/emailInboxes/slideout";
import showEmailInboxAssignables from "../../../../../actions/emailInboxAssignables/showEmailInboxAssignables";
import updateEmailInboxAssignable from "../../../../../actions/emailInboxAssignables/updateEmailInboxAssignable";

const TABS = ["General", "Preferences"];

const EmailInboxSlideout = ({
  auth,
  online,
  assignableId,
  closeSlideout,
  assignableType,
  emailInboxAssignableId,
  showEmailInboxAssignables,
  updateEmailInboxAssignable
}) => {
  const [baseUrl] = useState(() => {
    return getPath("emailInboxAssignablePath", {
      id: emailInboxAssignableId,
      organization_id: auth.organization.id
    }).route;
  });

  const [initialValues, setInitialValues] = useState();
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  const [validatingEmailsToCc, setValidatingEmailsToCc] = useState(false);
  const [validatingEmailsToBcc, setValidatingEmailsToBcc] = useState(false);

  const nextTab = useCallback(() => {
    return setCurrentTabIndex((state) => state + 1);
  }, []);

  const prevTab = useCallback(() => {
    return setCurrentTabIndex((state) => state - 1);
  }, []);

  const onSubmit = useCallback(
    (values) => {
      const payload = emailSettingsValues(values, emailInboxAssignableId);

      return updateEmailInboxAssignable(payload)
        .then(() => {
          closeSlideout();
        })
        .catch();
    },
    [closeSlideout, emailInboxAssignableId, updateEmailInboxAssignable]
  );

  // TODO: what happens when we reassign inbox

  const { data, clear } = useWithSWR({
    auth,
    online,
    baseUrl,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: showEmailInboxAssignables
  });

  useEffect(() => {
    if (!initialValues && data?.email_inbox_assignable)
      setInitialValues(
        emailSettingsInitialValues(
          data.email_inbox_assignable[emailInboxAssignableId]
        )
      );
  }, [data?.email_inbox_assignable, emailInboxAssignableId, initialValues]);

  // NOTE: clear the store when component unmounts
  useEffect(() => {
    return () => {
      clear();
    };
  }, [clear]);

  return (
    <Form
      onSubmit={onSubmit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({
        form,
        values,
        submitting,
        handleSubmit,
        hasValidationErrors
      }) => {
        return (
          <>
            <header className="slideout-header level">
              <div className="level-left">
                <div className="level-item tasks-title">Email settings</div>
              </div>
              <div className="level-right header-action">
                <div className="close-button" onClick={closeSlideout} />
              </div>
            </header>
            <Nav tabs={TABS} currentTabIndex={currentTabIndex} />
            {data ? (
              <Body
                auth={auth}
                values={values}
                online={online}
                change={form.change}
                assignableId={assignableId}
                assignableType={assignableType}
                currentTab={TABS[currentTabIndex]}
                validatingEmailsToCc={validatingEmailsToCc}
                validatingEmailsToBcc={validatingEmailsToBcc}
                emailInboxAssignableId={emailInboxAssignableId}
                setValidatingEmailsToCc={setValidatingEmailsToCc}
                setValidatingEmailsToBcc={setValidatingEmailsToBcc}
              />
            ) : (
              <SlideoutSkeleton />
            )}
            <Footer
              nextTab={nextTab}
              prevTab={prevTab}
              submit={handleSubmit}
              tabLength={TABS.length}
              currentTabIndex={currentTabIndex}
              disabled={!data || !online || submitting || hasValidationErrors}
            />
          </>
        );
      }}
    />
  );
};

EmailInboxSlideout.propTypes = {
  online: PropTypes.bool.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  assignableId: PropTypes.string.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  emailInboxAssignableId: PropTypes.string.isRequired,
  showEmailInboxAssignables: PropTypes.func.isRequired,
  updateEmailInboxAssignable: PropTypes.func.isRequired
};

export default connect(null, {
  showEmailInboxAssignables,
  updateEmailInboxAssignable
})(EmailInboxSlideout);
