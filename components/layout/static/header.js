import Link from "next/link";
import Router from "next/router";
import PropTypes from "prop-types";
import { useSWRConfig } from "swr";
import { connect } from "react-redux";
import { useState, useEffect } from "react";

import Image from "../../image";
import getPath from "../../../config/url";
import useIsClient from "../../hooks/useIsClient";
import signOut from "../../../actions/auth/signOut";
import { CLEAR_WORSKPACE } from "../../../constants/auth";
import { landingPagePath } from "../../../lib/authOperations";
import newLogoImage from "../../../public/images/logo-new.svg";
import nameLogoImage from "../../../public/images/logo-name.svg";
import greyCloseImage from "../../../public/images/grey-close.svg";

const homePath = getPath("homePath").href;
const salesPath = getPath("salesPath").href;
const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const pricingPath = getPath("pricingPath").href;
const webChatPath = getPath("webChatPath").href;
const partnersPath = getPath("partnersPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;
const formTrackingPath = getPath("formTrackingPath").href;
const p2pCampaignsPath = getPath("p2pCampaignsPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;
// TODO
// const callDeflectionPath = getPath("callDeflectionPath").href;
// const emailAutomationPath = getPath("emailAutomationPath").href;
const customerSupportPath = getPath("customerSupportPath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const Header = ({ auth, signOut, clearRedux, organizationStat }) => {
  const isClient = useIsClient();

  const { cache } = useSWRConfig();

  const [navExtraClass, setNavExtraClass] = useState(isClient && window.pageYOffset > 50 ? " resize" : "");

  const onScroll = () => setNavExtraClass(window.pageYOffset > 50 ? " resize" : "");

  useEffect(() => {
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLogoutClick = () => {
    if (!auth.signingOut)
      signOut().then(() => {
        cache.clear(); // clear swr cache
        Router.push(getPath("homePath")).then(() => clearRedux());
      });
  };

  const onDashboardSignUp = () => {
    let path;
    if (auth.organization) {
      path = getPath(landingPagePath(auth.organization, organizationStat), {
        organization_id: auth.organization.attributes.slug
      }).as;
    } else if (auth.user) {
      path = getPath("chooseWorkSpacePath").href;
    } else {
      path = signUpPath;
    }
    Router.push(path);
  };

  const onLoginClick = () => Router.push(signInPath);

  const renderTopRightAction = () => {
    return (
      <ul className="navlist">
        <li className="navlist-item navlist-item-btn-link-container">
          {auth.user ? (
            <Link passHref href={homePath}>
              <a onClick={onLogoutClick} className="button is-outlined">
                {auth.signingOut ? "Logging Out..." : "Logout"}
              </a>
            </Link>
          ) : (
            <Link passHref href={signInPath}>
              <a onClick={onLoginClick} className="button is-outlined">
                Sign In
              </a>
            </Link>
          )}
        </li>
        <li className="navlist-item navlist-item-btn-link-container">
          <a onClick={onDashboardSignUp} className="button is-dark">
            {auth.user ? "View Dashboard" : "Sign Up"}
          </a>
        </li>
      </ul>
    );
  };

  return (
    <header className="header-section">
      <nav className="mobile-navbar">
        <section className="navbar-top">
          <Link passHref href={homePath}>
            <a className="logo-link">
              <Image alt="company logo" className="company-logo" src={newLogoImage} />
              <span>
                <Image alt="" src={nameLogoImage} />
              </span>
            </a>
          </Link>
          <div className="navbar-hamburger">
            <input type="checkbox" id="navbar-menu-toggle" className="navbar-menu-toggle" />
            <label htmlFor="navbar-menu-toggle" className="navbar-menu-toggle-label">
              <div className="navbar-hamburger-icon">
                <span className="navbar-hamburger-icon-line" />
                <span className="navbar-hamburger-icon-line" />
                <span className="navbar-hamburger-icon-line" />
              </div>
            </label>
            <section className="navbar-bottom">
              <ul className="navlist">
                <li className="navlist-item">
                  <div className="navlist-submenu-trigger">
                    <span>Solutions</span>
                  </div>
                  <ul className="navlist-submenu">
                    <li className="navlist-submenu-item header">Use cases</li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Sales</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Customer Support</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Customer Successs</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Call Center</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Operations &amp; IT</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item header">Industry</li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">B2B SaaS</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Staffing &amp; Recruiting</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Logistics</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Client Services</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Politics, Advocacy &amp; Campaigns</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Ecommerce</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="navlist-item">
                  <div className="navlist-submenu-trigger">
                    <span>Products</span>
                  </div>
                  <ul className="navlist-submenu">
                    <li className="navlist-submenu-item">
                      <Link passHref href={campaignSequencePath}>
                        <a className="navlist-link">Campaigns &amp; Sequences</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={outboundVoicePath}>
                        <a className="navlist-link">Voice</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={sharedInboxPath}>
                        <a className="navlist-link">Team Inbox</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={p2pCampaignsPath}>
                        <a className="navlist-link">SMS — p2p &amp; automated texting</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={webChatPath}>
                        <a className="navlist-link">Web Chat &amp; site visitor tracking</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={formTrackingPath}>
                        <a className="navlist-link">Form Submissions Tracking</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="navlist-item">
                  <Link passHref href={homePath}>
                    <a className="navlist-link">
                      <span>Agencies &amp; partners</span>
                    </a>
                  </Link>
                </li>
                <li className="navlist-item">
                  <Link passHref href={pricingPath}>
                    <a className="navlist-link">
                      <span>Pricing</span>
                    </a>
                  </Link>
                </li>
                <li className="navlist-item">
                  <div className="navlist-submenu-trigger">
                    <span>Categories</span>
                  </div>
                  <ul className="navlist-submenu">
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Editor's Pick</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Sales Academy</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Product Updates</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Customer stories</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">The SaaS Review (TSR)</a>
                      </Link>
                    </li>
                    <li className="navlist-submenu-item">
                      <Link passHref href={homePath}>
                        <a className="navlist-link">Resources</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="navlist-group">{renderTopRightAction()}</li>
              </ul>
            </section>
          </div>
        </section>
      </nav>
      <nav className="default-navbar">
        <section className={`navbar-bottom${navExtraClass}`}>
          <nav className="content-wrapper">
            <ul className="navlist">
              <li className="navlist-item">
                <Link passHref href={homePath}>
                  <a className="logo-link">
                    <Image alt="company logo" className="company-logo" src={newLogoImage} />
                    <span>
                      <Image alt="" src={nameLogoImage} />
                    </span>
                  </a>
                </Link>
              </li>

              <div className="nav-list-items-right">
                <div className="nav-list-items-center">
                  <li className="navlist-item">
                    <section className="navlist-dropdown">
                      <section
                        aria-haspopup="true"
                        aria-controls="solutions-dropdown-menu"
                        className="is-outlined dropdown-trigger"
                      >
                        Platform
                      </section>
                      <section className="dropdown-menu" id="solutions-dropdown-menu" role="menu">
                        <section className="dropdown-menu-content">
                          <a className="dropdown-close">
                            <Image alt="" src={greyCloseImage} />
                          </a>
                          <div className="dropdown-menu-link-tabs-container">
                            <h3 className="dropdown-menu-content-heading">All-in-one platform</h3>
                            <Link passHref href={salesPath}>
                              <a className="dropdown-menu-link-box dark">
                                <h4 className="dropdown-menu-link-title">Sales</h4>
                                <span>Increase sales, drive retention &amp; make your reps 3x more productive</span>
                              </a>
                            </Link>
                            <Link passHref href={customerSupportPath}>
                              <a className="dropdown-menu-link-box">
                                <h4 className="dropdown-menu-link-title">Customer Support</h4>
                                <span>Make customer support your competitive advantage with collaboration</span>
                              </a>
                            </Link>
                          </div>
                          <div className="dropdown-menu-link-tabs-container extended">
                            <h3 className="dropdown-menu-content-heading">Products</h3>
                            <div className="dropdown-menu-link-tabs-container-inner">
                              <Link passHref href={campaignSequencePath}>
                                <a className="dropdown-menu-link-content">
                                  <h4 className="dropdown-menu-link-content-title">Campaigns &amp; Sequences</h4>
                                  <p>Build complex multi-channel sequences to help you close more leads</p>
                                </a>
                              </Link>
                              <Link passHref href={p2pCampaignsPath}>
                                <a className="dropdown-menu-link-content">
                                  <h4 className="dropdown-menu-link-content-title">SMS - P2P &amp; Campaigns</h4>
                                  <p>Reach your customers faster with TCPA-Compliant text messaging</p>
                                </a>
                              </Link>
                              <Link passHref href={outboundVoicePath}>
                                <a className="dropdown-menu-link-content">
                                  <h4 className="dropdown-menu-link-content-title">Voice</h4>
                                  <p>Cloud-based phone system for remote sales &amp; support teams</p>
                                </a>
                              </Link>

                              <Link passHref href={webChatPath}>
                                <a className="dropdown-menu-link-content">
                                  <h4 className="dropdown-menu-link-content-title">Web Chat</h4>
                                  <p>Convert website visitors into SMS conversations</p>
                                </a>
                              </Link>
                              <Link passHref href={sharedInboxPath}>
                                <a className="dropdown-menu-link-content">
                                  <h4 className="dropdown-menu-link-content-title">Shared Inbox</h4>
                                  <p>Manage group inboxes like sales@, support@ or account@ in one place</p>
                                </a>
                              </Link>
                              <Link passHref href={formTrackingPath}>
                                <a className="dropdown-menu-link-content">
                                  <h4 className="dropdown-menu-link-content-title">Form Tracking</h4>
                                  <p>Capture &amp; automatically qualify every website form submission</p>
                                </a>
                              </Link>
                            </div>
                          </div>
                          <section className="menu-cta-wrapper">
                            <p className="cta-info">Start for free • No credit card required</p>
                          </section>
                        </section>
                        <div className="menu-details-backdrop" />
                      </section>
                    </section>
                  </li>
                  <li className="navlist-item">
                    <Link passHref href={pricingPath}>
                      <a className="navlist-link">Pricing</a>
                    </Link>
                  </li>
                  <li className="navlist-item">
                    <Link passHref href={partnersPath}>
                      <a className="navlist-link">Partners</a>
                    </Link>
                  </li>
                </div>
                <li className="navlist-group">
                  <ul className="navlist">{renderTopRightAction()}</ul>
                </li>
              </div>
            </ul>
          </nav>
        </section>
      </nav>
    </header>
  );
};

const mapDispatchToProps = (dispatch) => ({
  signOut: () => dispatch(signOut()),
  clearRedux: () => dispatch({ type: CLEAR_WORSKPACE })
});

Header.propTypes = {
  signOut: PropTypes.func.isRequired,
  clearRedux: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, mapDispatchToProps)(Header);
