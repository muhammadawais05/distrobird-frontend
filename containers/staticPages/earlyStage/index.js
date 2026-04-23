import Link from "next/link";
import PropTypes from "prop-types";
import { Router } from "next/router";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import Header from "../../../components/layout/static/header";
import Footer from "../../../components/layout/static/footer";
import StartupApplicationForm from "./startupApplicationForm";
import useAppName from "../../../components/hooks/useAppName";
import SignupCta from "../../../components/layout/static/signupCta";
import Testimonial from "../../../components/layout/static/testimonial";
// import SocialProof from "../../../components/layout/static/socialProof";
import ResourceSection from "../../../components/layout/static/resourceSection";
import paymentsFirstPaymentImage from "../../../public/images/payments-first-payment.svg";
import earlyStageIllustrationImage from "../../../public/images/early-stage-illustration.svg";
import paymentsDigitalPhysicalProductsImage from "../../../public/images/payments-digital-physical-products.svg";

const signInPath = getPath("signInPath").href;

const handleSignUpPath = () => {
  Router.push(getPath("signUpPath").as);
};

const EarlyStage = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section text-left has-illustration section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">Early Stage</p>
            <h4 className="headline">Find predictable revenue for your early-stage startup</h4>
            <h6 className="subheading">
              Engage your first 5,000 prospects for free. Apply today and start growing revenues
            </h6>
            <section className="hero-button-wrapper">
              <a href="#startup-application-form" className="button is-large signup-cta">
                <span>Apply as a Startup</span>
                <i className="fa fa-chevron-right" />
              </a>
              <button type="button" onClick={handleSignUpPath} className="button is-outlined is-large signup-cta">
                Refer a Startup
              </button>
            </section>
            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image src={earlyStageIllustrationImage} alt="illustration of a woman feeading a young child" />
          </section>
        </section>
      </article>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              className="feature-showcase-img"
              src={paymentsFirstPaymentImage}
              alt="woman with magic wand standing in front payment form"
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Your entire sales stack in one place</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Automate your outbound outreach:</strong> with multi-channel sequences. Send emails and
                auto-follow up via SMS so leads don’t fall through the cracks.
              </span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Qualify prospects:</strong> by calling them from your
                {`${appName}`} dashboard, no need for additional tools.
              </span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Get paid immediately:</strong> using {`${appName}`}’s built-in payment widget. Accept one-time
                or recurring charges with no coding required.
              </span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Stay organized:</strong> with {`${appName}`}’s built in task router. Automatically create tasks
                based on how prospects are responding to your messages.
              </span>
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image alt="product list" className="feature-showcase-img" src={paymentsDigitalPhysicalProductsImage} />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Eligibility requirement</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Growing revenue:</strong> $25k or less in monthly revenue
              </span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Early stage:</strong> Total capital raised of $1m or less
              </span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>New to {`${appName}`}:</strong> Your company is not an existing {`${appName}`} customer
              </span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>
                <strong>Incubated:</strong> Your company is currently in, or recently graduated from a verified
                accelerator or incubator program.
              </span>
            </p>
          </section>
        </section>
      </section>

      <section className="accelerators-list-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="section-header small">We work startups from these accelerator programs</h6>
          <section className="accelerators-list-wrapper">
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">#</li>
              <li className="accelerators-list-item">
                <a href="http://www.ibizafrica.co.ke/" rel="noopener noreferrer nofollow" target="_blank">
                  @iBizAfrica{" "}
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://100state.com/" rel="noopener noreferrer nofollow" target="_blank">
                  100state
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://1871.com/" rel="noopener noreferrer nofollow" target="_blank">
                  1871
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://21212.com/" rel="noopener noreferrer nofollow" target="_blank">
                  21212
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://360capitalpartners.com/" rel="noopener noreferrer nofollow" target="_blank">
                  360 Capital Partners
                </a>
              </li>
              <li className="accelerators-list-item show-less">
                <a>Show Less</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://85labs.com/" rel="noopener noreferrer nofollow" target="_blank">
                  85 labs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.57markets.com/" rel="noopener noreferrer nofollow" target="_blank">
                  57Markets
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://500.co/" rel="noopener noreferrer nofollow" target="_blank">
                  500 Startups
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">A</li>
              <li className="accelerators-list-item">
                <a href="https://www.sea.aau.dk/" rel="noopener noreferrer nofollow" target="_blank">
                  AAU Inkubator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://aceleramgti.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Acelera MGTI
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.acelerapartners.com.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Acelera Partners
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://aceleratech.com.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Aceleratech
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.acceleratorcentre.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Accelerator Centre
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a>See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://advise.me/" rel="noopener noreferrer nofollow" target="_blank">
                  Advise.me
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://afkar.me/" rel="noopener noreferrer nofollow" target="_blank">
                  Afkar.me
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://alchemistaccelerator.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Alchemist Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.angelcube.com/" rel="noopener noreferrer nofollow" target="_blank">
                  AngelCube
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://angelpad.org/" rel="noopener noreferrer nofollow" target="_blank">
                  AngelPad
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://www.anjosdobrasil.net/" rel="noopener noreferrer nofollow" target="_blank">
                  Anjos do Brasil
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://atlantatechvillage.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Atlanta Tech Village
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.axelspringerplugandplay.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Axel Springer Plug and Play Accelerator
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">B</li>
              <li className="accelerators-list-item">
                <a href="http://www.bankofireland.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Bank of Ireland
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.grants4apps.com/accelerator/" rel="noopener noreferrer nofollow" target="_blank">
                  Bayer Grants4Apps Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="http://www.sep.benfranklin.org/project-liberty/"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  Ben Franklin: Project Liberty
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://launch.berkeley.edu/" rel="noopener noreferrer nofollow" target="_blank">
                  Berkeley LAUNCH
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://skydeck.berkeley.edu/" rel="noopener noreferrer nofollow" target="_blank">
                  Berkeley Skydeck
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a>See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://berlinstartupacademy.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Berlin Startup Academy
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.mybizon.com/" rel="noopener noreferrer nofollow" target="_blank">
                  BizON
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.blueprinthealth.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Blueprint Health
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://bombacamp.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Bomba Camp
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.boost.vc/" rel="noopener noreferrer nofollow" target="_blank">
                  Boost
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.brand-knew.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Brand Knew
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.buba.com.tr/" rel="noopener noreferrer nofollow" target="_blank">
                  Buba
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://mitportugal-iei.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Building Global Innovators
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">C</li>
              <li className="accelerators-list-item">
                <a href="https://capitalfactory.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Capital Factory
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://capitalinnovators.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Capital Innovators
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://catalyzer.co/" rel="noopener noreferrer nofollow" target="_blank">
                  Catalyzer Startup Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.between-entrepreneurs.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Centrale Supélec Entrepreneuriat{" "}
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.entrepreneurship.tu-berlin.de/" rel="noopener noreferrer nofollow" target="_blank">
                  Centre for Entrepreneurship TU Berlin
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.cietec.org.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Centro de Inovação, Empreendedorismo e Tecnologia
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.chrysalis.cl/" rel="noopener noreferrer nofollow" target="_blank">
                  Chrysalis
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://cchubnigeria.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Co-creation Hub
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://playcolab.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Co.lab
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://collider.io/" rel="noopener noreferrer nofollow" target="_blank">
                  Collider
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="https://www8.gsb.columbia.edu/notes/tags/columbia-business-lab"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  Columbia Business Lab
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://rev.communitech.ca/" rel="noopener noreferrer nofollow" target="_blank">
                  Communitech Rev
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.cse.cbs.dk/" rel="noopener noreferrer nofollow" target="_blank">
                  Copenhagen School of Entrepreneurship
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.creativehq.co.nz/" rel="noopener noreferrer nofollow" target="_blank">
                  CreativeHQ
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">D</li>
              <li className="accelerators-list-item">
                <a href="http://dreamit.com/" rel="noopener noreferrer nofollow" target="_blank">
                  DreamIt
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">E</li>
              <li className="accelerators-list-item">
                <a href="http://11.me/" rel="noopener noreferrer nofollow" target="_blank">
                  Eleven Accelerator Venture Fund
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="https://emlyonincubateur.wordpress.com/nou/"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  EMLYON Incubateur
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://epfl-innovationpark.ch/" rel="noopener noreferrer nofollow" target="_blank">
                  EPFL Innovation Park
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.eranyc.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Entrepreneurs Roundtable Accelerator (ERA)
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="http://www.essec.edu/discover-essec/essec-ventures/incubators/incubators.html"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  ESSEC
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.etohum.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Etohum
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.exceleratelabs.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Excelerate Labs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://expara.com/#!/" rel="noopener noreferrer nofollow" target="_blank">
                  Expara
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">F</li>
              <li className="accelerators-list-item">
                <a href="http://www.fabricadestartups.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Fábrica de Startups
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.fireid.com/" rel="noopener noreferrer nofollow" target="_blank">
                  FIreID
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.thefamily.co/" rel="noopener noreferrer nofollow" target="_blank">
                  The Family
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://fishburners.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Fishburners
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.floridainnovationhub.ufl.edu/" rel="noopener noreferrer nofollow" target="_blank">
                  Florida Innovation Hub at UF
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://flyonthecloud.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Flyonthecloud
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://fi.co/" rel="noopener noreferrer nofollow" target="_blank">
                  Founder Institute
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.foundersfloor.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Founders Floor
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.founderfuel.com/" rel="noopener noreferrer nofollow" target="_blank">
                  FounderFuel
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://foundersuite.com/" rel="noopener noreferrer nofollow" target="_blank">
                  FounderSuite
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.fundacity.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Fundacity
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://www.futureworld.sg/" rel="noopener noreferrer nofollow" target="_blank">
                  FutureWorld
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.fzkpt.pl/" rel="noopener noreferrer nofollow" target="_blank">
                  FZKPT
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">G</li>
              <li className="accelerators-list-item">
                <a href="http://www.gamefounders.com/" rel="noopener noreferrer nofollow" target="_blank">
                  GameFounders
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.gener8tor.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Gener8tor
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://germanaccelerator.com/" rel="noopener noreferrer nofollow" target="_blank">
                  German Silicon Valley Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://gan.co/" rel="noopener noreferrer nofollow" target="_blank">
                  Global Accelerator Network
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://grand-innovations.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Grand Innovations
                </a>
              </li>
              <li className="accelerators-list-item ">
                <a href="http://www.greenstart.com/" rel="noopener noreferrer nofollow" target="_blank">
                  GreenStart
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">H</li>
              <li className="accelerators-list-item">
                <a href="http://hackfwd.com/hello" rel="noopener noreferrer nofollow" target="_blank">
                  HackFwd
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://hardwareclub.co/" rel="noopener noreferrer nofollow" target="_blank">
                  Hardware Club
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://healthstart.co.in/" rel="noopener noreferrer nofollow" target="_blank">
                  HealthStart
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://highline.vc/" rel="noopener noreferrer nofollow" target="_blank">
                  HIGHLINE
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.high-tech-gruenderfonds.de/" rel="noopener noreferrer nofollow" target="_blank">
                  High Tech Gründerfonds
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://www.hubraum.com/" rel="noopener noreferrer nofollow" target="_blank">
                  hub:raum
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">I</li>
              <li className="accelerators-list-item">
                <a href="http://www.idealab.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Idealab
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://ignite100.com/" rel="noopener noreferrer nofollow" target="_blank">
                  ignite100
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.iminds.be/" rel="noopener noreferrer nofollow" target="_blank">
                  iMinds
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.hec.fr/incubateur-hec/" rel="noopener noreferrer nofollow" target="_blank">
                  Incubateur HEC
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://incubauc.cl/" rel="noopener noreferrer nofollow" target="_blank">
                  IncubaUC
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.incubes.ca/" rel="noopener noreferrer nofollow" target="_blank">
                  INcubes
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://incubio.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Incubio
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.incubusldn.com/" rel="noopener noreferrer nofollow" target="_blank">
                  IncuBus Ventures LtdWebsite
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://innowest.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Innowest
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://inventcoworking.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Invent Coworking
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.istarter.it/" rel="noopener noreferrer nofollow" target="_blank">
                  iStarter
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://symbion.dk/kontorfaellesskab-5te/" rel="noopener noreferrer nofollow" target="_blank">
                  IT-Vaeksthuset 5TE
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">J</li>
              <li className="accelerators-list-item">
                <a href="http://jfdi.asia/" rel="noopener noreferrer nofollow" target="_blank">
                  JFDI.Asia
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.jungle-ventures.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Jungle Ventures
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">K</li>
              <li className="accelerators-list-item">
                <a href="https://www.kpcbedge.com/" rel="noopener noreferrer nofollow" target="_blank">
                  KPCB Edge
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.kickstarter.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Kickstarter
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.kimaventures.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Kima Ventures
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://kibu.hu/#/" rel="noopener noreferrer nofollow" target="_blank">
                  Kitchen Budapest Incubation Lab
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.kizoo.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Kizoo
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://kyron.me/" rel="noopener noreferrer nofollow" target="_blank">
                  Kyron.me
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">L</li>
              <li className="accelerators-list-item">
                <a href="" rel="noopener noreferrer nofollow" target="_blank">
                  L-spark
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://emprende.lancetalent.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Lancetalent
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.launchhouse.com/" rel="noopener noreferrer nofollow" target="_blank">
                  LaunchHouse
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://launchgarage.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Launchgarage
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.launchpad.la/" rel="noopener noreferrer nofollow" target="_blank">
                  Launchpad
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.launchacademy.ca/" rel="noopener noreferrer nofollow" target="_blank">
                  Launch Academy
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.learnlaunch.com/" rel="noopener noreferrer nofollow" target="_blank">
                  LearnLaunch Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://leanstartupmachine.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Lean Startup Machine
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://lebooster.net/" rel="noopener noreferrer nofollow" target="_blank">
                  Le Booster
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.littletokyotwo.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Little Tokyo Two
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://luissenlabs.com/" rel="noopener noreferrer nofollow" target="_blank">
                  LUISS ENLABS
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">M</li>
              <li className="accelerators-list-item">
                <a href="https://www.mach37.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Mach37
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.incubator.com.my/" rel="noopener noreferrer nofollow" target="_blank">
                  MAD
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.uberoffices.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Make Offices
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://matter.vc/" rel="noopener noreferrer nofollow" target="_blank">
                  Matter VC
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://meltwater.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Meltwater Entrepreneurial School of Technology
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.mola.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Mola
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.inmsu.ru/ru/" rel="noopener noreferrer nofollow" target="_blank">
                  MSU Business Incubator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://muru-d.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Muru-D
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">N</li>
              <li className="accelerators-list-item">
                <a href="http://nanabianca.it/" rel="noopener noreferrer nofollow" target="_blank">
                  Nana Bianca
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.newmeaccelerator.com/" rel="noopener noreferrer nofollow" target="_blank">
                  NewME Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.ntu.edu.sg/Pages/home.aspx" rel="noopener noreferrer nofollow" target="_blank">
                  NTU
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://paris.numa.co/Sprint" rel="noopener noreferrer nofollow" target="_blank">
                  Numa Paris
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.nxtplabs.com/" rel="noopener noreferrer nofollow" target="_blank">
                  NXTP Labs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.poly.edu/business/incubators/" rel="noopener noreferrer nofollow" target="_blank">
                  NYU-Poly Incubator Initiatives
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">O</li>
              <li className="accelerators-list-item">
                <a href="http://www.oasis500.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Oasis500
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.hellopay.com.sg/odyssey.html/" rel="noopener noreferrer nofollow" target="_blank">
                  Odyssey
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://theopenfund.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Openfund
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://onlab.jp/" rel="noopener noreferrer nofollow" target="_blank">
                  Open Network Lab
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://outsourcebrazil.com.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Outsource Brazil
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://oxygenaccelerator.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Oxygen Accelerator
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">P</li>
              <li className="accelerators-list-item">
                <a href="http://www.parispionnieres.org/" rel="noopener noreferrer nofollow" target="_blank">
                  PARIS PIONNIERES
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="http://www.pchintl.com/accelerator/accelerator.aspx/"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  PCH International Accelerator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.pipa.vc/en" rel="noopener noreferrer nofollow" target="_blank">
                  Pipa
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://plugandplaytechcenter.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Plug and Play
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://cvcx.org/accelerator/" rel="noopener noreferrer nofollow" target="_blank">
                  Points of Light Civic Accelerator
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.portlandseedfund.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Portland Seed Fund
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.project-a.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Project-A
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.pilabs.co.uk/" rel="noopener noreferrer nofollow" target="_blank">
                  Pi Labs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://projectflyingelephant.com/en/" rel="noopener noreferrer nofollow" target="_blank">
                  Project Flying Elephant
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="http://www.ryanacademy.ie/propeller-venture-accelerator/"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  Propeller Venture Accelerator
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">Q</li>
              <li className="accelerators-list-item">
                <a href="http://www.questventures.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Quest Ventures
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://qd.ifmo.ru/" rel="noopener noreferrer nofollow" target="_blank">
                  Quattour Dimensionis
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">R</li>
              <li className="accelerators-list-item">
                <a href="http://renocollective.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Reno Collective
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.revtechaccelerator.com/" rel="noopener noreferrer nofollow" target="_blank">
                  REVTECH
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://rockhealth.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Rock Health
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.rocket-space.com/" rel="noopener noreferrer nofollow" target="_blank">
                  RocketSpace
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://rockstart.com/accelerator/" rel="noopener noreferrer nofollow" target="_blank">
                  Rockstart Accelerator
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">S</li>
              <li className="accelerators-list-item">
                <a href="http://www.sandboxindustries.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Sandbox Industries
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="http://www.sciencespo.fr/entrepreneurs/la-page-d-accueil"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  Sciences Po
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://seed.mg.gov.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup and Entrepreneurship Ecosystem Development (SEED)
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://seedcamp.com/" rel="noopener noreferrer nofollow" target="_blank">
                  SeedCamp
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://seedfund.in/" rel="noopener noreferrer nofollow" target="_blank">
                  Seedfund
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.seedrocket.com/" rel="noopener noreferrer nofollow" target="_blank">
                  SeedRocket
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://sktainnopartners.com/" rel="noopener noreferrer nofollow" target="_blank">
                  SKTA
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.sku.is/" rel="noopener noreferrer nofollow" target="_blank">
                  SKU
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.slohothouse.com/" rel="noopener noreferrer nofollow" target="_blank">
                  SLO HotHouse
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://spain-startup.com/" rel="noopener noreferrer nofollow" target="_blank">
                  South Summit
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.sparklabs.co.kr/" rel="noopener noreferrer nofollow" target="_blank">
                  SparkLabs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.startacus.net/home" rel="noopener noreferrer nofollow" target="_blank">
                  Startacus
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startlabs.co/" rel="noopener noreferrer nofollow" target="_blank">
                  StartupLabs Ventures
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.startmate.com.au/" rel="noopener noreferrer nofollow" target="_blank">
                  Startmate
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.startuphouse.com/" rel="noopener noreferrer nofollow" target="_blank">
                  StartupHouse
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startupleadership.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Leadership
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startupbootcamp.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Startupbootcamp
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.startupbangkok.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Bangkok
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startupchile.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Chile
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startupcommune.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Commune
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startuplisboa.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Lisboa
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startuppirates.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Pirates
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startupsauna.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Startup Sauna
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://startx.stanford.edu/" rel="noopener noreferrer nofollow" target="_blank">
                  StartX
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.sce.de/en/entrepreneurship.html" rel="noopener noreferrer nofollow" target="_blank">
                  Strascheg Center for Entrepreneurship Munich
                </a>
              </li>
              <li className="accelerators-list-item">
                <a
                  href="https://www.facebook.com/sundinnovationhub/?fref=ts"
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                >
                  SUND Innovation Hub
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://sup46.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Sup46
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">T</li>
              <li className="accelerators-list-item">
                <a href="http://www.startupstadium.tw/" rel="noopener noreferrer nofollow" target="_blank">
                  Taiwan Startup Stadium
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.talentgarden.it/en" rel="noopener noreferrer nofollow" target="_blank">
                  Talent Garden
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.teameurope.net/" rel="noopener noreferrer nofollow" target="_blank">
                  Team Europe Ventures
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.technexus.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Tech Nexus
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://techcelerate.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Techcelerate
                </a>
              </li>
              <li className="accelerators-list-item show-more">
                <a href="">See More</a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.techhub.com/" rel="noopener noreferrer nofollow" target="_blank">
                  TechHub
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://techmallsa.com.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Techmall SA
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.techpad.org/" rel="noopener noreferrer nofollow" target="_blank">
                  TechPad
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.techwildcatters.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Tech Wildcatters
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://entrepreneurs.telecom-paristech.fr/" rel="noopener noreferrer nofollow" target="_blank">
                  Telecom ParisTech
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.themarketersclub.org/" rel="noopener noreferrer nofollow" target="_blank">
                  The Marketers Club
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.thewarehousechi.com/" rel="noopener noreferrer nofollow" target="_blank">
                  The Warehouse
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://thryve.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Thryve
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://tlabs.in/" rel="noopener noreferrer nofollow" target="_blank">
                  Tlabs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.truestart.co.uk/" rel="noopener noreferrer nofollow" target="_blank">
                  TrueStart
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.tumml.org/" rel="noopener noreferrer nofollow" target="_blank">
                  Tumml
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://en.tusholdings.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Tuspark
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">U</li>
              <li className="accelerators-list-item">
                <a href="http://unitec.edu/" rel="noopener noreferrer nofollow" target="_blank">
                  UNITEC Incubator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.uddventures.cl/aceleradora/" rel="noopener noreferrer nofollow" target="_blank">
                  UDD Ventures
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.umbono.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Umbono
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.upwestlabs.com/" rel="noopener noreferrer nofollow" target="_blank">
                  UpWest Labs
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">V</li>
              <li className="accelerators-list-item">
                <a href="http://velocity.uwaterloo.ca/" rel="noopener noreferrer nofollow" target="_blank">
                  VeloCity
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://ventiur.net/" rel="noopener noreferrer nofollow" target="_blank">
                  Ventiur
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.ventureoutny.com/" rel="noopener noreferrer nofollow" target="_blank">
                  VentureOutNY
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.venture-stars.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Venture Stars
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.voxcapital.com.br/" rel="noopener noreferrer nofollow" target="_blank">
                  Vox Capital
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">W</li>
              <li className="accelerators-list-item">
                <a href="http://wayra.co/" rel="noopener noreferrer nofollow" target="_blank">
                  Wayra
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://www.wework.com/labs" rel="noopener noreferrer nofollow" target="_blank">
                  WeWork Labs
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.wow.ac/wow2015/en/" rel="noopener noreferrer nofollow" target="_blank">
                  WoW
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://www.wolox.com.ar/" rel="noopener noreferrer nofollow" target="_blank">
                  Wolox
                </a>
              </li>
            </ul>
            <ul className="accelerators-list-group">
              <li className="accelerators-list-item head">Y</li>
              <li className="accelerators-list-item">
                <a href="https://www.ycombinator.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Y Combinator
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="https://ynext.yodlee.com/" rel="noopener noreferrer nofollow" target="_blank">
                  Ynext
                </a>
              </li>
              <li className="accelerators-list-item">
                <a href="http://yorkbutterfactory.com/" rel="noopener noreferrer nofollow" target="_blank">
                  YorkButterFactory
                </a>
              </li>
            </ul>
          </section>
          <p className="accelerators-enquiry-text">
            Don’t see your incubator here? &nbps;<a href="">Send us an email</a>
          </p>
        </section>
      </section>

      <StartupApplicationForm />
      <Testimonial />
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta />
      <Footer />
    </>
  );
};

EarlyStage.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default EarlyStage;
