import PropTypes from "prop-types";

import { formatTableDateTime } from "../../../../../../../lib/dateUtil";
import VerticalAccordion from "../../../../../../../components/verticalAccordion";

const FormSubmission = ({ id, data }) => {
  const { attributes } = data.form_submission[id];
  const title = formatTableDateTime(attributes.created_at, "ddd, D MMMM YYYY");
  const formName = data.form_submission_form[attributes.form_submission_form_id]?.attributes?.name;

  return (
    <VerticalAccordion title={title}>
      <div className="block-accordion-content">
        <p className="block-accordion-info">
          Form name: <span className="user-info">{formName}</span>
        </p>

        <div className="block-accordion-timeline">
          {Object.entries(attributes.data).map(([field, value]) => (
            <div key={field}>
              <p className="block-accordion-info has-caps">
                <b>{field}</b>
              </p>
              <p className="block-accordion-info">
                <span>{value}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </VerticalAccordion>
  );
};

FormSubmission.propTypes = {
  id: PropTypes.string.isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default FormSubmission;
