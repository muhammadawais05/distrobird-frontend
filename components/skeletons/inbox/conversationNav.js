import Skeleton from "react-loading-skeleton";

const ConversationNav = () => {
  return (
    <>
      <div className="header-action dropdown tags">
        <button
          type="button"
          aria-haspopup="true"
          aria-controls="dropdown-menu3"
          className="button is-outlined dropdown-trigger"
        >
          <span>
            <Skeleton width={80} height={15} />
          </span>
        </button>
      </div>
      <div className="header-action dropdown sort">
        <button
          type="button"
          aria-haspopup="true"
          aria-controls="dropdown-menu3"
          className="button is-outlined dropdown-trigger sort more-actions"
        >
          <Skeleton width={25} height={25} />
        </button>
      </div>
    </>
  );
};

export default ConversationNav;
