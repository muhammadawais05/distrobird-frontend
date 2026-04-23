import LineSkeleton from "../common/line";

const BuyNumbersSearching = () => {
  return (
    <>
      <p className="number-search-results-info">
        <LineSkeleton height={15} width={500} />
        <LineSkeleton height={15} width={500} />
      </p>
      <br />
      <div className="relay-modal-table single-lined">
        <div className="relay-modal-table-row head">
          <div className="relay-modal-table-column bnm-action head">
            <input type="checkbox" />
          </div>
          <div className="relay-modal-table-column bnm-number head">Number</div>

          <div className="relay-modal-table-column bnm-number-features head">Features</div>
          <div className="relay-modal-table-column bnm-number-cost head">NRC</div>
          <div className="relay-modal-table-column bnm-number-cost head">MRC</div>
        </div>
        {Array(5)
          .fill()
          .map((_, index) => {
            return (
              <div key={index} className="relay-modal-table-row">
                <div className="relay-modal-table-column bnm-action">
                  <LineSkeleton height={20} width={40} />
                </div>
                <div className="relay-modal-table-column bnm-number">
                  <LineSkeleton height={20} width={90} />
                </div>

                <div className="relay-modal-table-column bnm-number-features">
                  <LineSkeleton height={20} width={90} />
                </div>
                <div className="relay-modal-table-column bnm-number-cost">
                  <LineSkeleton height={20} width={90} />
                </div>
                <div className="relay-modal-table-column bnm-number-cost">
                  <LineSkeleton height={20} width={90} />
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
};

export default BuyNumbersSearching;
