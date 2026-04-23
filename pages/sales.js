import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import Sales from "../containers/staticPages/sales";
import { getLastThreeFeaturedPosts } from "./api/ghost";
import useAppName from "../components/hooks/useAppName";
import StaticPagesLayout from "../components/layout/staticPages";

import pricingStyles from "../components/css/pricing";
import relayFormsStyles from "../components/css/relay-forms";
import relayModalsStyles from "../components/css/relay-modals";
import pageLayoutsStyles from "../components/css/page-layouts";

const Component = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Sales — ${appName}`}>
        <Sales posts={posts} auth={auth} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{pageLayoutsStyles}</style>
      <style jsx>{pricingStyles}</style>
      <style jsx>{relayFormsStyles}</style>
      <style jsx>{relayModalsStyles}</style>
    </>
  );
};

Component.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export async function getStaticProps() {
  const posts = await getLastThreeFeaturedPosts();

  return {
    props: { posts }
  };
}

export default withUser(Component);
