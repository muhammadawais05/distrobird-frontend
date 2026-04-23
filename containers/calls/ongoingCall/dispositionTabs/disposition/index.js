import PropTypes from "prop-types";
import { useState } from "react";

import Notes from "./notes";
import Purpose from "./purpose";
import Outcome from "./outcome";
import Sentiment from "./sentiment";
import ConnectionStatus from "./connectionStatus";
import AfterCallActions from "./afterCallActions";
import Image from "../../../../../components/image";
import arrowDownImage from "../../../../../public/images/arrow-down.svg";

const Disposition = ({ auth, online, values, formChange, currentCallData, canLogCallSentiment }) => {
  const [expand, setExpand] = useState(true);

  const toggleExpand = () => setExpand(!expand);

  return (
    <>
      {!!currentCallData.callCampaign?.attributes?.playbook_fields?.length && (
        <h4 onClick={toggleExpand}>
          Disposition
          <Image alt="" src={arrowDownImage} />
        </h4>
      )}
      <div className={`dropdown-menu-generic-item${expand ? " active" : ""}`}>
        <ConnectionStatus values={values} formChange={formChange} />
        {!currentCallData.callCampaign && values.connection_status === "yes" ? (
          <Purpose auth={auth} online={online} />
        ) : null}
        {values.connection_status ? (
          <Outcome
            auth={auth}
            online={online}
            values={values}
            formChange={formChange}
            currentCallData={currentCallData}
          />
        ) : null}
        <Notes />
        {canLogCallSentiment && values.connection_status === "yes" && (
          <Sentiment values={values} formChange={formChange} />
        )}
        <AfterCallActions values={values} formChange={formChange} />
      </div>
    </>
  );
};

Disposition.propTypes = {
  online: PropTypes.bool.isRequired,
  formChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  canLogCallSentiment: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default Disposition;
