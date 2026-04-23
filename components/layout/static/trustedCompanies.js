import React from "react";

import Image from "../../image";
import rmgImage from "../../../public/images/rmg.png";
import georgetownImage from "../../../public/images/georgetown.png";
import fiberneticsImage from "../../../public/images/fibernetics.png";
import waGoveBrandBImage from "../../../public/images/wa.gov-brand-b.png";
import scienceLogoBlackImage from "../../../public/images/science-logo-black.png";
import gwMonogram2cProcessImage from "../../../public/images/gw_monogram_2c_process.png";

const TrustedCompanies = () => {
  return (
    <section className="customer-section section-wrapper">
      <section className="content-wrapper">
        <h3>Trusted by hundreds of companies</h3>
        <div className="customer-logo">
          <div className="customer-logo-item">
            <Image width={143} src={fiberneticsImage} className="fibernetics-img" alt="fibernetics" />
          </div>
          <div className="customer-logo-item">
            <Image width={87} src={rmgImage} className="rmg-img" alt="rmg" />
          </div>
          <div className="customer-logo-item">
            <Image width={136} src={georgetownImage} className="george-img" alt="Georgetown University MedicalCenter" />
          </div>
          <div className="customer-logo-item">
            <Image width={88} src={scienceLogoBlackImage} className="science-img" alt="science" />
          </div>
          <div className="customer-logo-item">
            <Image width={40} src={gwMonogram2cProcessImage} className="gw-img" alt="GW" />
          </div>
          <div className="customer-logo-item">
            <Image width={54} src={waGoveBrandBImage} className="wa-img" alt="GW" />
          </div>
        </div>
      </section>
    </section>
  );
};

export default TrustedCompanies;
