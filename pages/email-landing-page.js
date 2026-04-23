import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import useAppName from "../components/hooks/useAppName";
import { getLastThreeFeaturedPosts } from "./api/ghost";
import StaticPagesLayout from "../components/layout/staticPages";
import EmailLandingPage from "../containers/staticPages/emailLandingPage";

// NOTE: at this time, the homepage and email landing page are functionally the same. Changes here might be needed on the other page

const Component = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <StaticPagesLayout title={`Sales Engagement Platform — ${appName}`}>
      <EmailLandingPage posts={posts} auth={auth} organizationStat={organizationStat} />
    </StaticPagesLayout>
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
