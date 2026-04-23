import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import Audio from "./audio";
import Source from "./source";
import getModel from "../../../config/modelMap";
import BuyNumbers from "../../numbers/buyNumbers";
import { logToConsole } from "../../../lib/object";
import DistroModal from "../../../components/modal";
import { checkMemberCan } from "../../common/can/member";
import { CREATE_NUMBERS } from "../../../config/ability/constants";
import suggestCallerId from "../../../actions/numbers/suggestCallerId";
import CheckboxSlider from "../../../components/inputs/checkboxSlider";
import PhoneNumberField from "../../../components/fields/phoneNumberField";

const BUY_NUMBER_ACTIONS = [CREATE_NUMBERS];

const DialerForm = ({
  auth,
  online,
  values,
  change,
  loading,
  disabled,
  dialerData,
  submitting,
  telnyxClient,
  dynamicCallerId,
  suggestCallerId,
  setDynamicCallerId
}) => {
  const onAddNumbers = useRef();
  const buyModalInitialValues = useRef(); // NOTE: you could use a state variable too
  const sourceablesSearchParams = useRef({
    data: {
      numbers: {
        assignables: {
          type: "include",
          member: [auth.member.id],
          include_team_assignables: true
        }
      },
      verified_numbers: {
        assignables: {
          type: "include",
          member: [auth.member.id],
          include_team_assignables: true
        }
      }
    }
  });

  const [hasNumber, setHasNumber] = useState(true);
  const [showSpinner, setShowSpiner] = useState(false);
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const toggleBuyModal = useCallback(() => {
    setOpenBuyModal((state) => {
      if (!state)
        buyModalInitialValues.current = {
          assign_to_entity: "assignable",
          assignable: {
            label: auth.member.attributes.name,
            value: `${getModel("member")}-${auth.member.id}`
          }
        };
      return !state;
    });
  }, [auth.member.attributes.name, auth.member.id]);

  const sourceablesSearchConfig = useRef({
    onSuccess: (data) => {
      const numberIds = Object.keys(data?.number || {});

      if (hasNumber !== !!numberIds.length) setHasNumber(!!numberIds.length);
    }
  });

  const suggestNumber = useCallback(() => {
    setShowSpiner(true);
    suggestCallerId({
      phone_number: values.phone_number,
      country: values.phone_number_country.toUpperCase()
    })
      .then((res) => {
        const source = Object.values(res.number || {})[0] || Object.values(res.verified_number || {})[0];

        if (!source) {
          setDynamicCallerId(false);
          change("source", undefined);
          return;
        }

        let assignable;
        if (source.attributes.assignable_type === getModel("team")) {
          assignable = res.team[source.attributes.assignable_id];
        } else {
          assignable = res.member[source.attributes.assignable_id];
        }
        const sourceType = getModel(source.type);
        change("source", {
          source_type: sourceType,
          value: `${sourceType}-${source.id}`,
          label: `${source.attributes.friendly_name || source.attributes.source} - ${assignable.attributes.name}`
        });
        setShowSpiner(false);
      })
      .catch((error) => {
        setShowSpiner(false);
        setDynamicCallerId(false);
        logToConsole(error);
      });
  }, [change, suggestCallerId, setDynamicCallerId, values.phone_number, values.phone_number_country]);

  const onPhoneFieldBlur = () => {
    if (
      !online ||
      !dynamicCallerId ||
      !values.phone_number ||
      (values.phone_number && !values.phone_number.match(/^\d+$/))
    )
      return;

    suggestNumber();
  };

  const onChange = useCallback(() => {
    if (!dynamicCallerId && !values.phone_number) return;

    change("source", undefined);
    if (!dynamicCallerId) suggestNumber();
    setDynamicCallerId(!dynamicCallerId);
  }, [change, suggestNumber, dynamicCallerId, setDynamicCallerId, values.phone_number]);

  const setOnAddNumbers = useCallback(({ mutateData }) => {
    onAddNumbers.current = mutateData;
  }, []);

  const canBuyNumbers = checkMemberCan({ auth, actions: BUY_NUMBER_ACTIONS });

  const renderBuyNumberModal = useCallback(() => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          auth={auth}
          online={online}
          closeModal={toggleBuyModal}
          initialValues={buyModalInitialValues.current}
        />
      </DistroModal>
    );
  }, [auth, online, openBuyModal, toggleBuyModal]);

  return (
    <>
      {renderBuyNumberModal()}
      <div>
        <div className="dropdown-content">
          <div className="dropdown-item">
            <span className="header-text">Make a call</span>
          </div>
          <hr className="dropdown-divider ext" />
          <div className="dropdown-item">
            <div className="input-group">
              <PhoneNumberField
                requiredField
                change={change}
                name="phone_number"
                id="dialer_phone_number"
                onBlur={onPhoneFieldBlur}
                inputClassName="input-text"
                placeholder="Enter a phone number"
                defaultCountry={dialerData.phoneNumberCountry}
              />
            </div>
          </div>
          <>
            <Source
              auth={auth}
              values={values}
              online={online}
              onChange={onChange}
              hasNumber={hasNumber}
              showSpinner={showSpinner}
              canBuyNumbers={canBuyNumbers}
              toggleBuyModal={toggleBuyModal}
              setOnAddNumbers={setOnAddNumbers}
              dynamicCallerId={dynamicCallerId}
              sourceablesSearchConfig={sourceablesSearchConfig}
              sourceablesSearchParams={sourceablesSearchParams}
            />
          </>
          <Audio values={values} change={change} telnyxClient={telnyxClient} />
          <div className="dropdown-item">
            <div className="toggle-block">
              <Field
                className="check"
                name="record_call"
                label="Record call"
                component={CheckboxSlider}
                labelClassName="toggle-text"
              />
            </div>
          </div>
          <div className="dropdown-item">
            <button
              type="submit"
              disabled={disabled || loading || !hasNumber}
              className={`button is-success call-button${submitting ? " is-loading-custom" : ""}`}
            >
              {loading ? "Dialing" : "Make Call"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

DialerForm.defaultProps = {
  telnyxClient: undefined
};

DialerForm.propTypes = {
  online: PropTypes.bool.isRequired,
  change: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  suggestCallerId: PropTypes.func.isRequired,
  telnyxClient: PropTypes.instanceOf(Object),
  speakers: PropTypes.arrayOf(PropTypes.any),
  dynamicCallerId: PropTypes.bool.isRequired,
  microphones: PropTypes.arrayOf(PropTypes.any),
  auth: PropTypes.instanceOf(Object).isRequired,
  setDynamicCallerId: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  dialerData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { suggestCallerId })(DialerForm);
