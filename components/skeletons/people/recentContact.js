import Skeleton from "react-loading-skeleton";

const RecentContacts = () => (
  <>
    <div className="recent-contact qtip tip-bottom">
      <Skeleton circle height={25} width={25} />
    </div>

    <div className="recent-contact qtip tip-bottom">
      <Skeleton circle height={25} width={25} />
    </div>
  </>
);

export default RecentContacts;
