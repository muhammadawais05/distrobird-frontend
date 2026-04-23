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
import { capitalize, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../lib/object";
import { feeTypes, feeTypesObj, orgBalanceToUsd, usdToOrgBalance } from "../../../../lib/number";
import getOrganizationMeteredFees from "../../../../actions/organizationMeteredFees/getOrganizationMeteredFees";
import createOrganizationMeteredFee from "../../../../actions/organizationMeteredFees/createOrganizationMeteredFee";

const MeteredFees = ({
  auth,
  online,
  partnerId,
  organization,
  meteredFeeKeys,
  getOrganizationMeteredFees,
  createOrganizationMeteredFee
}) => {
  const finalForm = useRef();
  const [meteredFeeType, setMeteredFeeType] = useState();

  const baseUrl = useMemo(() => {
    const params = {
      keys: meteredFeeKeys,
      organization_id: organization.id
    };
    if (partnerId) params.partner_id = partnerId;
    return stringifyUrlAndParams(getPath("organizationMeteredFeesPath").as, params);
  }, [meteredFeeKeys, organization.id, partnerId]);

  const { data, isValidating, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getOrganizationMeteredFees
  });

  const organizationMeteredFees = useMemo(() => {
    if (isValidating || !data) return undefined;

    const obj = {};
    Object.values(data.organization_metered_fee).forEach((osf) => {
      obj[osf.attributes.metered_price_id] = osf;
    });

    return obj;
  }, [data, isValidating]);

  const meteredPrices = useMemo(() => {
    if (isValidating || !data) return undefined;

    return Object.values(data.metered_price).map(({ attributes: { id, key } }) => ({
      value: id,
      label: capitalize(key.split("_").join(" "))
    }));
  }, [data, isValidating]);

  const onMeteredFeeTypeChange = useCallback(
    (obj) => {
      setMeteredFeeType(obj);
      const { attributes } = organizationMeteredFees[obj.value];

      finalForm.current.change("fee_type", feeTypesObj[attributes.fee_type]);
      finalForm.current.change(
        "fee",
        attributes.fee_type === "percentage_markup" ? attributes.fee : orgBalanceToUsd(attributes.fee)
      );
      finalForm.current.initialize(finalForm.current.getState().values);
    },
    [organizationMeteredFees]
  );

  const onFeeTypeChange = useCallback((obj) => {
    if (finalForm.current.getState().values.fee_type.value !== obj.value) {
      finalForm.current.change("fee_type", obj);
      finalForm.current.change("fee", undefined);
    }
  }, []);

  useEffect(() => {
    if (meteredPrices && !meteredFeeType) {
      onMeteredFeeTypeChange(meteredPrices[0]);
    }
  }, [meteredPrices, onMeteredFeeTypeChange, meteredFeeType]);

  const submit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(submit, values);

      const obj = {
        fee_type: values.fee_type.value,
        organization_id: organization.id,
        metered_price_id: meteredFeeType.value
      };
      obj.fee = obj.fee_type === "percentage_markup" ? values.fee : usdToOrgBalance(values.fee);

      return createOrganizationMeteredFee(obj).then((res) => {
        mutateData(res);
        if (Object.values(res.organization_metered_fee)[0].id !== organizationMeteredFees[obj.metered_price_id].id) {
          mutateDataResource("organization_metered_fee", organizationMeteredFees[obj.metered_price_id].id);
        }
        finalForm.current.initialize(finalForm.current.getState().values);
      });
    },
    [
      online,
      mutateData,
      organization.id,
      mutateDataResource,
      meteredFeeType?.value,
      organizationMeteredFees,
      createOrganizationMeteredFee
    ]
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
              <FormLabel label="Metered fee type" />
              <SuspenceComponent
                hasData
                auth={auth}
                data={meteredFeeType}
                skeleton={skeleton}
                component={() => (
                  <SelectInput
                    value={meteredFeeType}
                    options={meteredPrices}
                    className="select-option"
                    onChange={onMeteredFeeTypeChange}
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

MeteredFees.defaultProps = {
  partnerId: undefined
};

MeteredFees.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getOrganizationMeteredFees: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object).isRequired,
  meteredFeeKeys: PropTypes.instanceOf(Array).isRequired,
  createOrganizationMeteredFee: PropTypes.func.isRequired
};

export default connect(null, {
  getOrganizationMeteredFees,
  createOrganizationMeteredFee
})(MeteredFees);
