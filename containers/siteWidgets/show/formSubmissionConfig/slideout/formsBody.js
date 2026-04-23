import PropTypes from "prop-types";
import { FieldArray } from "react-final-form-arrays";

import FormContent from "./formContent";
import Image from "../../../../../components/image";
import closeImage from "../../../../../public/images/close.svg";
import VerticalAccordion from "../../../../../components/verticalAccordion";

const FormSubmissionFormBody = ({
  auth,
  online,
  setInvalid,
  setLoading,
  totalPageForms,
  mergeVariableValues,
  mapVariableAttributes,
  handleDeleteFormSubmissionForm
}) => {
  return (
    <>
      {totalPageForms > 1 && (
        <div className="unlink-template-notification all-round">
          <div className="unlink-msg-wrapper">
            <p>
              You presently have more than one form on this webpage add the necessary <b>html_class</b> to enable proper
              tracking
            </p>
          </div>
        </div>
      )}

      <hr className="settings-divider" />

      <div className="input-group">
        <label className="input-label main">
          <div className="label-text">Configure the forms you want to track</div>
        </label>

        <FieldArray name="forms">
          {({ fields }) =>
            fields.map((field, index) => {
              const formObj = fields.value[index];
              return (
                <>
                  <VerticalAccordion
                    opened
                    title={formObj.name || ""}
                    key={`form-submission_form_${formObj.id}`}
                    removeAccordion={() => (
                      <div
                        className="block-accordion-del"
                        onClick={() => handleDeleteFormSubmissionForm(formObj.id, fields, index)}
                      >
                        <Image src={closeImage} alt="" />
                      </div>
                    )}
                  >
                    <FormContent
                      auth={auth}
                      online={online}
                      formName={field}
                      formObj={formObj}
                      setInvalid={setInvalid}
                      setLoading={setLoading}
                      mergeVariableValues={mergeVariableValues}
                      mapVariableAttributes={mapVariableAttributes}
                    />
                  </VerticalAccordion>
                  {fields.length > index + 1 && <hr className="settings-divider" />}
                </>
              );
            })
          }
        </FieldArray>
      </div>
    </>
  );
};

FormSubmissionFormBody.propTypes = {
  online: PropTypes.bool.isRequired,
  setInvalid: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
  pageUrlPath: PropTypes.string.isRequired,
  siteWidgetUrl: PropTypes.string.isRequired,
  totalPageForms: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleDeleteFormSubmissionForm: PropTypes.func.isRequired,
  mergeVariableValues: PropTypes.instanceOf(Object).isRequired,
  mapVariableAttributes: PropTypes.instanceOf(Object).isRequired
};

export default FormSubmissionFormBody;
