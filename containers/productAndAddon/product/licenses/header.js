const LicensesHeader = () => {
  return (
    <div className="table-header">
      <div className="table-row">
        <div className="table-cell">S/N</div>
        <div className="table-cell is-long">Assigned to</div>
        <div className="table-cell">Date purchased</div>
        <div className="table-cell">Date assigned</div>
        <div className="table-cell">Action</div>
      </div>
    </div>
  );
};

LicensesHeader.propTypes = {};

export default LicensesHeader;
