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
import { orgBalanceToUsd, usdToOrgBalance } from "../../../../lib/number";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import { telnyxCallCountries, telnyxCallCountriesObj } from "../../../../config/countries";
import { capitalize, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../lib/object";
import getOrganizationNumberFees from "../../../../actions/organizationNumberfees/getOrganizationNumberFees";
import createOrganizationNumberFee from "../../../../actions/organizationNumberfees/createOrganizationNumberFee";

const Numbers = ({ auth, online, partnerId, organization, getOrganizationNumberFees, createOrganizationNumberFee }) => {
  const finalForm = useRef();
  const [country, setCountry] = useState(telnyxCallCountries[0].value);

  const baseUrl = useMemo(() => {
    if (!country) return "";

    const params = { country, organization_id: organization.id };
    if (partnerId) params.partner_id = partnerId;
    return stringifyUrlAndParams(getPath("organizationNumberFeesPath").as, params);
  }, [country, organization.id, partnerId]);

  const { data, isValidating, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getOrganizationNumberFees
  });

  const onCountryChange = useCallback(({ value }) => {
    setCountry(value);
  }, []);

  const organizationNumberFees = useMemo(() => {
    if (isValidating || !data) return undefined;

    const obj = {};
    Object.values(data.organization_number_fee).forEach((osf) => {
      obj[osf.attributes.number_metered_price_id] = osf;
    });

    return obj;
  }, [data, isValidating]);

  const numberMeteredPrices = useMemo(() => {
    if (isValidating || !data) return undefined;

    return Object.values(data.number_metered_price).map(({ attributes: { id, number_type: numberType } }) => ({
      value: id,
      label: capitalize(numberType.split("_").join(" "))
    }));
  }, [data, isValidating]);

  const onNumberTypeChange = useCallback(
    (obj) => {
      finalForm.current.change("number_type", obj);
      const { attributes } = organizationNumberFees[obj.value];

      finalForm.current.change("nrc", orgBalanceToUsd(attributes.nrc));
      finalForm.current.change("mrc", orgBalanceToUsd(attributes.mrc));
    },
    [organizationNumberFees]
  );

  useEffect(() => {
    if (numberMeteredPrices) {
      onNumberTypeChange(numberMeteredPrices[0]);
      finalForm.current.initialize(finalForm.current.getState().values);
    } else {
      finalForm.current.change("nrc", undefined);
      finalForm.current.change("mrc", undefined);
      finalForm.current.change("number_type", undefined);
    }
  }, [onNumberTypeChange, numberMeteredPrices]);

  const submit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(submit, values);

      const obj = {
        nrc: usdToOrgBalance(values.nrc),
        mrc: usdToOrgBalance(values.mrc),
        organization_id: organization.id,
        number_metered_price_id: values.number_type.value
      };

      return createOrganizationNumberFee(obj).then((res) => {
        mutateData(res);
        if (
          Object.values(res.organization_number_fee)[0].id !== organizationNumberFees[obj.number_metered_price_id].id
        ) {
          mutateDataResource("organization_number_fee", organizationNumberFees[obj.number_metered_price_id].id);
        }
      });
    },
    [createOrganizationNumberFee, mutateData, mutateDataResource, online, organization.id, organizationNumberFees]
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
                options={telnyxCallCountries}
                value={telnyxCallCountriesObj[country]}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="Number type" />
              <SuspenceComponent
                hasData
                auth={auth}
                skeleton={skeleton}
                data={values.number_type}
                component={() => (
                  <Field
                    name="number_type"
                    component={SelectInput}
                    className="select-option"
                    options={numberMeteredPrices}
                    onChange={onNumberTypeChange}
                  />
                )}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="NRC" />
              <SuspenceComponent
                hasData
                auth={auth}
                data={values.nrc}
                skeleton={skeleton}
                component={() => (
                  <Field
                    name="nrc"
                    decimalPlaces={2}
                    className="input-text"
                    component={NumberInput}
                    validate={(val) => (val ? undefined : " ")}
                  />
                )}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="MRC" />
              <SuspenceComponent
                hasData
                auth={auth}
                data={values.mrc}
                skeleton={skeleton}
                component={() => (
                  <Field
                    name="mrc"
                    decimalPlaces={2}
                    className="input-text"
                    component={NumberInput}
                    validate={(val) => (val ? undefined : " ")}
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

Numbers.defaultProps = {
  partnerId: undefined
};

Numbers.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getOrganizationNumberFees: PropTypes.func.isRequired,
  createOrganizationNumberFee: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getOrganizationNumberFees,
  createOrganizationNumberFee
})(Numbers);
