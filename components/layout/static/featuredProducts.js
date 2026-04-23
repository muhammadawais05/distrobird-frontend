import Link from "next/link";
import { useRef } from "react";

import Image from "../../image";
import getPath from "../../../config/url";
import SlickCarousel from "../../slickCarousel";
import useAppName from "../../hooks/useAppName";
import smsIconImage from "../../../public/images/sms-icon.png";
import uniWorkImage from "../../../public/images/uni-work.svg";
import arrowLeftImage from "../../../public/images/arrow-left.svg";
import arrowRightImage from "../../../public/images/arrow-right.svg";
import voicesIconImage from "../../../public/images/voices-icon.png";
import sInboxIconImage from "../../../public/images/s-inbox-icon.png";
import blackBubbleImage from "../../../public/images/black-bubble.svg";
import sequencesIconImage from "../../../public/images/sequences-icon.png";

const webChatPath = getPath("webChatPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;
const formTrackingPath = getPath("formTrackingPath").href;
const p2pCampaignsPath = getPath("p2pCampaignsPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const items = [
  {
    title: "Sequences",
    path: campaignSequencePath,
    image: sequencesIconImage,
    text: "Capture leads from your website and funnel them into multi-channel campaigns or sequences that will help close the sale"
  },
  {
    title: "Voice",
    path: outboundVoicePath,
    image: voicesIconImage,
    text: "Deploy a cloud contact center in 5-minutes. No hardware required. Start speaking with customers and prospects anywhere in the world immediately."
  },
  {
    title: "Shared Inbox",
    path: sharedInboxPath,
    image: sInboxIconImage,
    text: "Manage group inboxes like sales@, or accounts@ in one place. A timeline-based shared inbox built for speed and collaboration."
  },
  {
    title: "SMS",
    className: "sms-icon",
    path: p2pCampaignsPath,
    image: smsIconImage,
    text: "Cut through the email noise with hyper-segmented, TCPA compliant SMS campaigns that gets responses"
  },
  {
    title: "Form Tracking",
    path: formTrackingPath,
    image: uniWorkImage,
    text: "Automatically qualify form submissions and funnel leads directly from your website into multi-channel sequences or call campaigns without lifting a finger"
  },
  {
    title: "Messenger",
    path: webChatPath,
    image: blackBubbleImage,
    text: "Generate 8x more inbound leads, and stay connected with site visitors via SMS long after they leave"
  }
];

const FeaturedProducts = () => {
  const sliderRef = useRef();
  const appName = useAppName();

  const handleLeft = () => sliderRef.current.slickPrev();
  const handleRight = () => sliderRef.current.slickNext();

  return (
    <section className="products-section section-wrapper">
      <div className="content-wrapper">
        <h5 className="products-headline">Explore {`${appName}`} by Products</h5>
        <p className="products-head-sub">
          The first Unified Go-to-market Platform, {`${appName}`} has all the tools you need to effortlessly run your
          sales organization
        </p>
        <div className="product-slider-control">
          <span role="button" onClick={handleLeft}>
            <Image alt="left arrow" src={arrowLeftImage} />
          </span>
          &nbsp;&nbsp;
          <span role="button" onClick={handleRight}>
            <Image alt="right arrow" src={arrowRightImage} />
          </span>
        </div>
        <div className="products-container">
          <div className="products-container-inner">
            <SlickCarousel sliderRef={sliderRef} variableWidth slidesToShow={2}>
              {items.map((item, index) => {
                return (
                  <div key={index} className="products-card">
                    <div className="products-icon">
                      <Image width={103} src={item.image} alt="" className={item.className} />
                    </div>
                    <h4 className="products-card-title">{item.title}</h4>
                    <p className="products-card-text-content">{item.text}</p>
                    <Link passHref href={item.path}>
                      <a className="products-card-link">
                        <span>Learn more</span>
                        &nbsp;
                        <i className="fa fa-angle-right" />
                      </a>
                    </Link>
                  </div>
                );
              })}
            </SlickCarousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
