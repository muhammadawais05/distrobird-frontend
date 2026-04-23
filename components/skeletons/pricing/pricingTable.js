import Image from "../../image";
import LineSkeleton from "../common/line";
import curveImage from "../../../public/images/curve.png";
import curve2Image from "../../../public/images/curve-2.png";

const PricingTable = () => {
  return (
    <div>
      <section className="pricing-plan-tabs xtend">
        <div className="tabs is-centered">
          <ul>
            {["tab1", "tab2", "tab3"].map((tab) => (
              <li key={tab} className={tab === "tab2" ? "is-active" : ""}>
                <Image src={curveImage} className="left-curve" alt="" />
                <a>
                  <LineSkeleton height={30} width={100} />
                </a>
                <Image src={curve2Image} className="right-curve" alt="" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <article className="pricing-tab-content xtend is-opened">
        <section className="pricing-table-section has-4 section-wrapper">
          <div className="content-wrapper no-grid">
            <div className="control-container">
              <div>
                <label>
                  <LineSkeleton height={30} width={50} />
                  &nbsp;
                </label>
                <LineSkeleton height={30} width={70} />
              </div>
            </div>
          </div>
          <section className="content-wrapper">
            {["block1", "block2", "block3", "block4"].map((block) => (
              <article key={block} className="pricing-column">
                <header className="pricing-column-header">
                  <p className="pricing-column-info sub-price">
                    <LineSkeleton height={15} width={100} />
                  </p>
                  <h5 className="pricing-column-price section-header">
                    <LineSkeleton height={40} width={130} />
                  </h5>
                  <p className="monthly-billing">
                    <LineSkeleton height={15} width={220} />
                  </p>
                  <p className="best-for">
                    <LineSkeleton height={15} width={220} />
                    <LineSkeleton height={15} width={100} />
                  </p>
                  <LineSkeleton height={40} width={130} />
                </header>
                <section className="pricing-column-body">
                  <ul className="pricing-feature-list">
                    {[
                      "feature1",
                      "feature2",
                      "feature3",
                      "feature4",
                      "feature5",
                      "feature6",
                      "feature7",
                      "feature8",
                      "feature9",
                      "feature10"
                    ].map((feature) => (
                      <li key={feature} className="pricing-feature">
                        <LineSkeleton height={15} width={15} />
                        <p className="pricing-feature-name">
                          <LineSkeleton height={15} width={200} />
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            ))}
          </section>
        </section>
        <section className="features-comparison-section section-wrapper">
          <section className="content-wrapper">
            <section className="features-comparison-accordion">
              <div className="features-comparison-table-trigger">
                <LineSkeleton height={20} width={400} />
              </div>
            </section>
          </section>
        </section>
      </article>
    </div>
  );
};

export default PricingTable;
