import PropTypes from "prop-types";

const Header = ({ data, onClose }) => {
  return (
    <header className="relay-modal-header">
      <div className="relay-modal-header-text">
        {data.sequence.attributes.name} - {data.sequenceItem.attributes.title}
      </div>
      <div className="close-button" onClick={onClose} />
    </header>
  );
};

Header.propTypes = {
  onClose: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default Header;
