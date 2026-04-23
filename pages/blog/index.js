import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import BlogLayout from "../../components/layout/blog";
import { getPosts, revalidateAfter } from "../api/ghost";
import useAppName from "../../components/hooks/useAppName";
import BlogIndex from "../../containers/staticPages/blog/posts";

const pageSize = 12;
const includes = "authors,tags";

const Component = ({
  auth,
  online,
  otherPosts,
  editorsPosts,
  popularPosts,
  trendingPosts,
  mostRecentPosts,
  organizationStat
}) => {
  const appName = useAppName();

  return (
    <BlogLayout title={`Sales Engagement Platform — ${appName}`}>
      <BlogIndex
        auth={auth}
        online={online}
        includes={includes}
        pageSize={pageSize}
        otherPosts={otherPosts}
        popularPosts={popularPosts}
        editorsPosts={editorsPosts}
        trendingPosts={trendingPosts}
        mostRecentPosts={mostRecentPosts}
        organizationStat={organizationStat}
      />
    </BlogLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  otherPosts: PropTypes.instanceOf(Array).isRequired,
  popularPosts: PropTypes.instanceOf(Array).isRequired,
  editorsPosts: PropTypes.instanceOf(Array).isRequired,
  trendingPosts: PropTypes.instanceOf(Array).isRequired,
  mostRecentPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export async function getStaticProps() {
  const mostRecentPosts = await getPosts({
    limit: pageSize,
    include: includes,
    order: "published_at DESC"
  });

  const editorsPosts = await getPosts({
    limit: "4",
    include: "authors",
    filter: "tag:editors",
    order: "published_at DESC"
  });

  const trendingPosts = await getPosts({
    limit: "4",
    include: "authors",
    filter: "tag:trending",
    order: "published_at DESC"
  });

  const otherPosts = await getPosts({
    limit: "4",
    include: "authors",
    order: "published_at DESC",
    filter: "tag:-[trending,editors,popular]+featured:false"
  });

  const popularPosts = await getPosts({
    limit: "4",
    include: "authors",
    filter: "tag:popular",
    order: "published_at DESC"
  });

  return {
    revalidate: revalidateAfter,
    props: {
      otherPosts: otherPosts || [],
      editorsPosts: editorsPosts || [],
      popularPosts: popularPosts || [],
      trendingPosts: trendingPosts || [],
      mostRecentPosts: mostRecentPosts || []
    }
  };
}

export default withUser(Component);
