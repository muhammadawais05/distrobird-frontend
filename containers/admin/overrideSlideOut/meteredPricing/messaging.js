import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../../../config/url";
import FormLabel from "../../../../components/formLabel";
import { useWithSWR } from "../../../../components/swr/withSWR";
import SuspenceComponent from "../../../../components/suspense";
import { FORM_WITH_DIRTY_VALUES } from "../../../../config/form";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import NumberInput from "../../../../components/inputs/numberInput";
import LineSkeleton from "../../../../components/skeletons/common/line";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import { telnyxSmsCountries, telnyxSmsCountriesObj } from "../../../../config/countries";
import { capitalize, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../lib/object";
import { feeTypes, orgBalanceToUsd, feeTypesObj, usdToOrgBalance } from "../../../../lib/number";
import getOrganizationSmsFees from "../../../../actions/organizationSmsFees/getOrganizationSmsFees";
import createOrganizationSmsFee from "../../../../actions/organizationSmsFees/createOrganizationSmsFee";

const Messaging = ({ auth, online, partnerId, organization, getOrganizationSmsFees, createOrganizationSmsFee }) => {
  const finalForm = useRef();
  const [country, setCountry] = useState(telnyxSmsCountries[0].value);

  const baseUrl = useMemo(() => {
    if (!country) return "";

    const params = { country, organization_id: organization.id };
    if (partnerId) params.partner_id = partnerId;
    return stringifyUrlAndParams(getPath("organizationSmsFeesPath").as, params);
  }, [country, organization.id, partnerId]);

  const { data, isValidating, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getOrganizationSmsFees,
    config: DISABLE_ALL_REVALIDATION
  });

  const onCountryChange = useCallback(({ value }) => {
    setCountry(value);
  }, []);

  const organizationSmsFees = useMemo(() => {
    if (isValidating || !data) return undefined;

    const obj = {};
    Object.values(data.organization_sms_fee).forEach((osf) => {
      obj[osf.attributes.sms_metered_price_id] = osf;
    });

    return obj;
  }, [data, isValidating]);

  const smsMeteredPrices = useMemo(() => {
    if (isValidating || !data) return undefined;

    return Object.values(data.sms_metered_price).map(({ attributes: { id, key, number_type: numberType } }) => ({
      value: id,
      label: `${capitalize(key.split("_").join(" "))} - ${capitalize(numberType.split("_").join(" "))}`
    }));
  }, [data, isValidating]);

  const onMessagingTypeChange = useCallback(
    (obj) => {
      finalForm.current.change("messaging_type", obj);
      const { attributes } = organizationSmsFees[obj.value];

      finalForm.current.change("fee_type", feeTypesObj[attributes.fee_type]);
      finalForm.current.change(
        "fee",
        attributes.fee_type === "percentage_markup" ? attributes.fee : orgBalanceToUsd(attributes.fee)
      );
    },
    [organizationSmsFees]
  );

  const onFeeTypeChange = useCallback((obj) => {
    if (finalForm.current.getState().values.fee_type.value !== obj.value) {
      finalForm.current.change("fee_type", obj);
      finalForm.current.change("fee", undefined);
    }
  }, []);

  useEffect(() => {
    if (smsMeteredPrices) {
      onMessagingTypeChange(smsMeteredPrices[0]);
      finalForm.current.initialize(finalForm.current.getState().values);
    } else {
      finalForm.current.change("fee", undefined);
      finalForm.current.change("fee_type", undefined);
      finalForm.current.change("messaging_type", undefined);
    }
  }, [onMessagingTypeChange, smsMeteredPrices]);

  const submit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(submit, values);

      const obj = {
        fee_type: values.fee_type.value,
        organization_id: organization.id,
        sms_metered_price_id: values.messaging_type.value
      };
      obj.fee = obj.fee_type === "percentage_markup" ? values.fee : usdToOrgBalance(values.fee);

      return createOrganizationSmsFee(obj).then((res) => {
        mutateData(res);
        if (Object.values(res.organization_sms_fee)[0].id !== organizationSmsFees[obj.sms_metered_price_id].id) {
          mutateDataResource("organization_sms_fee", organizationSmsFees[obj.sms_metered_price_id].id);
        }
      });
    },
    [createOrganizationSmsFee, mutateData, mutateDataResource, online, organization.id, organizationSmsFees]
  );

  const skeleton = useCallback(() => <LineSkeleton width="100%" height={38} />, []);

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_DIRTY_VALUES}
      render={({ form, dirty, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;

        return (
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <FormLabel label="Country" />
              <SelectInput
                searchable
                className="select-option"
                onChange={onCountryChange}
                options={telnyxSmsCountries}
                value={telnyxSmsCountriesObj[country]}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="Messaging type" />
              <SuspenceComponent
                hasData
                auth={auth}
                skeleton={skeleton}
                data={values.messaging_type}
                component={() => (
                  <Field
                    name="messaging_type"
                    component={SelectInput}
                    className="select-option"
                    options={smsMeteredPrices}
                    onChange={onMessagingTypeChange}
                  />
                )}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="Fee type" />
              <SuspenceComponent
                hasData
                auth={auth}
                skeleton={skeleton}
                data={values.fee_type}
                component={() => (
                  <Field
                    name="fee_type"
                    options={feeTypes}
                    component={SelectInput}
                    className="select-option"
                    onChange={onFeeTypeChange}
                  />
                )}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="Fee" />
              <SuspenceComponent
                hasData
                auth={auth}
                skeleton={skeleton}
                data={values.fee_type}
                component={() => (
                  <Field
                    name="fee"
                    className="input-text"
                    component={NumberInput}
                    validate={(val) => (val ? undefined : " ")}
                    isInteger={values.fee_type.value === "percentage_markup"}
                    decimalPlaces={values.fee_type.value === "value_markup" ? 4 : undefined}
                  />
                )}
              />
            </div>
            {dirty && (
              <>
                <br />
                <div className="user-info-block input-group is-marginless">
                  <button
                    type="submit"
                    disabled={!online || submitting || hasValidationErrors}
                    className="button is-outlined input-sub-group slide-down"
                  >
                    Save
                  </button>
                </div>
              </>
            )}
          </form>
        );
      }}
    />
  );
};

Messaging.defaultProps = {
  partnerId: undefined
};

Messaging.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getOrganizationSmsFees: PropTypes.func.isRequired,
  createOrganizationSmsFee: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getOrganizationSmsFees,
  createOrganizationSmsFee
})(Messaging);
