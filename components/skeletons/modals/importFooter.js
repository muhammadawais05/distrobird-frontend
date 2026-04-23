import LineSkeleton from "../common/line";

const importFooter = () => {
  return (
    <footer className="relay-modal-footer">
      <div className="button left unset-button-default-style">
        <LineSkeleton width={120} height={25} />
      </div>
      <div className="button unset-button-default-style">
        <LineSkeleton width={120} height={25} />
      </div>
      <div className="button unset-button-default-style">
        <LineSkeleton width={120} height={25} />
      </div>
    </footer>
  );
};

export default importFooter;
