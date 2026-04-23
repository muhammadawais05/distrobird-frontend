import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useCallback, useMemo } from "react";

import Table from "./table";
import ActionsBar from "./actionsBar";
import getPath from "../../config/url";
import withCheckboxes from "../hocs/withCheckboxes";
import { checkMemberCan } from "../common/can/member";
import getNumbers from "../../actions/numbers/getNumbers";
import { READ_NUMBERS } from "../../config/ability/constants";
import QueryFilter from "../../components/queryBuilder/queryFilter";
import { headerHeight, filterBaseHeight, tabsHeight } from "../../lib/object";

const PATHNAME = "numbersPath";
const RESOURCE_TYPE = "number";
const FILTER_PAGE = { page: "numbers_index" };

const VIEW_ACTIONS = [READ_NUMBERS];

const NumbersList = ({
  auth,
  type,
  online,
  selectAll,
  getNumbers,
  checkedItems,
  getCheckedIds,
  toggleBuyModal,
  handleSelectAll,
  resetCheckboxes,
  organizationStat,
  handleCheckBoxChange
}) => {
  const onNumberAdd = useRef();
  const onNumberDelete = useRef();
  const onClearSwrPages = useRef();

  const filterBoxRef = useRef();
  const [params, setParams] = useState({ type });

  const [indexData, setIndexData] = useState({});

  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tabsHeight);

  const canViewNumbers = useMemo(() => checkMemberCan({ auth, actions: VIEW_ACTIONS }), [auth]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canViewNumbers) return "";

    return getPath(PATHNAME, {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id, canViewNumbers]);

  const setActionCallbacks = useCallback(({ onAdd, onDelete, clearSwrPages }) => {
    onNumberAdd.current = onAdd;
    onNumberDelete.current = onDelete;
    onClearSwrPages.current = clearSwrPages; // for filters
  }, []);

  // Update filters in page
  const updateFilters = useCallback(
    ({ filterParams, validFilters }) => {
      setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight);
      if (validFilters) {
        onClearSwrPages.current(baseUrl, filterParams);
        setParams(filterParams);
      }
    },
    [baseUrl]
  );

  return (
    <>
      <section className="table-options-wrapper" ref={filterBoxRef}>
        <div className="table-options-group level">
          <div className="level-left filters-section transactions">
            <div className="level-item">
              <QueryFilter auth={auth} online={online} params={FILTER_PAGE} onChange={updateFilters} />
            </div>
          </div>
          <div className="level-right">
            <div className="level-item" />
          </div>
        </div>
      </section>
      <Table
        auth={auth}
        online={online}
        params={params}
        baseUrl={baseUrl}
        selectAll={selectAll}
        height={filterHeight}
        setIndexData={setIndexData}
        resourceLoader={getNumbers}
        checkedItems={checkedItems}
        resourceType={RESOURCE_TYPE}
        canViewNumbers={canViewNumbers}
        toggleBuyModal={toggleBuyModal}
        resetCheckboxes={resetCheckboxes}
        handleSelectAll={handleSelectAll}
        setActionCallbacks={setActionCallbacks}
        handleCheckBoxChange={handleCheckBoxChange}
      />
      <ActionsBar
        auth={auth}
        online={online}
        teams={indexData.team}
        members={indexData.member}
        numbers={indexData.number}
        checkedItems={checkedItems}
        resourceType={RESOURCE_TYPE}
        getCheckedIds={getCheckedIds}
        resetCheckboxes={resetCheckboxes}
        organizationStat={organizationStat}
        numberGroups={indexData.number_group}
        updateNumbersState={onNumberAdd.current}
        removeNumbersFromGroup={onNumberDelete.current}
      />
    </>
  );
};

NumbersList.defaultProps = { type: "" };

NumbersList.propTypes = {
  type: PropTypes.string,
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getNumbers: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  toggleBuyModal: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(connect(null, { getNumbers })(NumbersList));
