import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../../config/url";
import { formatTableDateTime } from "../../../../lib/dateUtil";

const Component = ({ post }) => {
  const authorPath = getPath("blogAuthorPath", {
    slug: post.primary_author.slug
  }).as;

  return (
    <div className="entry-header">
      <div className="mb-5">
        <h1 className="entry-title m_b_2rem">{post.title}</h1>
        <div className="entry-meta align-items-center">
          <Link href={authorPath}>
            <a className="author-avatar">
              <img src={post.primary_author.profile_image} alt="" />
            </a>
          </Link>

          <Link href={authorPath}>
            <a>{post.primary_author.name}</a>
          </Link>

          {/* in{" "}          <a href="archive.html">OneZero</a> */}
          <br />
          <span>{formatTableDateTime(post.created_at, "MMM DD")}</span>
          <span className="middotDivider"></span>
          <span className="readingTime" title={`${post.reading_time} min read`}>
            {post.reading_time} min read
          </span>
        </div>
      </div>
    </div>
  );
};

Component.propTypes = {
  post: PropTypes.instanceOf(Object).isRequired
};

export default Component;
