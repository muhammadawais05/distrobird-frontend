import Link from "next/link";

import getPath from "../../../config/url";
import useAppName from "../../hooks/useAppName";

const blogPath = getPath("blogPath").href;
const homePath = getPath("homePath").href;
const salesPath = getPath("salesPath").href;
const termsPath = getPath("termsPath").href;
const b2bSaasPath = getPath("b2bSaasPath").href;
const aboutUsPath = getPath("aboutUsPath").href;
const pricingPath = getPath("pricingPath").href;
const privacyPath = getPath("privacyPath").href;
const webChatPath = getPath("webChatPath").href;
const logisticsPath = getPath("logisticsPath").href;
const callCenterPath = getPath("callCenterPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;
const alternativesPath = getPath("alternativesPath").href;
const p2pCampaignsPath = getPath("p2pCampaignsPath").href;
const formTrackingPath = getPath("formTrackingPath").href;
const whyDistrobirdPath = getPath("whyDistrobirdPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;
const customerSuccessPath = getPath("customerSuccessPath").href;
const customerSupportPath = getPath("customerSupportPath").href;
const staffRecruitingPath = getPath("staffRecruitingPath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;
const securityCompliancePath = getPath("securityCompliancePath").href;
const politicsAdvocacyCampaignsPath = getPath("politicsAdvocacyCampaignsPath").href;

const Footer = () => {
  const appName = useAppName();

  return (
    <footer className="footer-section section-wrapper">
      <section className="content-wrapper">
        <section className="footer-top">
          <section className="footer-link-wrapper">
            <ul className="footer-link-group">
              <li className="footer-link-item head">Product</li>
              <li className="footer-link-item">
                <Link passHref href={campaignSequencePath}>
                  <a href={campaignSequencePath}>Campaigns &amp; Sequences</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={outboundVoicePath}>
                  <a href={outboundVoicePath}>Voice</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={sharedInboxPath}>
                  <a href={sharedInboxPath}>Team Inbox</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={p2pCampaignsPath}>
                  <a href={p2pCampaignsPath}>SMS &mdash; P2P &amp; Automated Texting</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={webChatPath}>
                  <a href={webChatPath}>Web Chat &amp; Site Visitor Tracking</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={formTrackingPath}>
                  <a href={formTrackingPath}>Form Submissions Tracking</a>
                </Link>
              </li>
            </ul>
          </section>
          <section className="footer-link-wrapper">
            <ul className="footer-link-group">
              <li className="footer-link-item head">Use Cases</li>
              <li className="footer-link-item">
                <Link passHref href={salesPath}>
                  <a href={salesPath}>Sales &mdash; Inbound/Outbound/Remote</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={customerSupportPath}>
                  <a href={customerSupportPath}>Customer Support</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={customerSuccessPath}>
                  <a href={customerSuccessPath}>Customer Success</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={callCenterPath}>
                  <a href={callCenterPath}>Call Center</a>
                </Link>
              </li>
            </ul>
          </section>
          <section className="footer-link-wrapper">
            <ul className="footer-link-group">
              <li className="footer-link-item head">Industry</li>
              <li className="footer-link-item">
                <Link passHref href={b2bSaasPath}>
                  <a href={b2bSaasPath}>B2B SaaS</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={staffRecruitingPath}>
                  <a href={staffRecruitingPath}>Staffing &amp; Recruiting</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={logisticsPath}>
                  <a href={logisticsPath}>Logistics</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={politicsAdvocacyCampaignsPath}>
                  <a href={politicsAdvocacyCampaignsPath}>Politics, Advocacy &amp; Campaigns</a>
                </Link>
              </li>
            </ul>
            <ul className="footer-link-group">
              <li className="footer-link-item head">Resources</li>
              <li className="footer-link-item">
                <Link passHref href={`${pricingPath}#roi-calculator`}>
                  <a href={`${pricingPath}#roi-calculator`}>ROI Calculator</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={securityCompliancePath}>
                  <a href={securityCompliancePath}>Security &amp; Compliance</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={alternativesPath}>
                  <a href={alternativesPath}>{`${appName}`} vs. Alternatives</a>
                </Link>
              </li>
            </ul>
          </section>
          <section className="footer-link-wrapper">
            <ul className="footer-link-group">
              <li className="footer-link-item head">Company</li>
              <li className="footer-link-item">
                <Link passHref href={aboutUsPath}>
                  <a href={aboutUsPath}>About Us</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={blogPath}>
                  <a href={blogPath}>Blog</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={privacyPath}>
                  <a href={privacyPath}>Privacy Policy</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={termsPath}>
                  <a href={termsPath}>Terms of Use</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={whyDistrobirdPath}>
                  <a href={whyDistrobirdPath}>Why {`${appName}`}?</a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={homePath}>
                  <a href={homePath}>Roadmap </a>
                </Link>
              </li>
              <li className="footer-link-item">
                <Link passHref href={homePath}>
                  <a href={homePath}>Changelog </a>
                </Link>
              </li>
              <li className="footer-link-item">
                <a target="_blank" rel="noreferrer" href="https://distrobirdhelp.zendesk.com/hc/en-us">
                  Help Center
                </a>
              </li>
            </ul>
          </section>
        </section>
        <section className="footer-bottom">
          <p className="copyright-clause">© 2020 - 2022, {`${appName}`}.</p>
          <section className="social-icon-wrapper">
            <a className="social-icon">
              <svg width={16} height={16} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M9.29053 15.896C9.22388 15.9069 9.15698 15.9169 9.08984 15.926C9.15698 15.9169 9.22388 15.9069 9.29053 15.896Z"
                  fill="#1B2027"
                />
                <path
                  d="M9.4491 15.8687C9.41724 15.8745 9.38538 15.8799 9.35352 15.8854C9.38538 15.8799 9.41724 15.8745 9.4491 15.8687Z"
                  fill="#1B2027"
                />
                <path
                  d="M8.91101 15.9482C8.83301 15.957 8.75452 15.9648 8.67578 15.9714C8.75452 15.9648 8.83301 15.957 8.91101 15.9482Z"
                  fill="#1B2027"
                />
                <path
                  d="M9.06396 15.9292C9.02649 15.9342 8.98877 15.9388 8.95117 15.9432C8.98877 15.9388 9.02649 15.9342 9.06396 15.9292Z"
                  fill="#1B2027"
                />
                <path
                  d="M9.66846 15.8252C9.64038 15.8312 9.61218 15.8372 9.58398 15.8429C9.61218 15.8372 9.64038 15.8312 9.66846 15.8252Z"
                  fill="#1B2027"
                />
                <path
                  d="M10.2087 15.6909C10.186 15.6974 10.1633 15.7035 10.1406 15.7098C10.1633 15.7035 10.186 15.6974 10.2087 15.6909Z"
                  fill="#1B2027"
                />
                <path
                  d="M10.0449 15.7358C10.0203 15.7423 9.99548 15.7489 9.9707 15.7551C9.99548 15.7489 10.0203 15.7424 10.0449 15.7358Z"
                  fill="#1B2027"
                />
                <path
                  d="M9.83081 15.7891C9.80469 15.7952 9.77832 15.8009 9.75195 15.8068C9.77832 15.8009 9.80469 15.7952 9.83081 15.7891Z"
                  fill="#1B2027"
                />
                <path
                  d="M8.67334 15.9717C8.63123 15.9752 8.58911 15.9784 8.54688 15.9812C8.58911 15.9784 8.63123 15.9752 8.67334 15.9717Z"
                  fill="#1B2027"
                />
                <path
                  d="M16 8C16 3.5824 12.4176 0 8 0C3.5824 0 0 3.5824 0 8C0 12.4176 3.5824 16 8 16C8.047 16 8.09375 15.999 8.14062 15.9982V9.77051H6.42188V7.76746H8.14062V6.29346C8.14062 4.58398 9.1842 3.65356 10.7091 3.65356C11.4393 3.65356 12.067 3.70801 12.25 3.7323V5.51892H11.1985C10.3689 5.51892 10.2083 5.91321 10.2083 6.4917V7.76746H12.1919L11.9333 9.77051H10.2083V15.6909C13.5521 14.7323 16 11.6516 16 8Z"
                  fill="#1B2027"
                />
                <path
                  d="M8.52808 15.9824C8.44482 15.9878 8.36121 15.9921 8.27734 15.9949C8.36121 15.9921 8.44482 15.9878 8.52808 15.9824Z"
                  fill="#1B2027"
                />
                <path
                  d="M8.27344 15.9946C8.22925 15.9961 8.18494 15.9972 8.14062 15.9979C8.18494 15.9972 8.22925 15.9961 8.27344 15.9946Z"
                  fill="#1B2027"
                />
              </svg>
            </a>
            <a className="social-icon">
              <svg width={16} height={16} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 0C3.5824 0 0 3.5824 0 8C0 12.4176 3.5824 16 8 16C12.4176 16 16 12.4176 16 8C16 3.5824 12.4176 0 8 0ZM5.67529 12.0938H3.72693V6.23206H5.67529V12.0938ZM4.70117 5.43164H4.68848C4.03467 5.43164 3.61182 4.98157 3.61182 4.41907C3.61182 3.84387 4.04761 3.40625 4.71411 3.40625C5.38062 3.40625 5.79077 3.84387 5.80347 4.41907C5.80347 4.98157 5.38062 5.43164 4.70117 5.43164ZM12.7007 12.0938H10.7526V8.95789C10.7526 8.1698 10.4705 7.63232 9.7655 7.63232C9.22729 7.63232 8.90674 7.99487 8.76587 8.34485C8.71436 8.47009 8.70178 8.64514 8.70178 8.82031V12.0938H6.75354C6.75354 12.0938 6.77905 6.78198 6.75354 6.23206H8.70178V7.06201C8.96069 6.6626 9.42395 6.09448 10.4576 6.09448C11.7395 6.09448 12.7007 6.93225 12.7007 8.73267V12.0938Z"
                  fill="#1B2027"
                />
              </svg>
            </a>
            <a className="social-icon">
              <svg width={16} height={16} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 0C3.58171 0 0 3.58171 0 8C0 12.4183 3.58171 16 8 16C12.4183 16 16 12.4183 16 8C16 3.58171 12.4183 0 8 0ZM12.8376 5.86656C12.8414 5.961 12.8434 6.05561 12.8434 6.15071C12.8434 9.56808 10.2429 13.1028 5.89127 13.1028C4.56102 13.1028 3.2658 12.7232 2.14572 12.0048C2.12231 11.9899 2.11265 11.961 2.12198 11.9349C2.13131 11.9091 2.15767 11.893 2.18468 11.8961C2.37258 11.9186 2.56475 11.9297 2.75544 11.9297C3.7904 11.9297 4.77021 11.6097 5.59894 11.0026C4.60555 10.9188 3.75178 10.2465 3.44471 9.28753C3.43832 9.26756 3.44291 9.24579 3.45665 9.23008C3.47057 9.21436 3.49185 9.20749 3.51214 9.21125C3.78746 9.26347 4.06736 9.26691 4.3371 9.22304C3.31261 8.90468 2.59257 7.945 2.59257 6.85242L2.5929 6.82066C2.59339 6.79988 2.60469 6.78089 2.62269 6.77058C2.64053 6.7601 2.66279 6.75994 2.6808 6.77009C2.94793 6.91838 3.24354 7.01365 3.54684 7.05015C2.95808 6.58087 2.61238 5.8695 2.61238 5.10854C2.61238 4.66954 2.72859 4.23808 2.94858 3.86079C2.9584 3.84393 2.97575 3.83313 2.99507 3.83165C3.01455 3.82969 3.03337 3.8382 3.04565 3.85326C4.25068 5.33131 6.0232 6.24139 7.91865 6.35842C7.88706 6.19933 7.87102 6.03531 7.87102 5.86983C7.87102 4.50128 8.98439 3.38807 10.3528 3.38807C11.0255 3.38807 11.6757 3.66453 12.1417 4.14772C12.6669 4.04068 13.1673 3.84753 13.6295 3.57352C13.6507 3.56092 13.6772 3.56289 13.6967 3.57811C13.7156 3.59349 13.7235 3.61903 13.716 3.6426C13.5593 4.1325 13.2539 4.55988 12.8435 4.86842C13.23 4.80115 13.605 4.68755 13.9617 4.52927C13.9856 4.5183 14.0139 4.52518 14.0311 4.54531C14.0481 4.56561 14.0496 4.59458 14.0348 4.61651C13.7099 5.10281 13.3073 5.52331 12.8376 5.86656Z"
                  fill="#1B2027"
                />
              </svg>
            </a>
          </section>
        </section>
      </section>
    </footer>
  );
};

export default Footer;
