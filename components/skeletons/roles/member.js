import LineSkeleton from "../common/line";

const Member = () => {
  return (
    <div className="role-content-item-link">
      <div>
        <div className="role-avatar-container">
          <LineSkeleton height={26} width={25} />
          <div className="list-accordion-info">
            <LineSkeleton height={20} width={100} />
          </div>
        </div>
      </div>
      <LineSkeleton height={25} width={20} />
    </div>
  );
};

export default Member;
