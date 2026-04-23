import PropTypes from "prop-types";
import { useRouter } from "next/router";

import Loading from "./loading";
import BlogLayout from "../../components/layout/blog";
import withUser from "../../containers/hocs/withUser";
import Post from "../../containers/staticPages/blog/post";
import useAppName from "../../components/hooks/useAppName";
import { showPost, getPosts, revalidateAfter } from "../api/ghost";

const Component = ({ auth, post, online, relatedPosts, organizationStat }) => {
  const router = useRouter();

  const appName = useAppName();

  // If the page is not yet generated, this will be displayed initially until getStaticProps() finishes running
  if (router.isFallback) return <Loading />;

  return (
    <BlogLayout title={`Sales Engagement Platform — ${appName}`}>
      <Post auth={auth} post={post} online={online} relatedPosts={relatedPosts} organizationStat={organizationStat} />
    </BlogLayout>
  );
};

Component.defaultProps = {
  post: null
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  post: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  relatedPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export async function getStaticPaths() {
  const allPosts = await getPosts({ limit: "all", fields: "slug" });
  const paths = (allPosts || []).map(({ slug }) => ({ params: { slug } }));
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  let relatedPosts;
  const post = await showPost({ slug: params.slug, include: "authors,tags" });
  if (post) {
    const tags = post.tags.map((tag) => tag.slug).join(",");
    relatedPosts = await getPosts({
      limit: "3",
      include: "authors",
      filter: `tag:[${tags}]`,
      order: "published_at DESC"
    });
  }
  const res = {
    props: { post: post || null, relatedPosts: relatedPosts || [] }
  };
  if (post) res.revalidate = revalidateAfter;
  return res;
}

export default withUser(Component);
