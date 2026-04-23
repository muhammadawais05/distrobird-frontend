import PropTypes from "prop-types";

import Image from "../../../components/image";
// import shareImage from "../../../public/images/share.svg";
import linkImage from "../../../public/images/link.svg";
import emailImage from "../../../public/images/email.svg";
import shareImage from "../../../public/images/share.svg";
import twitterImage from "../../../public/images/twitter.svg";
import facebookImage from "../../../public/images/facebook.svg";

const ShareItem = ({ hasImage }) => (
  <div className={`share-payment-form${hasImage ? "" : " no-Image"}`}>
    <div className="menu-trigger is-active">
      <Image className="share-icon" alt="share donation icon" src={shareImage} />
    </div>
    <div className={`share-payment-form-menu${hasImage ? "" : " no-Image"}`}>
      <a className="menu-item">
        <Image src={facebookImage} className="menu-item-icon" alt="" />
        <span className="menu-item-txt">Share via Facebook</span>
      </a>
      <a className="menu-item">
        <Image src={twitterImage} className="menu-item-icon" alt="" />
        <span className="menu-item-txt">Share via Twitter</span>
      </a>
      <a className="menu-item">
        <Image src={emailImage} className="menu-item-icon" alt="" />
        <span className="menu-item-txt">Share via Email</span>
      </a>
      <hr className="menu-divider" />
      <a className="menu-item">
        <Image src={linkImage} className="menu-item-icon" alt="" />
        <span className="menu-item-txt">Copy Link</span>
      </a>
    </div>
  </div>
);

ShareItem.defaultProps = {
  hasImage: false
};

ShareItem.propTypes = {
  hasImage: PropTypes.bool
};

export default ShareItem;
