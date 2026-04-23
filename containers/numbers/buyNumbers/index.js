import PropTypes from "prop-types";
import { useRef, useState } from "react";

import BuyNumbersForm from "./form";
import BuyNumbersHeader from "./header";
import QuickSearch from "./quickSearch";
import AdvancedSearch from "./advancedSearch";
import withCheckboxes from "../../hocs/withCheckboxes";

import relayForms from "../../../components/css/relay-forms";

const tabs = ["Quick search", "Advanced search"];

const BuyNumbers = ({
  free,
  auth,
  online,
  selectAll,
  closeModal,
  checkedItems,
  initialValues,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  handleCheckBoxChange
}) => {
  const gateway = useRef();

  const [error, setError] = useState(""); // TODO display
  const [searching, setSearching] = useState(false);

  const [numberPayload, setNumberPayload] = useState({
    numbers: [],
    payload: {}
  });

  const [currentTab, setCurrentTab] = useState(tabs[0]);
  const [orderSubmitting, setOrderSubmitting] = useState(false);

  const resetNumberPayload = () => {
    setNumberPayload({
      numbers: [],
      payload: {}
    });
  };

  const onResponse = (response) => {
    gateway.current = response.gateway;
    setNumberPayload({
      payload: response?.numbers || {},
      numbers: Object.keys(response?.numbers || {})
    });
  };

  const SearchComp = currentTab === "Quick search" ? QuickSearch : AdvancedSearch;

  return (
    <>
      <BuyNumbersHeader tabs={tabs} closeModal={closeModal} currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <SearchComp
        auth={auth}
        free={free}
        online={online}
        onResponse={onResponse}
        setSearching={setSearching}
        orderSubmitting={orderSubmitting}
        resetCheckboxes={resetCheckboxes}
        resetNumberPayload={resetNumberPayload}
      />
      <section className="buy-numbers-body">
        <BuyNumbersForm
          auth={auth}
          free={free}
          online={online}
          setError={setError}
          searching={searching}
          selectAll={selectAll}
          closeModal={closeModal}
          gateway={gateway.current}
          checkedItems={checkedItems}
          numberPayload={numberPayload}
          getCheckedIds={getCheckedIds}
          initialValues={initialValues}
          handleSelectAll={handleSelectAll}
          resetCheckboxes={resetCheckboxes}
          setOrderSubmitting={setOrderSubmitting}
          handleCheckBoxChange={handleCheckBoxChange}
        />
      </section>
      <style jsx>{relayForms}</style>
    </>
  );
};

BuyNumbers.defaultProps = {
  initialValues: {}
};

BuyNumbers.propTypes = {
  free: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  initialValues: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default withCheckboxes(BuyNumbers);
