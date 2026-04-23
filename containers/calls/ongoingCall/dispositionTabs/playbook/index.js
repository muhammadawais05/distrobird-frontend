import { useState } from "react";
import { FieldArray } from "react-final-form-arrays";

import PlaybookField from "./playbookField";
import Image from "../../../../../components/image";
import arrowDownImage from "../../../../../public/images/arrow-down.svg";

const Playbook = () => {
  const [expand, setExpand] = useState(true);

  const toggleExpand = () => setExpand(!expand);

  return (
    <div className="dropdown-accordion-item js-tab-container active">
      <h4 onClick={toggleExpand}>
        Playbook
        <Image alt="" src={arrowDownImage} />
      </h4>
      <div className={`dropdown-menu-generic-item${expand ? " active" : ""}`}>
        <FieldArray name="playbook_fields">
          {({ fields }) => (
            <>
              {fields.map((field, index) => {
                const value = fields.value[index];
                if (!value.enabled) return <></>;

                return <PlaybookField key={field} field={field} value={value} />;
              })}
            </>
          )}
        </FieldArray>
        {/* <hr className="settings-divider" />
        <AdditionalNote /> */}
      </div>
    </div>
  );
};

export default Playbook;
