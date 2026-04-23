import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useRef, useState, useMemo, useCallback } from "react";

import Header from "./header";
import Table from "../../numbers/table";
import getPath from "../../../config/url";
import BuyNumbers from "../../numbers/buyNumbers";
import ActionsBar from "../../numbers/actionsBar";
import DistroModal from "../../../components/modal";
import withCheckboxes from "../../hocs/withCheckboxes";
import BreadCrumb from "../../../components/breadCrumb";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import showNumberGroup from "../../../actions/numberGroups/showNumberGroup";
import { headerHeight, crumbsHeight, filterBaseHeight } from "../../../lib/object";

const RESOURCE_TYPE = "number_group";
const PATHNAME = "showNumberGroupPath";
const FILTER_PAGE = { page: "number_group_show" };

const NumberGroupShow = ({
  auth,
  online,
  selectAll,
  checkedItems,
  getCheckedIds,
  handleSelectAll,
  router: {
    query: { id }
  },
  resetCheckboxes,
  showNumberGroup,
  organizationStat,
  handleCheckBoxChange
}) => {
  const onNumberAdd = useRef();
  const onNumberDelete = useRef();
  const onClearSwrPages = useRef();

  const filterBoxRef = useRef();
  const [filters, setFilters] = useState({});

  const [indexData, setIndexData] = useState({});
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const buyModalInitialValues = useRef(); // NOTE: you could use a state variable too
  const [filterHeight, setFilterHeight] = useState(headerHeight + crumbsHeight + filterBaseHeight);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id && id) return "";

    return getPath(PATHNAME, {
      id,
      organization_id: auth.organization?.id
    }).route;
  }, [auth.organization?.id, id]);

  const toggleBuyModal = useCallback(() => {
    setOpenBuyModal((state) => {
      if (!state) {
        buyModalInitialValues.current = {
          assign_to_entity: "number_group",
          number_group_id: {
            value: indexData.number_group[id].id,
            label: indexData.number_group[id].attributes.name
          }
        };
      }
      return !state;
    });
  }, [id, indexData.number_group]);

  const setActionCallbacks = useCallback(({ onAdd, onDelete, clearSwrPages }) => {
    onNumberAdd.current = onAdd;
    onNumberDelete.current = onDelete;
    onClearSwrPages.current = clearSwrPages;
  }, []);

  // Update filters in page
  const updateFilters = useCallback(
    ({ params, validFilters }) => {
      setFilterHeight(headerHeight + crumbsHeight + filterBoxRef.current.offsetHeight);
      if (validFilters) {
        onClearSwrPages.current(baseUrl, params);
        setFilters(params);
      }
    },
    [baseUrl]
  );

  const renderBuyNumberModal = useCallback(() => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          auth={auth}
          online={online}
          closeModal={toggleBuyModal}
          initialValues={buyModalInitialValues.current}
        />
      </DistroModal>
    );
  }, [auth, online, openBuyModal, toggleBuyModal]);

  const crumbs = useMemo(() => {
    const numberGroup = indexData.number_group?.[id];
    if (!numberGroup || !auth.organization?.attributes?.slug) return undefined;

    return [
      [
        "Number groups",
        getPath("numberGroupsPath", {
          organization_id: auth.organization.attributes.slug
        }).as
      ],
      [numberGroup.attributes.name]
    ];
  }, [auth.organization?.attributes?.slug, id, indexData.number_group]);

  return (
    <>
      {renderBuyNumberModal()}
      <section className="dashboard-wrapper">
        <Header
          auth={auth}
          online={online}
          toggleBuyModal={toggleBuyModal}
          numberGroup={indexData.number_group?.[id]}
        />
        <section className="dashboard-body">
          <div className="table-options-wrapper">
            <BreadCrumb crumbs={crumbs} />
          </div>

          <section className="tab-content-wrapper is-opened">
            <section className="table-options-wrapper" ref={filterBoxRef}>
              <div className="table-options-group level">
                <div className="level-left filters-section transactions">
                  <div className="level-item">
                    <QueryFilter auth={auth} online={online} params={FILTER_PAGE} onChange={updateFilters} />
                  </div>
                </div>
                <div className="level-right">
                  <div className="level-item " />
                </div>
              </div>
            </section>
            <Table
              auth={auth}
              online={online}
              filters={filters}
              baseUrl={baseUrl}
              selectAll={selectAll}
              height={filterHeight}
              setIndexData={setIndexData}
              checkedItems={checkedItems}
              resourceType={RESOURCE_TYPE}
              toggleBuyModal={toggleBuyModal}
              resourceLoader={showNumberGroup}
              resetCheckboxes={resetCheckboxes}
              handleSelectAll={handleSelectAll}
              setActionCallbacks={setActionCallbacks}
              handleCheckBoxChange={handleCheckBoxChange}
            />
          </section>
        </section>

        <ActionsBar
          auth={auth}
          online={online}
          teams={indexData.team}
          members={indexData.member}
          numbers={indexData.number}
          checkedItems={checkedItems}
          resourceType={RESOURCE_TYPE}
          getCheckedIds={getCheckedIds}
          organizationStat={organizationStat}
          numberGroups={indexData.number_group}
          updateNumbersState={onNumberAdd.current}
          removeNumbersFromGroup={onNumberDelete.current}
        />
      </section>
    </>
  );
};

NumberGroupShow.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  showNumberGroup: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(withCheckboxes(connect(null, { showNumberGroup })(NumberGroupShow)));
