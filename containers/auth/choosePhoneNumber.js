import PropTypes from "prop-types";
import { connect } from "react-redux";
import React, { useRef, useEffect, useState, useCallback } from "react";

import getModel from "../../config/modelMap";
import BuyNumbers from "../numbers/buyNumbers";
import DistroModal from "../../components/modal";
import { dispatchOtherReplay } from "../../lib/object";
import SuspenseComponent from "../../components/suspense";
import { NUMBER_FEATURES } from "../../constants/numbers";
import useIpLookup from "../../components/hooks/useIpLookup";
import { onMemberUpdated } from "../../lib/resourceUtil/auth";
import searchNumbers from "../../actions/numbers/searchNumbers";
import phoneNumberImage from "../../public/images/phone-number.png";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import createNumberOrder from "../../actions/numberOrders/createNumberOrder";
import PickFreeNumberSkeleton from "../../components/skeletons/auth/pickFreeNumber";
import OnboardingWrapperSkeleton from "../../components/skeletons/auth/onboardingWrapper";

const ChoosePhoneNumber = ({ auth, online, logoUrl, searchNumbers, createNumberOrder }) => {
  const gateway = useRef();
  const buyNumberInitialValues = useRef();
  const [submitting, setSubmitting] = useState();
  const [suggestedNumber, setSuggestedNumber] = useState();
  const [showBuyNumberModal, setShowBuyNumberModal] = useState();

  const { lookup } = useIpLookup();

  useEffect(() => {
    if (!buyNumberInitialValues.current && auth.member) {
      buyNumberInitialValues.current = {
        assign_to_entity: "assignable",
        assignable: {
          label: auth.member.attributes.name,
          value: `${getModel("member")}-${auth.member.id}`
        }
      };
    }
  }, [auth.member]);

  useEffect(() => {
    if (!suggestedNumber && auth.member && online) {
      lookup()
        .then((country) => {
          const params = {
            country_code: country === "CA" ? country : "US",
            features: NUMBER_FEATURES.map((feature) => feature.value)
          };
          searchNumbers(params)
            .then((res) => {
              gateway.current = res.gateway;
              const numbersObj = res.numbers || {};
              const numbersArr = Object.keys(numbersObj);
              const randomNumber = numbersObj[numbersArr[Math.floor(Math.random() * numbersArr.length)]];
              setSuggestedNumber(randomNumber);
            })
            .catch();
        })
        .catch();
    }
  }, [lookup, auth.member, online, suggestedNumber, searchNumbers]);

  const chooseNumber = useCallback(() => {
    if (!online || !suggestedNumber || !auth.member || submitting) return undefined;

    const req = {
      free: true,
      gateway: gateway.current,
      assignable_id: auth.member?.id,
      assignable_type: getModel("member"),
      phone_numbers: [
        {
          number: suggestedNumber.number,
          features: suggestedNumber.features,
          country: suggestedNumber.country_code,
          number_type: suggestedNumber.phone_number_type
        }
      ]
    };

    setSubmitting(true);
    dispatchOtherReplay(chooseNumber);

    return createNumberOrder(req)
      .then((res) => {
        onMemberUpdated(res);
      })
      .catch();
  }, [auth.member, createNumberOrder, online, submitting, suggestedNumber]);

  const toggleBuyNumbersModal = useCallback(() => setShowBuyNumberModal((show) => !show), []);

  const renderSkeleton = useCallback(() => {
    return (
      <OnboardingWrapperSkeleton>
        <PickFreeNumberSkeleton />
      </OnboardingWrapperSkeleton>
    );
  }, []);

  const renderComponent = useCallback(
    () => (
      <OnboardingWrapper
        logoUrl={logoUrl}
        onboardingImgAlt=""
        onboardingImage={phoneNumberImage}
        renderWelcome={() => <h5 className="onboarding-main-title">Checkout your new number</h5>}
      >
        <div className="onboarding-content-wrapper">
          <div className="onboarding-content-form-card">
            <h3>Your number</h3>
            <p className="onboarding-content-form-sub">Immediately start texting and making calls on distrobird</p>
            <div className="onboarding-number-wrapper">
              <span>{suggestedNumber.national_format || suggestedNumber.number}</span>
            </div>
            <br />
            <a
              disabled={submitting}
              onClick={chooseNumber}
              className={`button is-dark is-fullwidth${submitting ? " is-loading-custom" : ""}`}
            >
              <b>Continue</b>
            </a>
            <p className="onboarding-foot-text">
              <a
                onClick={() => {
                  if (!submitting) toggleBuyNumbersModal();
                }}
              >
                Pick a different number
              </a>
            </p>
          </div>
        </div>
      </OnboardingWrapper>
    ),
    [
      logoUrl,
      submitting,
      chooseNumber,
      toggleBuyNumbersModal,
      suggestedNumber?.number,
      suggestedNumber?.national_format
    ]
  );

  const renderBuyNumberModal = useCallback(() => {
    return (
      <DistroModal
        open={showBuyNumberModal}
        closeModal={toggleBuyNumbersModal}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          free
          auth={auth}
          online={online}
          closeModal={toggleBuyNumbersModal}
          initialValues={buyNumberInitialValues.current}
        />
      </DistroModal>
    );
  }, [auth, online, showBuyNumberModal, toggleBuyNumbersModal]);

  return (
    <>
      {renderBuyNumberModal()}
      <SuspenseComponent
        hasData
        auth={auth}
        data={suggestedNumber}
        skeleton={renderSkeleton}
        component={renderComponent}
      />
    </>
  );
};

ChoosePhoneNumber.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  searchNumbers: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

ChoosePhoneNumber.propTypes = {};

export default connect(null, { searchNumbers, createNumberOrder })(ChoosePhoneNumber);
