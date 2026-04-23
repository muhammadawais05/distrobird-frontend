import NGPCard from "./NGPCard";

const cardList = () => {
  return (
    <>
      {Array(8)
        .fill()
        .map((item, index) => (
          <div key={`skeleton-${index}`} className="integration-block">
            <NGPCard />
          </div>
        ))}
    </>
  );
};

export default cardList;
