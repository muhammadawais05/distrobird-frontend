import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import useAppName from "../components/hooks/useAppName";
import { getLastThreeFeaturedPosts } from "./api/ghost";
import StaticPagesLayout from "../components/layout/staticPages";
import PoliticsAdvocacyCampaigns from "../containers/staticPages/politicsAdvocacyCampaigns";

import pageLayoutsStyles from "../components/css/page-layouts";

const Component = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Politics Advocacy Campaigns — ${appName}`}>
        <PoliticsAdvocacyCampaigns posts={posts} auth={auth} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{pageLayoutsStyles}</style>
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
    props: { posts },
    revalidate: 3600
  };
}

export default withUser(Component);
