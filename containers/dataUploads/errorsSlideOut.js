import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import { Virtuoso } from "react-virtuoso";

import ErrorValues from "./errorValues";
import Image from "../../components/image";
import { isEnterKeyEvent } from "../../lib/object";
import importErrorImage from "../../public/images/import-error.svg";

let counter = 0;
const listHeight = 500; // List component needs this because of prop validation
const listWidth = "100%";
const heightStyle = {
  height: "100vh",
  paddingBottom: "5.6rem"
}; // CSS override of the height

const makeRowHeights = (data, rows) => {
  return rows.map((row) => {
    counter = 0;

    counter += 24 + 18 + 16; // for row_number div height + margin

    // for row error
    if (data[row].error?.message) counter += 18 + 16;

    // Column error might not exists though row error might exists
    Object.keys(data[row].columns || {}).forEach((column) => {
      counter += 17 + 8; // for column_name div height + margin bottom
      counter += 18 * data[row].columns[column].length; // for error block
    });
    counter += 16; // margin bottom for column_block
    counter += 48; // for padding top/bottom of error_row
    return counter;
  });
};

const ErrorSlideOut = ({ onClose, dataUpload }) => {
  const {
    attributes: { header_error: headerError, row_errors: rowErrors }
  } = dataUpload;

  const [errorRows] = useState(() => Object.keys(rowErrors));
  const [rowHeights] = useState(() => makeRowHeights(rowErrors, errorRows));
  const itemsCount = errorRows.length;

  const getItemSize = useCallback((index) => rowHeights[index], [rowHeights]);

  const errorRow = useCallback(
    (index) => <ErrorValues rowNumber={errorRows[index]} rowErrors={rowErrors[errorRows[index]]} />,
    [errorRows, rowErrors]
  );

  const onEnter = (e) => isEnterKeyEvent(e) && onClose();

  return (
    <>
      <header className="slideout-header level">
        <div className="level-left">
          <div className="level-item tasks-title">Import Errors</div>
        </div>
        <div tabIndex={0} role="button" onClick={onClose} onKeyUp={onEnter} className="level-right header-action">
          <div className="close-button" />
        </div>
      </header>
      {headerError && (
        <section className="error-row">
          <h6 className="row-number">File Error</h6>
          <div className="error-block row-error">
            <Image alt="error icon" className="error-icon" src={importErrorImage} />
            <span className="error-type">{headerError}</span>
          </div>
        </section>
      )}
      <section className="slideout-body ">
        <Virtuoso
          width={listWidth}
          style={heightStyle}
          height={listHeight}
          itemSize={getItemSize}
          itemContent={errorRow}
          totalCount={itemsCount}
        />
      </section>
    </>
  );
};

ErrorSlideOut.defaultProps = {
  dataUpload: undefined
};

ErrorSlideOut.propTypes = {
  onClose: PropTypes.func.isRequired,
  dataUpload: PropTypes.instanceOf(Object)
};

export default ErrorSlideOut;
