import useAppName from "../../components/hooks/useAppName";

const Description = () => {
  const appName = useAppName();

  return (
    <section className="table-options-wrapper">
      <div className="table-options-group level has-text">
        <div className="level-left filters-section delete-contacts has-text">
          <div className="level-item">
            <p className="filter-text">
              Verified numbers are phone numbers provisioned outside of {`${appName}`} but have been verified for use as
              call displays
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Description;
