import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";
import { formatTableDateTime } from "../../../lib/dateUtil";

const Component = ({ post, count }) => {
  return (
    <li className="d-flex">
      <div className="post-count">{count}</div>
      <div className="post-content">
        <h5 className="entry-title mb-3">
          <Link
            href={
              getPath("blogPostPath", {
                slug: post.slug
              }).as
            }
          >
            <a>{post.title}</a>
          </Link>
        </h5>
        <div className="entry-meta align-items-center">
          <Link
            href={
              getPath("blogAuthorPath", {
                slug: post.primary_author.slug
              }).as
            }
          >
            <a>{post.primary_author.name}</a>
          </Link>
          {/* in{" "}          <a href="archive.html">Elemental</a> */}
          <br />
          <span>{formatTableDateTime(post.created_at, "MMM DD")}</span>
          <span className="middotDivider"></span>
          <span className="readingTime" title={`${post.reading_time} min read`}>
            {post.reading_time} min read
          </span>
        </div>
      </div>
    </li>
  );
};

Component.propTypes = {
  count: PropTypes.string.isRequired,
  post: PropTypes.instanceOf(Object).isRequired
};

export default Component;
