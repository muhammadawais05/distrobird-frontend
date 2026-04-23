import Skeleton from "react-loading-skeleton";

const Tabs = () => {
  return (
    <section className="guide-tabs-wrapper">
      <h6 className="guide-tabs-header">
        <b>
          <Skeleton height={25} width={300} />
        </b>
      </h6>
      <div className="guide-tabs-container">
        {[0, 1, 2, 3].map(idx => {
          return (
            <div key={`skeleton-${idx}`} className="guide-tab-block">
              <div className="guide-tab-select">
                <div className="guide-tab-inner" />
              </div>
              <div className="guide-tab-details">
                <h6 className="guide-tab-title">
                  <Skeleton height={14} width={100} />
                </h6>
                <Skeleton height={14} width={200} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Tabs;
