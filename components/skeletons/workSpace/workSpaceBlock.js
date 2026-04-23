import Skeleton from "react-loading-skeleton";
import chooseWorkSkeletonStyle from "../../css/choose-workspace-skeleton";

const workSpaceBlock = () => {
  return (
    <section className="workspace-block-wrapper">
      {Array(3)
        .fill()
        .map((item, index) => (
          <a key={`skeleton-${index}`} className="workspace-block">
            <figure className="workspace-img-wrapper-skeleton">
              <Skeleton width={40} height={40} />
            </figure>
            <section className="workspace-info">
              <h5 id="6" className="workspace-name">
                <Skeleton width={200} height={14} />
              </h5>
              <p className="workspace-member-count">
                <Skeleton width={104} height={14} />
              </p>
            </section>
            <i className="fas fa-chevron-right workspace-block-icon" />
          </a>
        ))}
      <style jsx>{chooseWorkSkeletonStyle}</style>
    </section>
  );
};

export default workSpaceBlock;
