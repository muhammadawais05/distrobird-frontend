import LineSkeleton from "../common/line";

const Permission = () => {
  return (
    <div className="role-permission-block">
      <div className="role-permission-block-body">
        <div className="role-permission-block-head">
          <div className="toggle-block">
            <LineSkeleton height={20} width={30} />
          </div>
          <div className="role-permission-block-head-text">
            <LineSkeleton height={20} width={100} />
          </div>
        </div>
        <div className="role-permission-block-desc">
          <LineSkeleton height={13} width={250} />
          <LineSkeleton height={13} width={70} />
        </div>
      </div>
    </div>
  );
};

export default Permission;
