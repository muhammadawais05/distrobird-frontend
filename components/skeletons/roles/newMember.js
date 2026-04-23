import LineSkeleton from "../common/line";

const NewMember = () => {
  return (
    <div className="role-content-item">
      <div className="input-group">
        <LineSkeleton height={20} width={120} />
        <div className="input-wrapper">
          <LineSkeleton height={37} width={200} />
          &nbsp; &nbsp; &nbsp;
          <LineSkeleton height={37} width={80} />
        </div>
      </div>
    </div>
  );
};

export default NewMember;
