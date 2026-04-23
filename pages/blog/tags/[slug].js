import PropTypes from "prop-types";
import { useRouter } from "next/router";

import Loading from "../loading";
import withUser from "../../../containers/hocs/withUser";
import BlogLayout from "../../../components/layout/blog";
import useAppName from "../../../components/hooks/useAppName";
import Tag from "../../../containers/staticPages/blog/tag/show";
import { showTag, getTags, getPosts, revalidateAfter } from "../../api/ghost";

const pageSize = 1;
const includes = "authors";

const Component = ({ auth, online, tag, latestPosts, organizationStat }) => {
  const appName = useAppName();

  const router = useRouter();

  // If the page is not yet generated, this will be displayed initially until getStaticProps() finishes running
  if (router.isFallback) return <Loading />;

  return (
    <BlogLayout title={`Sales Engagement Platform — ${appName}`}>
      <Tag
        tag={tag}
        auth={auth}
        online={online}
        includes={includes}
        pageSize={pageSize}
        latestPosts={latestPosts}
        organizationStat={organizationStat}
      />
    </BlogLayout>
  );
};

Component.defaultProps = {
  tag: null
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  latestPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

// This function gets called at build time
export async function getStaticPaths() {
  const allTags = await getTags({ limit: "all", fields: "slug" });
  const paths = (allTags || []).map(({ slug }) => ({ params: { slug } }));
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  let latestPosts;
  const tag = await showTag({ slug: params.slug });
  if (tag) {
    latestPosts = await getPosts({
      include: includes,
      limit: pageSize + 1,
      order: "published_at DESC",
      filter: `tag:${params.slug}`
    });
  }
  const res = {
    props: { tag: tag || null, latestPosts: latestPosts || [] }
  };
  if (tag) res.revalidate = revalidateAfter;
  return res;
}

export default withUser(Component);
