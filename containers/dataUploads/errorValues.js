import PropTypes from "prop-types";

import Image from "../../components/image";
import importErrorImage from "../../public/images/import-error.svg";

const ErrorValues = ({ rowNumber, rowErrors }) => {
  const renderErrorValues = () => {
    return Object.keys(rowErrors.columns).map((columnIndex) => {
      return (
        <div className="column-block" key={columnIndex}>
          <div className="column-name">Column - {columnIndex}</div>
          {rowErrors.columns[columnIndex].map((error, index) => {
            return (
              <div className="error-block" key={`${columnIndex}-${index}`}>
                <Image alt="error icon" className="error-icon" src={importErrorImage} />
                <span className="error-type">{error.message}</span>
              </div>
            );
          })}
        </div>
      );
    });
  };

  return (
    <section className="error-row" key={rowNumber}>
      <h6 className="row-number">Row {rowNumber}</h6>
      {rowErrors.error?.message !== undefined && (
        <div className="error-block row-error">
          <Image alt="error icon" className="error-icon" src={importErrorImage} />
          <span className="error-type">{rowErrors.error.message}</span>
        </div>
      )}
      {renderErrorValues()}
    </section>
  );
};

ErrorValues.propTypes = {
  rowNumber: PropTypes.string.isRequired,
  rowErrors: PropTypes.instanceOf(Object).isRequired
};

export default ErrorValues;
