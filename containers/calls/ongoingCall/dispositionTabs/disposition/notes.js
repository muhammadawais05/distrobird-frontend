import { Field } from "react-final-form";

import TextArea from "../../../../../components/inputs/textarea";

const Notes = () => {
  return (
    <div className="dropdown-menu-background">
      <div className="dropdown-menu-generic-header-container">
        <h6 className="dropdown-menu-generic-header">Notes</h6>
      </div>
      <div className="dropdown-menu-script-inner">
        <div className="dropdown-menu-toggle-input-inner-container">
          <Field rows={3} name="note" component={TextArea} className="dropdown-control" />
        </div>
      </div>
    </div>
  );
};

Notes.propTypes = {};

export default Notes;
