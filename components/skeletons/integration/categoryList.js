import Skeleton from "react-loading-skeleton";

const categoryList = () => {
  return (
    <>
      {Array(8)
        .fill()
        .map((item, index) => (
          <div key={`skeleton-${index}`}>
            <li>
              <Skeleton width={140} height={10} />
            </li>
            <li className="category-list-item is-active">
              <Skeleton width={170} height={10} />
            </li>
          </div>
        ))}
    </>
  );
};

export default categoryList;
