import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";

import Image from "../../../components/image";
import { numberWithCommas } from "../../../lib/number";
import Checkbox from "../../../components/inputs/checkbox";
import filtersEmptyImage from "../../../public/images/filters-empty.png";
import buyNumbersEmptyImage from "../../../public/images/buy-numbers-empty.png";
import BuyNumbersSearching from "../../../components/skeletons/numbers/buyNumbersList";

const NumbersList = ({
  free,
  searching,
  selectAll,
  checkedItems,
  numberPayload,
  resetCheckboxes,
  handleSelectAll,
  handleCheckBoxChange
}) => {
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (searching && !searched) setSearched(true);
  }, [searched, searching]);

  const onHandleSelectAll = (e) => handleSelectAll(e, numberPayload.numbers);

  const onHandleCheckBoxChange = (e) => {
    if (free) resetCheckboxes();
    handleCheckBoxChange(e, numberPayload.numbers);
  };

  const renderDisplayImage = () => {
    return searching || searched ? filtersEmptyImage : buyNumbersEmptyImage;
  };

  const renderDisplayText = () => {
    if (searching) return <BuyNumbersSearching />;

    return (
      <div className="buy-numbers-preview">
        <div className="illustration-wrapper">
          <div className="buy-numbers-empty-wrapper">
            <Image
              src={renderDisplayImage()}
              alt="new number search illustration"
              className="number-search-illustration"
            />
            {searched ? (
              <h6 className="number-search-head"> No result found </h6>
            ) : (
              <p>Search for local or international phone numbers</p>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderList = () => {
    let numberObj;
    return numberPayload.numbers.map((num, index) => {
      numberObj = numberPayload.payload[num];
      return (
        <div key={num} className={`relay-modal-table-row ${checkedItems.get(num) ? "selected" : ""}`}>
          <div className="relay-modal-table-column bnm-action">
            <Checkbox
              name={num}
              _index={index}
              onChange={onHandleCheckBoxChange}
              checked={checkedItems.get(num) || selectAll}
            />
          </div>
          <div className="relay-modal-table-column bnm-number">{numberObj.national_format || num}</div>

          <div className="relay-modal-table-column bnm-number-features">{numberObj.features.join(", ")}</div>
          <div className="relay-modal-table-column bnm-number-cost">
            {free ? "Free" : numberWithCommas(numberObj.nrc, "USD", 2)}
          </div>
          <div className="relay-modal-table-column bnm-number-cost">
            {free ? "Free" : numberWithCommas(numberObj.mrc, "USD", 2)}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="buy-numbers-preview-wrapper">
      {numberPayload.numbers.length ? (
        <>
          <p className="number-search-results-info">
            {free ? (
              <>
                Displaying <b>{pluralize("number", numberPayload.numbers.length, true)}</b>. Please select a number you
                like then click on
                <b> Continue</b> to proceed.
              </>
            ) : (
              <>
                Displaying <b>{pluralize("number", numberPayload.numbers.length, true)}</b>. Please select all the
                numbers you would like to buy then click on
                <b> Buy number(s)</b> to proceed to checkout.
              </>
            )}
          </p>
          <div className="buy-numbers-preview">
            <div className="relay-modal-table single-lined">
              <div className="relay-modal-table-row head">
                <div className="relay-modal-table-column bnm-action head">
                  {!free && <Checkbox name="all" checked={selectAll} onChange={onHandleSelectAll} />}
                </div>
                <div className="relay-modal-table-column bnm-number head">Number</div>
                <div className="relay-modal-table-column bnm-number-features head">Features</div>
                <div className="relay-modal-table-column bnm-number-cost head">NRC</div>
                <div className="relay-modal-table-column bnm-number-cost head">MRC</div>
              </div>
              {renderList()}
            </div>
          </div>
        </>
      ) : (
        renderDisplayText()
      )}
    </div>
  );
};

NumbersList.propTypes = {
  searching: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  numberPayload: PropTypes.instanceOf(Object).isRequired
};

export default NumbersList;
