import Head from "next/head";
import PropTypes from "prop-types";
import { useRef } from "react";
import { connect } from "react-redux";
import Parser from "html-react-parser";
import { withRouter } from "next/router";

import Header from "../common/header";
import getPath from "../../config/url";
import Image from "../../components/image";
import NgpVanOptions from "./ngpVan/ngpVanOption";
import StripeOptions from "./stripe/stripeOptions";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import { showIntegration } from "../../actions/integrations";
import NGPCardInfoSkeleton from "../../components/skeletons/integration/NGPCardInfo";
import DescriptionSkeleton from "../../components/skeletons/integration/description";

const integrationOptions = {
  stripe: StripeOptions,
  "ngp-van": NgpVanOptions
};

const Integration = ({ auth, online, router, showIntegration }) => {
  const {
    query: { integration_id: integrationId }
  } = router;
  const baseUrl = useRef("");

  if (baseUrl.current === "" && auth.organization?.id && integrationId) {
    baseUrl.current = getPath("showIntegrationPath", {
      id: integrationId,
      organization_id: auth.organization.id
    }).as;
  }

  const fetchOn = () => {
    if (integrationId && auth.organization) return true;

    throw new Error("incomplete parameters");
  };

  const { data } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl: baseUrl.current,
    fetcher: showIntegration
  });

  const renderDescription = ({ attributes: { description } }) => {
    return <div className="integration-details-body">{data?.data?.data ? Parser(description) : ""}</div>;
  };

  const renderScreenshots = ({ attributes: { images } }) => {
    return (
      <div className="integration-details-body">
        {images.map((image, index) => {
          if (index > 0) {
            return <img alt="" src={image} key={`${image}-${index}`} className="integration-screenshot" />;
          }
          return "";
        })}
      </div>
    );
  };

  const renderLogo = ({ attributes: { images } }) => {
    return (
      <div className="integration-logo-wrapper">
        <img alt="" src={images[0]} className="integration-logo" />
      </div>
    );
  };

  const renderOptions = ({ attributes: { slug } }) => {
    const IntegrationOption = integrationOptions[slug];
    return <IntegrationOption auth={auth} online={online} integration_slug={slug} integrationId={integrationId} />;
  };

  const renderIntegrationCardInfo = ({ attributes: { name } }) => {
    return (
      <>
        <h6 className="integration-name">{name}</h6>
        {/*<p className="integration-category">*/}
        {/*  {data?.data?.data ? data.data.data.attributes.description : ""}{" "}*/}
        {/*   Switch to category */}
        {/*</p>*/}
      </>
    );
  };

  const renderDescriptionSkeleton = () => {
    return <DescriptionSkeleton />;
  };

  const renderScreenshotsSkeleton = () => {
    return <></>;
  };

  const renderLogoSkeleton = () => {
    return <></>;
  };

  const renderOptionsSkeleton = () => {
    return <></>;
  };

  const renderIntegrationCardInfoSkeleton = () => {
    return <NGPCardInfoSkeleton isDetailView />;
  };

  const renderTitle = ({ attributes: { name } }) => {
    return (
      <Head>
        <title>{`Integrations | ${name}`}</title>
      </Head>
    );
  };

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} title="Integrations" />
      <section className="dashboard-body">
        <section className="integrations-content-wrapper for-details">
          <SuspenseComponent
            hasData
            auth={auth}
            skeleton={() => <></>}
            component={renderTitle}
            data={data?.data?.data || undefined}
          />
          <div className="integration-details-wrapper">
            <div className="integration-details-container">
              <div className="integration-details-block">
                <div className="integration-details-header">
                  <h6 className="header-text">Description</h6>
                </div>
                <SuspenseComponent
                  hasData
                  auth={auth}
                  component={renderDescription}
                  data={data?.data?.data || undefined}
                  skeleton={renderDescriptionSkeleton}
                />
              </div>
              <div className="integration-details-block for-screenshots">
                <div className="integration-details-header">
                  <h6 className="header-text">Screenshots</h6>
                </div>
                <SuspenseComponent
                  hasData
                  auth={auth}
                  component={renderScreenshots}
                  data={data?.data?.data || undefined}
                  skeleton={renderScreenshotsSkeleton}
                />
              </div>
            </div>
            <div className="integration-block-container">
              <div className="integration-block-wrapper">
                <div className="integration-block">
                  <div className="integration-block-content">
                    <SuspenseComponent
                      hasData
                      auth={auth}
                      component={renderLogo}
                      skeleton={renderLogoSkeleton}
                      data={data?.data?.data || undefined}
                    />
                    <SuspenseComponent
                      hasData
                      auth={auth}
                      data={data?.data?.data || undefined}
                      component={renderIntegrationCardInfo}
                      skeleton={renderIntegrationCardInfoSkeleton}
                    />
                    <SuspenseComponent
                      hasData
                      auth={auth}
                      component={renderOptions}
                      skeleton={renderOptionsSkeleton}
                      data={data?.data?.data || undefined}
                    />
                  </div>
                </div>
                <p className="integration-terms-links">
                  <a className="integration-terms-link">Privacy policy</a> •{" "}
                  <a className="integration-terms-link">Terms of service</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
    </section>
  );
};

Integration.propTypes = {
  online: PropTypes.bool.isRequired,
  showIntegration: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(connect(null, { showIntegration })(Integration));
