import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useEffect } from "react";
import { Field, FormSpy } from "react-final-form";

import getPath from "../../../../config/url";
import { countries } from "../../../../config/countries";
import { required } from "../../../../lib/resourceUtil/auth";
import OrganizationSearch from "../../../organizations/search";
import TextInput from "../../../../components/inputs/textInput";
import showPartner from "../../../../actions/partners/showPartner";
import destroyLogo from "../../../../actions/partners/destroyLogo";
import SelectField from "../../../../components/fields/selectField";
import renderDropzoneInput from "../../../../components/inputs/file/import";
import { stringifyUrlAndParams, urlValidator } from "../../../../lib/object";
import ColorThemePicker from "../../../../components/fields/colorThemePicker";
import { partnerTypeOptions, partnerTypeOptionsObject } from "../../../../lib/resourceUtil/partners";

const defaultColorValues = {
  primary_color: "#2561EA",
  btn_text_color: "#FFFFFF",
  hover_bg_color: "#007AF5",
  hover_text_color: "#FFFFFF"
};

const acceptedFiles = { "image/png": [] };

const PartnerCompanyInformationTab = ({ form, online, partner, removeLogo, destroyLogo, showPartner }) => {
  useEffect(() => {
    if (!online) return;

    if (partner?.attributes.partner_type === "white_label") {
      const { values } = form.getState();
      if (values.organization) return;

      const url = stringifyUrlAndParams(
        getPath("adminPartnerShowPath", {
          id: partner.id
        }).as,
        { type: "for_white_label_organization" }
      );
      showPartner(url).then(({ organization }) => {
        if (organization) {
          const {
            attributes: { id, name }
          } = Object.values(organization)[0];
          form.change("organization", { id, name });
        }
      });
    }
  }, [partner, online, showPartner, form]); // todo check that this won't make the effect rerun after showPartner returns .. maybe check if organization is blank in form in the if condition

  const validateSelect = (val) => (val?.value ? undefined : "This is a required field");

  const validateLogo = (val) => (val?.length ? undefined : "Select a logo");

  const destroyCompanyLogo = () => {
    if (!online) return;

    destroyLogo(partner.id).then(removeLogo);
  };

  return (
    <>
      <div className="input-group">
        <label className="input-label" htmlFor="partner-company-name">
          <div className="label-text">Company name</div>
        </label>
        <Field
          name="name"
          type="text"
          validate={required}
          component={TextInput}
          className="input-text"
          id="partner-company-name"
        />
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="partner-industry">
          <div className="label-text">Industry</div>
        </label>
        <Field
          type="text"
          name="industry"
          validate={required}
          id="partner-industry"
          component={TextInput}
          className="input-text"
        />
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="org-country">
          <div className="label-text">Company location</div>
        </label>
        <SelectField name="country" options={countries} validate={validateSelect} />
        <div className="single-line">
          <Field
            type="text"
            name="city"
            id="org-city"
            placeholder="City"
            validate={required}
            component={TextInput}
            className="input-text"
          />
          <Field
            type="text"
            name="state"
            id="org-state"
            validate={required}
            component={TextInput}
            className="input-text"
            placeholder="State/Province"
          />
        </div>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="partner-industry">
          <div className="label-text">Partner type</div>
        </label>
        <SelectField name="partner_type" validate={validateSelect} options={partnerTypeOptions} />
      </div>

      <FormSpy subscription={{ values: true }}>
        {({ values }) => {
          const primaryColor = values?.primary_color || defaultColorValues.primary_color;
          const btnTextColor = values?.btn_text_color || defaultColorValues.btn_text_color;
          const hoverBgColor = values?.hover_bg_color || defaultColorValues.hover_bg_color;
          const hoverTextColor = values?.hover_text_color || defaultColorValues.hover_text_color;

          return (
            <>
              {values.partner_type?.value === partnerTypeOptionsObject.white_label.value && (
                <>
                  <div className="input-group">
                    <label className="input-label" htmlFor="organization">
                      <div className="label-text">Organization</div>
                    </label>
                    <OrganizationSearch
                      online={online}
                      name="organization"
                      type="for_white_label_partner"
                      handleOptionSelect={(option) => form.change("organization", option)}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="partner-custom-domain">
                      <div className="label-text">App Url</div>
                    </label>
                    <Field
                      type="text"
                      name="app_url"
                      component={TextInput}
                      className="input-text"
                      validate={(value) => (value && urlValidator(value) ? undefined : "Enter a valid url")}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="partner-custom-domain">
                      <div className="label-text">Api Url</div>
                    </label>
                    <Field
                      type="text"
                      name="api_url"
                      component={TextInput}
                      className="input-text"
                      validate={(value) => (value && urlValidator(value) ? undefined : "Enter a valid url")}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="partner-logo">
                      <div className="label-text">Company logo</div>
                    </label>
                    <Field
                      name="logo"
                      zoneName="logo"
                      maxSize={500000}
                      id="partner-logo"
                      files={values.logo}
                      accept={acceptedFiles}
                      className="file-input"
                      validate={validateLogo}
                      component={renderDropzoneInput}
                      removeExistingFile={destroyCompanyLogo}
                      existingFiles={partner?.attributes?.image}
                      getFileTypeError={() => "Please select a valid image"}
                      onChange={(_previousFiles, newFiles) => form.change("logo", newFiles)}
                    />
                  </div>

                  <div className="input-group">
                    <ColorThemePicker
                      form={form}
                      label="Primary Color"
                      itemName="primary_color"
                      colorValue={primaryColor}
                    />
                  </div>
                  <div className="input-group">
                    <ColorThemePicker
                      form={form}
                      label="Button Text Color"
                      itemName="btn_text_color"
                      colorValue={btnTextColor}
                    />
                  </div>
                  <div className="input-group">
                    <ColorThemePicker
                      form={form}
                      label="Hover Background Color"
                      itemName="hover_bg_color"
                      colorValue={hoverBgColor}
                    />
                  </div>
                  <div className="input-group">
                    <ColorThemePicker
                      form={form}
                      label="Hover Text Color"
                      itemName="hover_text_color"
                      colorValue={hoverTextColor}
                    />
                  </div>
                  <div className="input-group">
                    <button className="button" id="admin-theme-preview-button" type="button">
                      Preview
                    </button>
                    <style jsx>{`
                      #admin-theme-preview-button {
                        color: ${btnTextColor};
                        background-color: ${primaryColor};
                      }
                      #admin-theme-preview-button:hover {
                        color: ${hoverTextColor};
                        background-color: ${hoverBgColor};
                      }
                    `}</style>
                  </div>
                </>
              )}
            </>
          );
        }}
      </FormSpy>
    </>
  );
};

PartnerCompanyInformationTab.defaultProps = {
  partner: undefined
};

PartnerCompanyInformationTab.propTypes = {
  online: PropTypes.bool.isRequired,
  removeLogo: PropTypes.func.isRequired,
  showPartner: PropTypes.func.isRequired,
  partner: PropTypes.objectOf(PropTypes.any),
  form: PropTypes.objectOf(PropTypes.any).isRequired
};

export default connect(null, { destroyLogo, showPartner })(PartnerCompanyInformationTab);
