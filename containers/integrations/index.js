import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useMemo } from "react";

import Header from "../common/header";
import getPath from "../../config/url";
import CategoryTypes from "./categoryTypes";
import useWithSwrPages from "../../components/swr/withSwrPages";
import getIntegrations from "../../actions/integrations/getIntegrations";
import CardListSkeleton from "../../components/skeletons/integration/cardList";

const IntegrationIndex = ({ auth, getIntegrations, online }) => {
  const [params, setParams] = useState({});

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("integrationsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data, isLoadingMore } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    resource: "integration",
    fetcher: getIntegrations
  });

  const integrationIds = useMemo(() => {
    return Object.keys(data?.integration || {}).reverse();
  }, [data?.integration]);

  const getParams = (filterParam) => setParams(filterParam);

  const renderIntegrationItems = (isLoadingMore) => {
    if (!auth.user || !data?.meta) {
      return <CardListSkeleton />;
    }

    if (integrationIds.length) {
      let integrationAttrs = null;
      const items = data?.integration;

      return integrationIds.map((id) => {
        integrationAttrs = items[id].attributes;

        return (
          <div key={id} className="integration-block">
            <div className="integration-block-content">
              <div className="integration-logo-wrapper">
                <img alt="" className="integration-logo" src={integrationAttrs.images[0]} />
              </div>
              <h6 className="integration-name">{integrationAttrs.name}</h6>

              <Link
                className="integration-details-link"
                href={{
                  pathname: getPath("integrationPath", {
                    integration_slug: integrationAttrs.slug,
                    organization_id: auth.organization.attributes.slug
                  }).as,
                  query: { integration_id: id }
                }}
              >
                <a>View Details</a>
              </Link>
            </div>
          </div>
        );
      });
    }
    if (!isLoadingMore) return <p>No Integrations to display!</p>;
  };

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} title="Integrations" />
      <section className="dashboard-body">
        <section className="integrations-content-wrapper">
          <CategoryTypes auth={auth} online={online} getParams={getParams} />
          <div className="integration-block-container">
            <div className="integration-block-wrapper">{renderIntegrationItems(isLoadingMore)}</div>
          </div>
        </section>
      </section>
    </section>
  );
};

IntegrationIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  getIntegrations: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getIntegrations })(IntegrationIndex);
