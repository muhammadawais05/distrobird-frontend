import { useRef } from "react";

import Image from "../../image";
import SlickCarousel from "../../slickCarousel";
import zohoImage from "../../../public/images/zoho.png";
import zapierImage from "../../../public/images/zapier.png";
import stripeImage from "../../../public/images/Stripe.svg";
import googleImage from "../../../public/images/google.png";
import telnyxImage from "../../../public/images/telnyx.svg";
import twilioImage from "../../../public/images/twilio.png";
import shopifyImage from "../../../public/images/shopify.png";
import outlookImage from "../../../public/images/outlook.png";
import exchangeImage from "../../../public/images/exchange.png";
import clearbitImage from "../../../public/images/clearbit.png";
import arrowLeftImage from "../../../public/images/arrow-left.svg";
import salesforceImage from "../../../public/images/salesforce.svg";
import arrowRightImage from "../../../public/images/arrow-right.svg";
import monkeyLearnImage from "../../../public/images/monkeylearn.png";

const Integrations = () => {
  const sliderRef = useRef();

  const handleLeft = () => sliderRef.current.slickPrev();
  const handleRight = () => sliderRef.current.slickNext();

  return (
    <section className="section-wrapper integrations-section">
      <section className="content-wrapper">
        <div className="integrations-content">
          <div>
            <h5 className="integrations-heading">Plays well with others</h5>
            <p className="integrations-text-content">
              Our growing list of integrations works with your existing software stack. Use data across our suite of
              products, or connect to 3rd party applications for better workflow automation and a 360 degree view of
              each customer or prospect.
            </p>
          </div>
          <div className="integrations-control">
            <a onClick={handleLeft}>
              <Image src={arrowLeftImage} alt="left control" />
            </a>
            <a onClick={handleRight}>
              <Image src={arrowRightImage} alt="left control" />
            </a>
          </div>

          <div className="integrations-carousel">
            <SlickCarousel
              infinite
              autoplay
              speed={6000}
              pauseOnHover
              variableWidth
              className="center"
              sliderRef={sliderRef}
            >
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="zapier" className="zapier" src={zapierImage} />
                </div>
              </div>

              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="exchange" className="exchange" src={exchangeImage} />
                </div>
              </div>

              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="stripe" className="stripe" src={stripeImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="google" className="google" src={googleImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="clearbit" className="clearbit" src={clearbitImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="monkeylearn" className="monkeylearn" src={monkeyLearnImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="telnyx" className="telnyx" src={telnyxImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="zoho" className="zoho" src={zohoImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="twilio" className="twilio" src={twilioImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167, display: "flex" }}>
                  <Image alt="shopify" className="shopify" src={shopifyImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167 }}>
                  <Image alt="salesforce" className="salesforce" src={salesforceImage} />
                </div>
              </div>
              <div>
                <div className="integrations-item" style={{ width: 167 }}>
                  <Image alt="outlook" className="outlook" src={outlookImage} />
                </div>
              </div>
            </SlickCarousel>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Integrations;
