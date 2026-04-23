import PropTypes from "prop-types";
import { connect } from "react-redux";
import arrayMutators from "final-form-arrays";
import { Form, Field } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import FormLabel from "../../../components/formLabel";
import { FORM_WITH_VALUES } from "../../../config/form";
import { useWithSWR } from "../../../components/swr/withSWR";
import TextInput from "../../../components/inputs/textInput";
import SuspenseComponent from "../../../components/suspense";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import SelectField from "../../../components/fields/selectField";
import { parseStbppsForOverrides } from "../../../lib/resourceUtil/admin";
import { dispatchOtherReplay, parse422Errors, stringifyUrlAndParams } from "../../../lib/object";
import getOrganizationSubscriptionTierOverrides from "../../../actions/organizationSubscriptionTierOverrides/getOrganizationSubscriptionTierOverrides";
import updateOrganizationSubscriptionTierOverrides from "../../../actions/organizationSubscriptionTierOverrides/updateOrganizationSubscriptionTierOverrides";
import getSubscriptionTierBillablePlatformProducts from "../../../actions/subscriptionTierBillablePlatformProducts/getSubscriptionTierBillablePlatformProducts";

const params = { type: "for_overrides" };

const Overrides = ({
  auth,
  online,
  partnerId,
  organization,
  getOrganizationSubscriptionTierOverrides,
  getSubscriptionTierBillablePlatformProducts,
  updateOrganizationSubscriptionTierOverrides
}) => {
  const [error, setError] = useState(false);

  const finalForm = useRef();
  const initialValues = useRef({
    overrides: [{ key: { label: "Select permission key", value: null }, value: "" }]
  });

  const baseUrl = useMemo(() => {
    if (auth.user?.attributes?.role === "admin") {
      return getPath("subscriptionTierBillablePlatformProductsPath").as;
    }
    return "";
  }, [auth.user?.attributes?.role]);

  const overridesBaseUrl = useMemo(() => {
    if (auth.user?.attributes?.role === "admin") {
      const obj = { organization_id: organization.id };
      if (partnerId) obj.partner_id = partnerId;
      return stringifyUrlAndParams(getPath("organizationSubscriptionTierOverridesPath").as, obj);
    }
    return "";
  }, [auth.user?.attributes?.role, organization.id, partnerId]);

  const { data } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getSubscriptionTierBillablePlatformProducts
  });

  const { mutateData, data: overridesData } = useWithSWR({
    auth,
    online,
    baseUrl: overridesBaseUrl,
    fetcher: getOrganizationSubscriptionTierOverrides
  });

  const submit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(submit, values);

      const payload = {};
      values.overrides.forEach((pair) => {
        payload[pair.key.value] = pair.value;
      });
      const obj = {
        data: payload,
        stbpp_id: values.stbpp.value,
        organization_id: organization.id
      };
      if (partnerId) obj.partner_id = partnerId;

      return updateOrganizationSubscriptionTierOverrides(obj)
        .then((response) => {
          mutateData(response);
          setTimeout(finalForm.current.reset);
        })
        .catch((err) => {
          return parse422Errors(err, setError);
        });
    },
    [online, mutateData, organization.id, partnerId, updateOrganizationSubscriptionTierOverrides]
  );

  const getPermissionKeys = useCallback(
    (stbppId) => {
      const options = {};
      const stbpp = data.subscription_tier_billable_platform_product[stbppId];
      stbpp.attributes.subscription_tier_billable_platform_product_platform_feature_ids.forEach((stbpfId) => {
        Object.keys(
          data.subscription_tier_billable_platform_product_platform_feature[stbpfId].attributes.permissions
        ).forEach((permission) => {
          options[permission] = { value: permission, label: permission, id: stbpfId };
        });
      });
      return Object.values(options);
    },
    [
      data?.subscription_tier_billable_platform_product,
      data?.subscription_tier_billable_platform_product_platform_feature
    ]
  );

  const overrides = useMemo(() => {
    if (overridesData) {
      const obj = {};
      Object.values(overridesData.organization_subscription_tier_override || {}).forEach((override) => {
        obj[override.attributes.subscription_tier_billable_platform_product_id] = override;
      });
      return obj;
    }
    return undefined;
  }, [overridesData]);

  const getPermissionValue = useCallback(
    (stbppId, stbpfId, key) => {
      return (
        overrides?.[stbppId]?.attributes?.data?.[key] ||
        data.subscription_tier_billable_platform_product_platform_feature[stbpfId].attributes.permissions[key]
      );
    },
    [data?.subscription_tier_billable_platform_product_platform_feature, overrides]
  );

  const validateOverrideValue = useCallback((val) => {
    if (val === "unlimited" || /^[0-9]\d*$/.test(val) || val === "true" || val === "false") return undefined;
    return " ";
  }, []);

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      mutators={{ ...arrayMutators }}
      initialValues={initialValues.current}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <>
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="user-info-block input-group">
              <div className="input-sub-group is-marginless">
                <FormLabel label="Plan allowances by feature" />
                <SuspenseComponent
                  hasData
                  auth={auth}
                  skeleton={() => <></>}
                  data={overridesData && data}
                  component={(compData) => {
                    return (
                      <SelectField
                        clearable
                        name="stbpp"
                        className="input-select"
                        onChange={(option) => {
                          form.change("stbpp", option);
                          form.change("overrides", [
                            { key: { label: "Select permission key", value: null }, value: "" }
                          ]);
                        }}
                        options={parseStbppsForOverrides(compData)}
                      />
                    );
                  }}
                />
              </div>
            </div>
            {values.stbpp?.value && (
              <div className="user-info-block input-group">
                <div className="custom-fields-wrapper input-sub-group is-marginless">
                  <div className="input-sub-group">
                    <p className="filters-section has-text mt-0 mb-3">
                      <i className="fa fa-info-circle has-text-danger" />
                      &nbsp; Value can only be a <b>boolean</b>, <b>integer</b> or <b>{`"unlimited"`}</b>.
                    </p>
                  </div>
                  <FieldArray name="overrides">
                    {({ fields }) => {
                      return (
                        <>
                          {fields.map((field, index) => {
                            return (
                              <div className="input-sub-group" key={field}>
                                <div className="single-line">
                                  <div className="single-line-child">
                                    <label className="input-label">Feature key</label>
                                    <SelectField
                                      clearable
                                      name={`${field}.key`}
                                      className="input-select"
                                      options={getPermissionKeys(values.stbpp.value)}
                                      validate={(val) => (val?.value ? undefined : " ")}
                                      onChange={(option) => {
                                        form.change(`${field}.key`, option);
                                        if (option?.value) {
                                          form.change(
                                            `${field}.value`,
                                            getPermissionValue(values.stbpp.value, option.id, option.value)
                                          );
                                        } else {
                                          form.change(`${field}.value`, undefined);
                                        }
                                      }}
                                    />
                                  </div>
                                  <div className="single-line-child">
                                    <label className="input-label">Value</label>
                                    <Field
                                      component={TextInput}
                                      className="input-text"
                                      name={`${field}.value`}
                                      validate={validateOverrideValue}
                                      onChange={(e) => {
                                        form.change(`${field}.value`, e.target?.value?.trim());
                                      }}
                                    />
                                  </div>
                                </div>
                                <p className="input-desc-text">
                                  {index === values.overrides.length - 1 ? (
                                    <>
                                      <a onClick={() => fields.push({})}>+ Add new key/value pair</a>
                                      {values.overrides.length > 1 ? <>&nbsp;•&nbsp;</> : ""}
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {values.overrides.length > 1 ? (
                                    <a className="is-red" onClick={() => fields.remove(index)}>
                                      Remove key/value pair
                                    </a>
                                  ) : (
                                    ""
                                  )}
                                </p>
                              </div>
                            );
                          })}
                          {online && !hasValidationErrors && (
                            <a
                              className="form-link addition"
                              onClick={() => {
                                if (!submitting) handleSubmit();
                              }}
                            >
                              Save
                            </a>
                          )}
                        </>
                      );
                    }}
                  </FieldArray>
                </div>
              </div>
            )}
          </>
        );
      }}
    />
  );
};

Overrides.defaultProps = {
  partnerId: null
};

Overrides.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired,
  getOrganizationSubscriptionTierOverrides: PropTypes.func.isRequired,
  getSubscriptionTierBillablePlatformProducts: PropTypes.func.isRequired,
  updateOrganizationSubscriptionTierOverrides: PropTypes.func.isRequired
};

export default connect(null, {
  getOrganizationSubscriptionTierOverrides,
  getSubscriptionTierBillablePlatformProducts,
  updateOrganizationSubscriptionTierOverrides
})(Overrides);
