import PropTypes from "prop-types";
import ShareItem from "./shareItem";

const ItemImage = ({ coverImage }) => {
  const itemImageStyle = {
    backgroundImage: `url(${coverImage.url})`
  };

  return (
    <>
      {coverImage.url ? (
        <div className="cover-img" style={itemImageStyle}>
          <div className="cover-image-overlay">
            <div className="overlay-content">
              <ShareItem hasImage />
            </div>
          </div>
        </div>
      ) : (
        <ShareItem />
      )}
    </>
  );
};

ItemImage.defaultProps = {
  coverImage: {}
};

ItemImage.propTypes = {
  coverImage: PropTypes.instanceOf(Object)
};

export default ItemImage;
