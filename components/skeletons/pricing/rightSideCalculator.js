import LineSkeleton from "../common/line";

const RightSideCalculator = () => (
  <div className="price-calc-wrapper-right">
    <div className="calc-result-container">
      <div className="calc-block-section">
        <h3 className="calc-title smallest center">
          <LineSkeleton height={15} width={100} />
        </h3>
        <div className="calc-block-item-wrapper">
          <span className="calc-block-item-title">Subscriptions</span>
          <div className="calc-block-item-flex">
            <div>
              <h3>
                <LineSkeleton height={15} width={100} />
              </h3>
              <span>
                <LineSkeleton height={15} width={150} />
              </span>
            </div>
            <span className="calc-block-item-price">
              <LineSkeleton height={15} width={60} />
            </span>
          </div>
        </div>
        <div className="calc-block-item-wrapper">
          <span className="calc-block-item-title">Usage</span>
          <div className="calc-block-item-flex">
            <div>
              <h3>
                <LineSkeleton height={15} width={100} />
              </h3>
              <span>
                <LineSkeleton height={15} width={150} />
              </span>
            </div>
            <span className="calc-block-item-price">
              <LineSkeleton height={15} width={60} />
            </span>
          </div>
          <div className="calc-block-item-flex">
            <div>
              <h3>
                <LineSkeleton height={15} width={100} />
              </h3>
              <span>
                <LineSkeleton height={15} width={150} />
              </span>
            </div>
            <span className="calc-block-item-price">
              <LineSkeleton height={15} width={60} />
            </span>
          </div>
        </div>
      </div>
      <div className="calc-block-info">
        <p>
          <LineSkeleton height={15} width={70} />
        </p>
        <span>
          <LineSkeleton height={30} width={100} />
        </span>
      </div>

      <LineSkeleton height={40} width="100%" />
    </div>
  </div>
);

export default RightSideCalculator;
