import LineSkeleton from "../common/line";

const Role = () => {
  return (
    <div className="role-content-item">
      <div className="form-wrap">
        <LineSkeleton height={20} width={70} />
        <br />
        <LineSkeleton height={10} width={80} />
      </div>

      <div className="dropdown is-right">
        <div className="dropdown-trigger">
          <LineSkeleton height={5} width={30} />
        </div>
      </div>
    </div>
  );
};

export default Role;
