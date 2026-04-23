import PropTypes from "prop-types";
import { useRouter } from "next/router";

import Loading from "../loading";
import withUser from "../../../containers/hocs/withUser";
import BlogLayout from "../../../components/layout/blog";
import useAppName from "../../../components/hooks/useAppName";
import Author from "../../../containers/staticPages/blog/author/show";
import { getPosts, getAuthors, showAuthor, revalidateAfter } from "../../api/ghost";

const pageSize = 12;
const includes = "tags";

const Component = ({ auth, author, online, latestPosts, popularPosts, organizationStat }) => {
  const appName = useAppName();

  const router = useRouter();

  // If the page is not yet generated, this will be displayed initially until getStaticProps() finishes running
  if (router.isFallback) return <Loading />;

  return (
    <BlogLayout title={`Sales Engagement Platform — ${appName}`}>
      <Author
        auth={auth}
        online={online}
        author={author}
        includes={includes}
        pageSize={pageSize}
        latestPosts={latestPosts}
        popularPosts={popularPosts}
        organizationStat={organizationStat}
      />
    </BlogLayout>
  );
};

Component.defaultProps = {
  author: null
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  author: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  latestPosts: PropTypes.instanceOf(Object).isRequired,
  popularPosts: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

// This function gets called at build time
export async function getStaticPaths() {
  const allAuthors = await getAuthors({ limit: "all", fields: "slug" });
  const paths = (allAuthors || []).map(({ slug }) => ({ params: { slug } }));
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  let latestPosts;
  let popularPosts;
  const author = await showAuthor({ slug: params.slug });
  if (author) {
    popularPosts = await getPosts({
      limit: "4",
      include: "authors",
      filter: "tag:popular",
      order: "published_at DESC"
    });
    latestPosts = await getPosts({
      limit: pageSize,
      include: includes,
      order: "published_at DESC",
      filter: `author:${params.slug}`
    });
  }
  const res = {
    props: {
      author: author || null,
      latestPosts: latestPosts || [],
      popularPosts: popularPosts || []
    }
  };
  if (author) res.revalidate = revalidateAfter;
  return res;
}

export default withUser(Component);
