import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import AttrsSelector from "../../../containers/people/attrsSelector";

const usePeopleAttrs = ({ auth, online, data }) => {
  const [attrsToDisplay, setAttrsToDisplay] = useState([]);
  const [resourceFilters, setResourceFilters] = useState([]);
  const [peopleMergeVariablesByDataKey, setPeopleMergeVariablesByDataKey] = useState({});

  const generateCustomAttrsData = useCallback(
    (attrs) => {
      return attrsToDisplay.map((attr) => {
        let str = "-";
        // if person object has attribute and attribute is still available
        if (attrs[attr] && peopleMergeVariablesByDataKey[attr]) {
          str = peopleMergeVariablesByDataKey[attr].attributes.data_type;
          str = data === "Date" ? dayjs.unix(attrs[attr]).format("YYYY/MM/DD") : attrs[attr];
        }
        return (
          <div className="table-cell" key={attr}>
            {str}
          </div>
        );
      });
    },
    [attrsToDisplay, data, peopleMergeVariablesByDataKey]
  );

  const renderAttrSelector = useCallback(
    () => (
      <AttrsSelector
        auth={auth}
        online={online}
        setAttrsToDisplay={setAttrsToDisplay}
        setResourceFilters={setResourceFilters}
        setPeopleMergeVariablesByDataKey={setPeopleMergeVariablesByDataKey}
      />
    ),
    [auth, online]
  );

  return {
    attrsToDisplay,
    resourceFilters,
    setAttrsToDisplay,
    setResourceFilters,
    renderAttrSelector,
    generateCustomAttrsData,
    peopleMergeVariablesByDataKey,
    setPeopleMergeVariablesByDataKey
  };
};

usePeopleAttrs.propTypes = {
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object).isRequired
};

export default usePeopleAttrs;
