import { Fragment } from "react";
import { FieldArray } from "react-final-form-arrays";

import ShowField from "../../../../components/customFormFields/show";

const Playbook = () => {
  return (
    <div className="call-log-card">
      <div className="call-log-card-header">
        <div className="">
          <b>Playbook</b>
        </div>
      </div>
      <div className="call-log-card-body">
        <FieldArray name="playbook_fields">
          {({ fields }) => (
            <>
              {fields.map((field, index) => {
                const value = fields.value[index];
                if (!value.enabled) return null;

                return (
                  <Fragment key={`${field}.answer`}>
                    <div className="call-log-block">
                      <div className="input-group">
                        <ShowField field={field} value={value} />
                      </div>
                    </div>
                    {index !== fields.length - 1 && <br />}
                  </Fragment>
                );
              })}
            </>
          )}
        </FieldArray>
      </div>
    </div>
  );
};

export default Playbook;
