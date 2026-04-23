import Image from "../../image";
import logo1Image from "../../../public/images/logo-1.png";

export default function SocialProof() {
  return (
    <section className="social-proof-section section-wrapper">
      <section className="content-wrapper">
        <h6 className="section-header small">
          We power sales engagement for businesses across <strong>400 cities</strong>
        </h6>
        <ul className="logo-quilt">
          <li className="logo-quilt-item">
            <Image src={logo1Image} alt="" />
          </li>
          <li className="logo-quilt-item">
            <Image src={logo1Image} alt="" />
          </li>
          <li className="logo-quilt-item">
            <Image src={logo1Image} alt="" />
          </li>
          <li className="logo-quilt-item">
            <Image src={logo1Image} alt="" />
          </li>
          <li className="logo-quilt-item">
            <Image src={logo1Image} alt="" />
          </li>
        </ul>
        <a className="section-link">
          <span className="section-link-text">See Case Studies</span>
        </a>
      </section>
    </section>
  );
}
