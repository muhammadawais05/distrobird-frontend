import { useState } from "react";
import { Field } from "react-final-form";

import TextArea from "../../../../../components/inputs/textarea";

const AdditionalNote = () => {
  const [opened, setOpened] = useState(true);

  const toggleOpened = () => setOpened(!opened);

  return (
    <div className="dropdown-menu-background">
      <div
        className={`dropdown-menu-input-container${opened ? " active" : ""}`}
      >
        <div className="dropdown-menu-input-container-header">
          <span>Additional notes</span>
          <i
            aria-hidden="true"
            onClick={toggleOpened}
            className={opened ? "fas fa-angle-down" : "fas fa-angle-up"}
          />
        </div>
        <div className="dropdown-menu-toggle-input-inner-container">
          <Field
            rows={3}
            component={TextArea}
            name="additional_note"
            className="dropdown-control"
          />
        </div>
      </div>
    </div>
  );
};

export default AdditionalNote;
