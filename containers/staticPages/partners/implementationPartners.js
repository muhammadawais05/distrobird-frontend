import Link from "next/link";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import useAppName from "../../../components/hooks/useAppName";
import supportIllustrationImage from "../../../public/images/support-illustration.png";
import applicationIllustrationImage from "../../../public/images/application-illustration.png";

const partnersApplicationPath = getPath("partnersApplicationPath").href;

const benefits = [
  {
    title: "1st year commission (20%)",
    associate: true,
    partner: true,
    "partner-plus": true
  },
  {
    title: "2nd year commission (20%)",
    associate: false,
    partner: false,
    "partner-plus": true
  },
  {
    title: "Free license",
    associate: true,
    partner: true,
    "partner-plus": true
  },
  {
    title: "Directory listing",
    associate: false,
    partner: true,
    "partner-plus": true
  },
  {
    title: "Partner badge",
    associate: true,
    partner: true,
    "partner-plus": true
  },
  {
    title: "Sales enablement",
    associate: false,
    partner: true,
    "partner-plus": true
  },
  {
    title: "Partner Slack community",
    associate: false,
    partner: true,
    "partner-plus": true
  },
  {
    title: "Partner-only events",
    associate: false,
    partner: true,
    "partner-plus": true
  },
  {
    title: "Dedicated Partner Manager",
    associate: false,
    partner: false,
    "partner-plus": true
  },
  {
    title: "White-label access",
    associate: false,
    partner: false,
    "partner-plus": true
  }
];

const ImplementationPartners = () => {
  const appName = useAppName();

  return (
    <div className="partners-tab-content is-opened">
      <section className="implementation-section section-wrapper">
        <div className="content-wrapper">
          <h2 className="implementation-section-title">
            Marketing Agencies, Affiliates, Resellers &amp; Sales Consultants
          </h2>
          <p className="implementation-text">
            Your clients rely on you as trusted advisors for all things sales, marketing or support. Our goal is to help
            you help them succeed. Generate more revenue for your team by recommending the best-in-class prospect and
            customer engagement software to companies that need it the most
          </p>
          <div className="numbered-list-section">
            <h3 className="implementation-sub-title">Requirements</h3>
            <div className="numbered-list-container">
              <div className="numbered-list-item">
                <div className="numbered-list-item-avatar">1</div>
                <div className="numbered-list-item-content">
                  <p className="numbered-list-text-content">
                    Your clients outsource sales, marketing and customer support to your team
                  </p>
                </div>
              </div>
              <div className="numbered-list-item">
                <div className="numbered-list-item-avatar">2</div>
                <div className="numbered-list-item-content">
                  <p className="numbered-list-text-content">
                    You provide sales, marketing, technology or strategy consulting and training to your clients
                  </p>
                </div>
              </div>
              <div className="numbered-list-item">
                <div className="numbered-list-item-avatar">3</div>
                <div className="numbered-list-item-content">
                  <p className="numbered-list-text-content">
                    You provide software implementation, integrations and related IT services to your clients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="implementation-section section-wrapper">
        <div className="content-wrapper">
          <h2 className="implementation-section-title smaller">Benefits by member level</h2>

          <div className="partnership-table flexed">
            <div className="partnership-table-column">
              <span className="partnership-table-first-cell header">#</span>
              {benefits.map((item, index) => {
                return (
                  <span key={index} className="partnership-table-first-cell bold">
                    {item.title}
                  </span>
                );
              })}
            </div>
            <div className="grouped-column">
              <div className="partnership-table-column">
                <span className="partnership-table-first-cell header">Associate</span>
                {benefits.map((item, index) => {
                  return (
                    <span key={index} className="partnership-table-first-cell bold">
                      {item.associate ? (
                        <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M22 8.5L11 19.5L6 14.5"
                            stroke="#219653"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg width={28} height={28} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M20 8L8 20M8 8L20 20"
                            stroke="#EB5757"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  );
                })}
              </div>
              <div className="partnership-table-column">
                <span className="partnership-table-first-cell header">Partner</span>
                {benefits.map((item, index) => {
                  return (
                    <span key={index} className="partnership-table-first-cell bold">
                      {item.partner ? (
                        <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M22 8.5L11 19.5L6 14.5"
                            stroke="#219653"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg width={28} height={28} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M20 8L8 20M8 8L20 20"
                            stroke="#EB5757"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  );
                })}
              </div>
              <div className="partnership-table-column">
                <span className="partnership-table-first-cell header">Partner Plus</span>
                {benefits.map((item, index) => {
                  return (
                    <span key={index} className="partnership-table-first-cell bold">
                      {item["partner-plus"] ? (
                        <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M22 8.5L11 19.5L6 14.5"
                            stroke="#219653"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg width={28} height={28} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M20 8L8 20M8 8L20 20"
                            stroke="#EB5757"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="partnership-table responsive">
            <div className="partnership-table-row">
              <span className="partnership-resp-cell-full"> Associate </span>
            </div>
            {benefits.map((item, index) => {
              return (
                <div key={index} className="partnership-table-row">
                  <span className="partnership-resp-cell">{item.title}</span>
                  <span className="partnership-resp-cell contains-checkmark">
                    {item.associate ? (
                      <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M22 8.5L11 19.5L6 14.5"
                          stroke="#219653"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg width={28} height={28} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M20 8L8 20M8 8L20 20"
                          stroke="#EB5757"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="partnership-table responsive">
            <div className="partnership-table-row">
              <span className="partnership-resp-cell-full"> Partner </span>
            </div>

            {benefits.map((item, index) => {
              return (
                <div key={index} className="partnership-table-row">
                  <span className="partnership-resp-cell">{item.title}</span>
                  <span className="partnership-resp-cell contains-checkmark">
                    {item.partner ? (
                      <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M22 8.5L11 19.5L6 14.5"
                          stroke="#219653"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg width={28} height={28} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M20 8L8 20M8 8L20 20"
                          stroke="#EB5757"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="partnership-table responsive">
            <div className="partnership-table-row">
              <span className="partnership-resp-cell-full"> Partner Plus </span>
            </div>
            {benefits.map((item, index) => {
              return (
                <div key={index} className="partnership-table-row">
                  <span className="partnership-resp-cell">{item.title}</span>
                  <span className="partnership-resp-cell contains-checkmark">
                    {item["partner-plus"] ? (
                      <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M22 8.5L11 19.5L6 14.5"
                          stroke="#219653"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg width={28} height={28} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M20 8L8 20M8 8L20 20"
                          stroke="#EB5757"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="implementation-section spaced section-wrapper">
        <div className="content-wrapper">
          <h2 className="implementation-section-title smaller">Partnership responsibilities</h2>
          <div className="partnership-table flexed">
            <div className="grouped-column full">
              <div className="partnership-table-column">
                <span className="partnership-table-first-cell header">Associate</span>
                <span className="partnership-table-first-cell">2 active and paid account referrals per month</span>
                <span className="partnership-table-first-cell">1 monthly co-marketing activity</span>
                <span className="partnership-table-first-cell">Quarterly {`${appName}`} campaigns</span>
                <span className="partnership-table-first-cell">{`${appName}`} badge on website</span>
              </div>
              <div className="partnership-table-column">
                <span className="partnership-table-first-cell header">Partner</span>
                <span className="partnership-table-first-cell">10 active and paid account referrals per month</span>
                <span className="partnership-table-first-cell">2 monthly co-marketing activities</span>
                <span className="partnership-table-first-cell">Quarterly {`${appName}`} campaigns</span>
                <span className="partnership-table-first-cell">{`${appName}`} badge on website</span>
              </div>
              <div className="partnership-table-column">
                <span className="partnership-table-first-cell header">Partner Plus</span>
                <span className="partnership-table-first-cell">20 active and paid account referrals per month</span>
                <span className="partnership-table-first-cell">2 monthly co-marketing activities</span>
                <span className="partnership-table-first-cell">Quarterly {`${appName}`} campaigns</span>
                <span className="partnership-table-first-cell">{`${appName}`} badge on website</span>
              </div>
            </div>
          </div>
          <div className="partnership-table resp">
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell header">Partnership</span>
              <span className="partnership-table-second-cell header">Responsibilities</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold">Associate</span>
              <span className="partnership-table-second-cell">2 active and paid account referrals per month</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">1 monthly co-marketing activity</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">Quarterly {`${appName}`} campaigns</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">{`${appName}`} badge on website</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold">Partner</span>
              <span className="partnership-table-second-cell">10 active and paid account referrals per month</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">2 monthly co-marketing activities</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">Quarterly {`${appName}`} campaigns</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">{`${appName}`} badge on website</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold">Partner Plus</span>
              <span className="partnership-table-second-cell">20 active and paid account referrals per month</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">2 monthly co-marketing activities</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">Quarterly {`${appName}`} campaigns</span>
            </div>
            <div className="partnership-table-row">
              <span className="partnership-table-first-cell bold contains-checkmark">
                <svg width={28} height={29} viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 8.5L11 19.5L6 14.5"
                    stroke="#000516"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="partnership-table-second-cell">{`${appName}`} badge on website</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section Starts */}
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={supportIllustrationImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Continuous Support</h3>
              <p className="comparison-info-text">
                No matter your goals — whether it’s finding new clients, expanding your services, or generating passive
                software income our team will provide you with the continuous support required to ensure that you grow
                with your clients
              </p>
              <h4 className="comparison-sub-title">Benefits</h4>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Detailed product training &amp; resources</li>
                <li className="comparison-info-list-item">
                  Coaching to help your team sell {`${appName}`} to new &amp; existing clients
                </li>
                <li className="comparison-info-list-item">Dedicated account management for quota carrying partners</li>
                <li className="comparison-info-list-item">
                  A slack community for our partners to share common problems and solutions
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <h3 className="comparison-centered-title">Application Process</h3>
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={applicationIllustrationImage} alt="" />
            </div>
            <div className="comparison-info">
              <div className="comparison-app-step">
                <span className="comparison-app-number">1</span>
                <div className="comparison-numbered-content">
                  <h5 className="comparison-info-step-title">Apply</h5>
                  <p className="comparison-info-text">
                    Tell us about your organization — it only takes 2 minutes or less
                  </p>
                </div>
              </div>
              <div className="comparison-app-step">
                <span className="comparison-app-number">2</span>
                <div className="comparison-numbered-content">
                  <h5 className="comparison-info-step-title">Get approved</h5>
                  <p className="comparison-info-text">
                    A member of our partner team will review your application within a week, and welcome you to the
                    partnership
                  </p>
                </div>
              </div>
              <div className="comparison-app-step">
                <span className="comparison-app-number">3</span>
                <div className="comparison-numbered-content">
                  <h5 className="comparison-info-step-title">Get growing</h5>
                  <p className="comparison-info-text">
                    Your onboarding specialist gets you trained, certified and set up for success
                  </p>
                </div>
              </div>
              <div className="feautured-products-btn-container">
                <Link href={partnersApplicationPath} passHref>
                  <a className="button is-large feautured-products-btn">
                    <span>Join the partnership</span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImplementationPartners;
