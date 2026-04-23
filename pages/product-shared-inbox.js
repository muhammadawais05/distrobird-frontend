import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import { getLastThreeFeaturedPosts } from "./api/ghost";
import useAppName from "../components/hooks/useAppName";
import SharedInbox from "../containers/staticPages/sharedInbox";
import StaticPagesLayout from "../components/layout/staticPages";

import pageLayoutsStyles from "../components/css/page-layouts";

const Component = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Shared Inbox — ${appName}`}>
        <SharedInbox posts={posts} auth={auth} organizationStat={organizationStat} />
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
    props: { posts }
  };
}

export default withUser(Component);
