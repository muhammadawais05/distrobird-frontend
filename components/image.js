import PropTypes from "prop-types";
import NextImage from "next/future/image";

const VALID_FORMATS = ["jpg", "png", "webp", "avif"];

const Image = ({ src, alt, width, onClick, className }) => {
  const imageFormat = src.src?.split(".").pop();
  const canBlur = VALID_FORMATS.includes(imageFormat);

  return (
    <NextImage
      src={src}
      alt={alt}
      width={width}
      onClick={onClick}
      className={className}
      placeholder={canBlur && "blur"}
    />
  );
};

Image.defaultProps = {
  alt: "",
  className: "",
  width: undefined,
  onClick: undefined
};

Image.propTypes = {
  alt: PropTypes.string,
  width: PropTypes.number,
  onClick: PropTypes.func,
  className: PropTypes.string,
  src: PropTypes.instanceOf(Object).isRequired
};

export default Image;
