import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useCallback, useState, useRef, useMemo } from "react";

import ComingSoon from "./comingSoon";
import RoutingLabel from "../routingLabel";
import getPath from "../../../../../config/url";
import {
  CHOOSE_SMS_FIXED_ORDER_RANKING,
  CHOOSE_SMS_ROUND_ROBIN_RANKING,
  CHOOSE_SMS_LONGEST_IDLE_RANKING
} from "../../../../../config/ability/constants";
import { checkMemberCan } from "../../../can/member";
import DistroModal from "../../../../../components/modal";
import { FORM_WITH_VALUES } from "../../../../../config/form";
import RadioInput from "../../../../../components/inputs/radioInput";
import OrderMembersModal from "../../../../teams/team/orderMembersModal";
import { routingModes } from "../../../../../lib/resourceUtil/smsSettings";
import CheckboxSlider from "../../../../../components/inputs/checkboxSlider";
import updateRankings from "../../../../../actions/smsSettings/updateRankings";
import updateSmsSetting from "../../../../../actions/smsSettings/updateSmsSetting";

const SmsSlideout = ({
  auth,
  online,
  smsableId,
  smsSetting,
  smsableType,
  closeSlideout,
  updateRankings,
  updateSmsSetting,
  afterSaveSmsSettings
}) => {
  const smsRankingType = useRef();

  const [initialValues] = useState({ route_mode: smsSetting.attributes.route_mode });

  const [openOrderModal, setOpenOrderModal] = useState(false);

  const toggleOrderMemberModal = useCallback(() => {
    setOpenOrderModal((state) => !state);
  }, []);

  const onEditRankings = (rankingType) => {
    smsRankingType.current = rankingType;
    toggleOrderMemberModal();
  };

  const onSubmit = useCallback(
    (values) => {
      return updateSmsSetting(smsSetting.id, { route_mode: values.route_mode })
        .then((res) => {
          afterSaveSmsSettings(res);
          closeSlideout();
        })
        .catch();
    },
    [closeSlideout, afterSaveSmsSettings, updateSmsSetting, smsSetting.id]
  );

  const modePermissions = {
    simultaneous: true,
    fixed_order: useMemo(() => {
      return checkMemberCan({
        auth,
        permissionType: "license",
        actions: [CHOOSE_SMS_FIXED_ORDER_RANKING]
      });
    }, [auth]),
    round_robin: useMemo(() => {
      return checkMemberCan({
        auth,
        permissionType: "license",
        actions: [CHOOSE_SMS_ROUND_ROBIN_RANKING]
      });
    }, [auth]),
    longest_idle: useMemo(() => {
      return checkMemberCan({
        auth,
        permissionType: "license",
        actions: [CHOOSE_SMS_LONGEST_IDLE_RANKING]
      });
    }, [auth])
  };

  const getOpacityClassName = (routeMode) => (modePermissions[routeMode] ? "" : "opacity-h");

  return (
    <>
      <DistroModal
        open={openOrderModal}
        closeModal={toggleOrderMemberModal}
        modalClass="routing-order-modal relay-modal"
      >
        <OrderMembersModal
          auth={auth}
          online={online}
          teamId={smsableId}
          updateAction={updateRankings}
          closeOrderingModal={toggleOrderMemberModal}
          rankingType={`sms_${smsRankingType.current}_ranking`}
        />
      </DistroModal>
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ values, submitting, handleSubmit, hasValidationErrors }) => {
          const routeMode = values.route_mode;

          return (
            <>
              <header className="slideout-header has-line level">
                <div className="level-left">
                  <div className="level-item tasks-title">SMS settings</div>
                </div>
                <div className="level-right header-action">
                  <div className="close-button" onClick={closeSlideout} />
                </div>
              </header>
              <form onSubmit={handleSubmit}>
                <article className="campaign-details form-section is-active">
                  <section className="form-body">
                    {smsableType === "team" && (
                      <>
                        <div className="input-group">
                          <label className="input-label" htmlFor="">
                            <div className="label-text">Routing options</div>
                          </label>
                          <div className="input-group">
                            <div className="radio-button-group y-axis">
                              {routingModes.map((option) => {
                                const permitted = modePermissions[option.value];
                                return (
                                  <div key={option.value} className="radio-button-wrapper">
                                    <Field
                                      type="radio"
                                      name="route_mode"
                                      value={option.value}
                                      disabled={!permitted}
                                      component={RadioInput}
                                      className="radio-button"
                                      renderLabel={(onLabelClick) => (
                                        <RoutingLabel
                                          option={option}
                                          permitted={permitted}
                                          onLabelClick={onLabelClick}
                                        />
                                      )}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {["round_robin", "fixed_order"].includes(routeMode) && (
                            <div className={`input-sub-group offset ${getOpacityClassName(routeMode)}`}>
                              <p className={getOpacityClassName(routeMode)}>
                                Call are assigned to agents individually based on the same fixed order
                              </p>
                              <a className="form-link addition" onClick={() => onEditRankings(routeMode)}>
                                Set/edit order
                              </a>
                            </div>
                          )}
                        </div>
                        <hr className="settings-divider" />
                      </>
                    )}

                    <ComingSoon />

                    <hr className="settings-divider" />

                    <div className="input-group">
                      <label className="input-label" htmlFor="DNC-toggle">
                        <span className="">
                          <b>Do not contact phone numbers</b>
                        </span>
                      </label>
                      <div className="">
                        <Link
                          passHref
                          {...getPath("dncPath", {
                            organization_id: auth.organization.attributes.slug
                          })}
                        >
                          <a>
                            <button type="button" className="button is-outlined is-rounded">
                              <b>Add contact to DNC</b>
                            </button>
                          </a>
                        </Link>
                      </div>
                    </div>
                  </section>

                  <footer className="form-footer level">
                    <div className="level-left">
                      <div className="level-item" />
                    </div>
                    <div className="level-right">
                      <div className="level-item">
                        <button
                          type="submit"
                          className="next button is-small is-link"
                          disabled={!online || submitting || hasValidationErrors}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </footer>
                </article>
              </form>
            </>
          );
        }}
      />
    </>
  );
};

SmsSlideout.propTypes = {
  online: PropTypes.bool.isRequired,
  smsableId: PropTypes.string.isRequired,
  smsableType: PropTypes.string.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  updateRankings: PropTypes.func.isRequired,
  updateSmsSetting: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  afterSaveSmsSettings: PropTypes.func.isRequired,
  smsSetting: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateRankings, updateSmsSetting })(SmsSlideout);
