import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useRef, useEffect, useState, useCallback } from "react";

import TimeBlocks from "./timeBlocks";
import getPath from "../../config/url";
import Image from "../../components/image";
import getModel from "../../config/modelMap";
import Availabilities from "./availabilities";
import { checkMemberCan } from "../common/can/member";
import AvailabilityOptions from "./availabilityOptions";
import { stringifyUrlAndParams } from "../../lib/object";
import SuspenseComponent from "../../components/suspense";
import { FORM_WITH_DIRTY_VALUES } from "../../config/form";
import { EDIT_OFFICE_HOURS } from "../../config/ability/constants";
import getOfficeHours from "../../actions/officeHours/getOfficeHours";
import updateOfficeHours from "../../actions/officeHours/updateOfficeHours";
import icons8BuyUpgradeImage from "../../public/images/icons8-buy-upgrade.svg";
import TimeBlocksSkeleton from "../../components/skeletons/officeHours/timeBlocks";
import AvailabilitiesSkeleton from "../../components/skeletons/officeHours/availabilities";
import { officeHoursFinalValues, officeHoursInitialValues } from "../../lib/resourceUtil/officeHours";

const EDIT_ACTIONS = [EDIT_OFFICE_HOURS];

const availabilityOptions = [
  { label: "24/7", value: "twenty_four_seven" },
  { label: "Specific hours", value: "specific_hours" }
];

const OfficeHours = ({
  auth,
  online,
  workableId,
  hasLicense,
  workableType,
  getOfficeHours,
  canViewWorkable,
  updateOfficeHours,
  renderUpgradeTrigger
}) => {
  const finalForm = useRef();
  const [workable, setWorkable] = useState();
  const [officeHours, setOfficeHours] = useState();
  const [fetchedData, setFetchedData] = useState(false);

  useEffect(() => {
    if (online && workableId && !fetchedData && canViewWorkable && auth.organization) {
      const url = stringifyUrlAndParams(
        getPath("officeHoursPath", {
          organization_id: auth.organization.id
        }).as,
        {
          workable_id: workableId,
          workable_type: getModel(workableType)
        }
      );
      setFetchedData(true);
      getOfficeHours(url)
        .then((res) => {
          const currentOfficeHours = Object.values(res.office_hour || {});
          const currentWorkable = Object.values(res.team || res.member)[0];
          setWorkable(currentWorkable);
          setOfficeHours(currentOfficeHours);
          finalForm.current.initialize(officeHoursInitialValues(currentWorkable, currentOfficeHours));
        })
        .catch(() => {
          setFetchedData(false);
        });
    }
  }, [online, workable, workableId, fetchedData, workableType, getOfficeHours, canViewWorkable, auth.organization]);

  const reset = useCallback(() => {
    setTimeout(finalForm.current.reset);
  }, []);

  const submit = useCallback(
    (values) => {
      if (!online || !hasLicense) return undefined;

      const finalValues = officeHoursFinalValues(values);
      return updateOfficeHours({
        ...finalValues,
        workable_id: workableId,
        workable_type: getModel(workableType)
      })
        .then((res) => {
          const newOfficeHours = Object.values(res.office_hour || []);
          const newWorkable = Object.values(res.team || res.member)[0];
          setWorkable(newWorkable);
          setOfficeHours(newOfficeHours);
          finalForm.current.initialize(officeHoursInitialValues(newWorkable, newOfficeHours));
          reset();
        })
        .catch((errors) => {
          return errors;
        });
    },
    [online, reset, hasLicense, updateOfficeHours, workableId, workableType]
  );

  const canEdit = checkMemberCan({
    auth,
    record: workable,
    actions: EDIT_ACTIONS
  });

  const renderTimeBlocks = useCallback(
    (values, errors) => {
      return (
        <SuspenseComponent
          hasData
          auth={auth}
          data={values.availability}
          skeleton={() => <TimeBlocksSkeleton />}
          component={() => (
            <TimeBlocks
              errors={errors}
              disabled={!canEdit}
              specifyHoursText="Specify hours"
              timeBlocksFieldName="time_blocks"
              availabilityFieldName="availability"
              renderOptions={AvailabilityOptions}
              availabilityOptions={availabilityOptions}
              specificHoursOption={availabilityOptions[1]}
            />
          )}
        />
      );
    },
    [auth, canEdit]
  );

  const renderAvailabilities = useCallback(
    (values) => {
      return (
        <SuspenseComponent
          hasData
          auth={auth}
          data={officeHours}
          skeleton={() => <AvailabilitiesSkeleton />}
          component={() =>
            values.availability === "specific_hours" && officeHours.length > 0 ? (
              <>
                <hr className="settings-custom-divider" />
                <Availabilities officeHours={officeHours} />
              </>
            ) : null
          }
        />
      );
    },
    [auth, officeHours]
  );

  return (
    <div className="profile-settings-wrapper">
      <div className="settings-form-container">
        <div className="settings-form-inner">
          <Form
            onSubmit={submit}
            initialValues={{}}
            mutators={{ ...arrayMutators }}
            subscription={FORM_WITH_DIRTY_VALUES}
            render={({ form, dirty, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
              finalForm.current = form;
              return (
                <form onSubmit={handleSubmit}>
                  <div className="settings-title-container">
                    <h3 className="settings-form-title">Office Hours</h3>
                    <p>Configure office hours</p>
                  </div>
                  {renderTimeBlocks(values, errors)}
                  {renderAvailabilities(values)}
                  {dirty && (
                    <div className="settings-inner-footer">
                      <button
                        type="button"
                        onClick={reset}
                        disabled={submitting}
                        className="button is-rounded is-outlined"
                      >
                        Discard changes
                      </button>
                      <button
                        type="submit"
                        disabled={submitting || hasValidationErrors}
                        className="button is-rounded is-black upgrade-dropdown"
                      >
                        Save changes
                        {!hasLicense ? (
                          <div className="upgrade-container">
                            <Image src={icons8BuyUpgradeImage} alt="" />
                            {renderUpgradeTrigger()}
                          </div>
                        ) : null}
                      </button>
                    </div>
                  )}
                </form>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
};

OfficeHours.defaultProps = {
  workableId: undefined
};

OfficeHours.propTypes = {
  workableId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  hasLicense: PropTypes.bool.isRequired,
  getOfficeHours: PropTypes.func.isRequired,
  workableType: PropTypes.string.isRequired,
  canViewWorkable: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  renderUpgradeTrigger: PropTypes.func.isRequired
};

export default connect(null, { getOfficeHours, updateOfficeHours })(OfficeHours);
