import LineSkeleton from "../common/line";

const saveList = () => {
  return (
    <>
      <div className="relay-modal-info progress-wrapper">
        <progress className="progress" value="87" max="100"></progress>
      </div>
      <div className="relay-modal-table">
        <div className="relay-modal-table-row">
          <div className="relay-modal-table-column head">Action</div>
          <div className="relay-modal-table-column head">Name</div>
          <div className="relay-modal-table-column head">List Count</div>
        </div>
        <>
          {Array(4)
            .fill()
            .map((item, index) => {
              return (
                <div
                  key={`skeleton-${index}`}
                  className="relay-modal-table-row"
                >
                  <div className="relay-modal-table-column head">
                    <LineSkeleton height={15} />
                  </div>
                  <div className="relay-modal-table-column head">
                    <LineSkeleton height={15} />
                  </div>
                  <div className="relay-modal-table-column head">
                    <LineSkeleton height={15} />
                  </div>
                </div>
              );
            })}
        </>
      </div>
    </>
  );
};

export default saveList;
