import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import startCase from "lodash/startCase";

import SmsSlideout from "./slideout";
import getPath from "../../../../config/url";
import { checkMemberCan } from "../../can/member";
import getModel from "../../../../config/modelMap";
import { useWithSWR } from "../../../../components/swr/withSWR";
import { PERIODS } from "../../../../lib/resourceUtil/smsSettings";
import LineSkeleton from "../../../../components/skeletons/common/line";
import { EDIT_SMS_SETTINGS } from "../../../../config/ability/constants";
import LocalSlideOut from "../../../../components/slideOut/localSlideOut";
import getSmsSettings from "../../../../actions/smsSettings/getSmsSettings";

const EXTRA_CLASSES = ["settings-slideout"];

const EDIT_SMS_SETTINGS_ACTION = [EDIT_SMS_SETTINGS];

const Sms = ({ auth, online, assignable, assignableType, getSmsSettings }) => {
  const period = useRef();

  const [openSlideout, setOpenSlideout] = useState(false);

  const canEdit = checkMemberCan({
    auth,
    record: assignable,
    actions: EDIT_SMS_SETTINGS_ACTION
  });

  const toggleSlideout = useCallback(() => {
    return setOpenSlideout((state) => !state);
  }, []);

  const onEdit = (selectedPeriod) => {
    period.current = selectedPeriod;
    toggleSlideout();
  };

  const baseUrl = useMemo(() => {
    if (online && assignable?.id && auth.organization?.id) {
      return getPath("smsSettingsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, assignable?.id, online]);

  const params = useMemo(
    () => ({
      smsable_id: assignable?.id,
      smsable_type: getModel(assignableType)
    }),
    [assignable?.id, assignableType]
  );

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    params,
    baseUrl,
    fetcher: getSmsSettings
  });

  const smsSettings = useMemo(() => {
    const obj = {};

    if (data?.sms_setting)
      Object.values(data.sms_setting).forEach((smsSetting) => {
        obj[smsSetting.attributes.period] = smsSetting;
      });

    return obj;
  }, [data?.sms_setting]);

  useEffect(() => {
    if (!canEdit && openSlideout) toggleSlideout();
  }, [canEdit, openSlideout, toggleSlideout]);

  const renderEditButton = (key) => {
    return canEdit ? (
      <button type="button" onClick={() => onEdit(key)} className="button is-rounded is-outlined is-small">
        <b>Edit preferences</b>
      </button>
    ) : null;
  };

  return (
    <>
      <LocalSlideOut open={openSlideout} extraClasses={EXTRA_CLASSES}>
        <SmsSlideout
          auth={auth}
          online={online}
          smsableId={assignable?.id}
          smsableType={assignableType}
          closeSlideout={toggleSlideout}
          afterSaveSmsSettings={mutateData}
          smsSetting={smsSettings[period.current]}
        />
      </LocalSlideOut>
      <div className="settings-tab-inner">
        <div className="settings-tab-inner-flex">
          <div>
            <h3 className="settings-tab-title">SMS</h3>
            <p>Manage your SMS phone numbers</p>
          </div>
        </div>
        <div className="settings-misc-content-container grid">
          {PERIODS.map(({ key, title, className }) => {
            const smsSetting = smsSettings[key];

            return (
              <div key={key} className={className}>
                <div className="settings-misc-title-wrap">
                  <h3 className="settings-misc-title">{title}</h3>
                  {smsSetting ? renderEditButton(key) : <LineSkeleton width={120} height={20} />}
                </div>

                <div className="settings-misc-content-flex">
                  <span>Routing options </span>
                  <div className="settings-misc-content-value">
                    {smsSetting ? (
                      startCase(smsSetting.attributes.route_mode)
                    ) : (
                      <LineSkeleton width={100} height={15} />
                    )}
                  </div>
                </div>
                <div className="settings-misc-content-flex">
                  <span>Service alerts </span>
                  <div className="settings-misc-content-value">Coming soon</div>
                </div>
              </div>
            );
          })}
          <hr className="grid-area-three" />
        </div>
      </div>
    </>
  );
};

Sms.defaultProps = {
  assignable: undefined
};

Sms.propTypes = {
  online: PropTypes.bool.isRequired,
  assignable: PropTypes.instanceOf(Object),
  getSmsSettings: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSmsSettings })(Sms);
