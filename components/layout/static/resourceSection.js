import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";
import { truncate } from "../../../lib/object";
import { formatTableDateTime } from "../../../lib/dateUtil";

export default function ResourceSection({ posts }) {
  return (
    <section className="resources-section section-wrapper">
      <h2 className="resources-section-title">From Our Blog</h2>
      <section className="content-wrapper">
        {posts.map((post) => (
          <article key={post.id} className="resource-card">
            <figure
              className="resource-hero-img"
              style={{
                backgroundImage: `url(${post.feature_image})`
              }}
            />
            <Link href={getPath("blogPostPath", { slug: post.slug }).as}>
              <a className="resource-heading">{post.title}</a>
            </Link>
            <p className="resource-preview">{truncate(post.excerpt, 110)}</p>
            <div className="resource-info">
              {/* TODO:get author name */}
              <a className="resource-author">Edwin Elodimuor</a>
              <p className="resource-date-time">
                <span>{formatTableDateTime(post.created_at, "MMM DD")}</span> •{" "}
                <span title={`${post.reading_time} min read`}>{`${post.reading_time} min read`}</span>
              </p>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}

ResourceSection.propTypes = {
  posts: PropTypes.instanceOf(Array).isRequired
};
