import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";

const Component = ({ author }) => {
  return (
    <div className="box box-author m_b_2rem">
      <div className="post-author row-flex">
        <div className="author-img">
          <img className="avatar" alt="author avatar" src={author.profile_image} />
        </div>
        <div className="author-content">
          <div className="top-author">
            <h5 className="heading-font">
              <Link
                href={
                  getPath("blogAuthorPath", {
                    slug: author.slug
                  }).as
                }
              >
                <a title={author.name} rel="author">
                  {author.name}
                </a>
              </Link>
            </h5>
          </div>
          <p className="d-none d-md-block">{author.bio}</p>
          <div className="content-social-author">
            <a target="_blank" className="author-social" href="#">
              Facebook{" "}
            </a>
            <a target="_blank" className="author-social" href="#">
              Twitter{" "}
            </a>
            <a target="_blank" className="author-social" href="#">
              {" "}
              Google +{" "}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

Component.propTypes = {
  author: PropTypes.instanceOf(Object).isRequired
};

export default Component;
