import Image from "../../image";
import LineSkeleton from "../common/line";
import counterSubImage from "../../../public/images/counter-sub.svg";
import counterAddImage from "../../../public/images/counter-add.svg";

const LeftSideCalculator = () => (
  <div className="price-calc-wrapper-left">
    <h3>Get a price estimate</h3>
    <div className="price-calc-wrapper-item">
      <span className="price-calc-wrapper-item-title">Choose products</span>
      <div className="label-main-container">
        {["product1", "product2", "product3"].map((product) => (
          <label key={product} className="input-label-as-container">
            <div className="custom-check" />
            <span>
              <LineSkeleton height={15} width={100} />
            </span>
          </label>
        ))}
      </div>
    </div>
    <div className="price-calc-wrapper-item">
      <span className="price-calc-wrapper-item-title">Select plans</span>
      <div className="price-calc-input-wrapper-item">
        <div className="settings-input-group">
          {["productTier1", "productTier2", "productTier3"].map((tier) => (
            <div key={tier} className="settings-input-item">
              <label>
                <LineSkeleton height={15} width={100} />
              </label>
              <LineSkeleton height={35} width="100%" />
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="price-calc-wrapper-item">
      <span className="price-calc-wrapper-item-title">Specify no. of users</span>
      <div className="price-calc-input-wrapper-item">
        <div className="settings-input-group">
          {["licenses1", "licenses2", "licenses3"].map((licenses) => (
            <div key={licenses} className="settings-input-item">
              <label>
                <LineSkeleton height={15} width={100} />
              </label>
              <div className="counter-input-group">
                <div className="counter-action">
                  <Image src={counterSubImage} alt="counter reduce action icon" />
                </div>
                <div className="counter-input">
                  <LineSkeleton height={35} width="100%" />
                </div>
                <div className="counter-action">
                  <Image src={counterAddImage} alt="counter add action icon" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="price-calc-wrapper-item">
      <span className="price-calc-wrapper-item-title">SMS &amp; Voice usage</span>
      <div className="price-calc-input-wrapper-item">
        <div className="settings-input-group">
          <div className="settings-input-item is-fullwidth">
            <div className="calc-input-group">
              <label>
                <LineSkeleton height={12} width={500} />
              </label>
              <br />
              <div className="calc-external-val">
                <small>
                  <LineSkeleton height={15} width={150} />
                </small>
              </div>
              <div className="calc-progress">
                <LineSkeleton height={10} width="100%" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
      <div className="price-calc-input-wrapper-item">
        <div className="settings-input-group">
          <div className="settings-input-item is-fullwidth">
            <div className="calc-input-group">
              <label>
                <LineSkeleton height={12} width={500} />
              </label>
              <br />
              <div className="calc-external-val">
                <small>
                  <LineSkeleton height={15} width={150} />
                </small>
              </div>
              <div className="calc-progress">
                <LineSkeleton height={10} width="100%" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default LeftSideCalculator;
