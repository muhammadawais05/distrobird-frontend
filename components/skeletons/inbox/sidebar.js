import PropTypes from "prop-types";

import LineSkeleton from "./line";

const Sidebar = ({ rows, width, height }) => {
  return Array(rows)
    .fill()
    .map((_, index) => (
      <li className="sidebar-menu-item" key={`skeleton-${index}`}>
        <a>
          <LineSkeleton width={width} height={height} />
          <LineSkeleton width={20} height={height} />
        </a>
      </li>
    ));
};

Sidebar.propTypes = {
  rows: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired
};

export default Sidebar;
