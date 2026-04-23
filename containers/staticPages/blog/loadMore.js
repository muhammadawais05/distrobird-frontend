import PropTypes from "prop-types";
import { useState } from "react";

import { getPosts } from "../../../pages/api/ghost";

const Component = ({ posts, lastId, online, hasMore, includes, setPosts, pageSize }) => {
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const onLoadMoreClick = async () => {
    if (loadingMore || !online) return;

    setLoadingMore(true);
    const data = await getPosts({
      limit: pageSize,
      include: includes,
      filter: `id:<${lastId}`,
      order: "published_at DESC"
    });

    if (!data || data.meta.pagination.next === null) setCanLoadMore(false);
    if (data?.length) setPosts([...posts, ...data]);
    setLoadingMore(false);
  };

  return (
    hasMore &&
    canLoadMore && (
      <ul className="page-numbers heading">
        <li>
          <a className="page-numbers" onClick={onLoadMoreClick}>
            {loadingMore ? (
              "Loading..."
            ) : (
              <>
                Load more <i className="icon-down-open-big" />
              </>
            )}
          </a>
        </li>
      </ul>
    )
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  hasMore: PropTypes.bool.isRequired,
  setPosts: PropTypes.func.isRequired,
  lastId: PropTypes.string.isRequired,
  includes: PropTypes.string.isRequired,
  pageSize: PropTypes.number.isRequired,
  posts: PropTypes.instanceOf(Array).isRequired
};

export default Component;
