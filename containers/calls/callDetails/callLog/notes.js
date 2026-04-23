import { Field } from "react-final-form";

import TextArea from "../../../../components/inputs/textarea";

const Notes = () => {
  return (
    <div className="input-group">
      <div className="input-group">
        <label className="input-label">Notes</label>
        <Field
          rows={3}
          name="note"
          component={TextArea}
          className="input-textarea"
        />
      </div>
    </div>
  );
};

export default Notes;
