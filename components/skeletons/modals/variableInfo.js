import LineSkeleton from "../common/line";
import useAppName from "../../hooks/useAppName";

const variableInfo = () => {
  const appName = useAppName();

  return (
    <div className="relay-modal-body form-body">
      <p className="relay-modal-info">Select data type and map columns to continue</p>
      <div className="relay-modal-table">
        <div className="relay-modal-table-row">
          <div className="relay-modal-table-column head">Fields</div>
          <div className="relay-modal-table-column head">{`${appName}`} Fields</div>
          <div className="relay-modal-table-column head">Data Type</div>
          <div className="relay-modal-table-column head">Preview</div>
          <div className="relay-modal-table-column head" />
        </div>

        {Array(4)
          .fill()
          .map((item, index) => (
            <div key={`skeleton-${index}`} className="relay-modal-table-row">
              <div className="relay-modal-table-column">
                <LineSkeleton height={15} />
              </div>

              <div className="relay-modal-table-column input-group">
                <LineSkeleton height={15} />
              </div>

              <div className="relay-modal-table-column input-group">
                <LineSkeleton height={15} />
              </div>
              <div className="relay-modal-table-column input-group">
                <LineSkeleton height={15} />
              </div>

              <div className="relay-modal-table-column">
                <div className="toggle-block">
                  <div className="toggle unset-background-color">
                    <LineSkeleton height={15} />
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default variableInfo;
