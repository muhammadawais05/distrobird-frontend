import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import { getLastThreeFeaturedPosts } from "./api/ghost";
import useAppName from "../components/hooks/useAppName";
import EarlyStage from "../containers/staticPages/earlyStage";
import StaticPagesLayout from "../components/layout/staticPages";

import altoFormsStyles from "../components/css/alto-forms";
import pageLayoutsStyles from "../components/css/page-layouts";

const Component = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Early Stage — ${appName}`}>
        <EarlyStage posts={posts} auth={auth} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{altoFormsStyles}</style>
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
