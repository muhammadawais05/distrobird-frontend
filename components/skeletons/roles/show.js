import LineSkeleton from "../common/line";

const create = () => {
  return (
    <div className="choose-group-segment-modal relay-modal">
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Create Role</div>
      </header>
      <div className="relay-modal-body form-body">
        <div className="input-group">
          <label className="input-label" htmlFor="role-name">
            <div className="label-text">Role Name</div>
          </label>
          <LineSkeleton height={25} />
        </div>
        <div className="role-permission-label">Permissions</div>
        {Array(2)
          .fill()
          .map((item, index) => (
            <div className="role-permission-block" key={`skeleton-${index}`}>
              <div className="role-permission-block-body">
                <div className="role-permission-block-head">
                  <div className="toggle-block">
                    <div className="toggle unset-background-color">
                      <LineSkeleton height={15} />
                    </div>
                  </div>
                  <div className="role-permission-block-head-text">
                    <LineSkeleton width={250} height={15} />
                  </div>
                </div>
                <div className="role-permission-block-desc">
                  <LineSkeleton width={300} height={15} />
                </div>
              </div>
              <div className="role-permission-select-wrapper">
                {Array(4)
                  .fill()
                  .map((item, count) => (
                    <div
                      className="checkbox-group"
                      key={`skeleton-${index}-${count}`}
                    >
                      <LineSkeleton width={300} height={15} />
                    </div>
                  ))}
              </div>
            </div>
          ))}
      </div>
      <footer className="relay-modal-footer">
        <LineSkeleton with={100} height={35} />
        <LineSkeleton with={100} height={55} />
      </footer>
    </div>
  );
};

export default create;
