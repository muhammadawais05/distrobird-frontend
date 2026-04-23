import PropTypes from "prop-types";

import Assign from "./assign";
import Filter from "./filter";
import MoreOptions from "./moreOptions";

const Header = ({ auth, path, online, params, showStats, selectedConversation }) => {
  // todo it is possible for conversation to not be defined if the user has no conversation.. so need to added a loading check and isreaching end i think
  return (
    <header className="conversation-content-header">
      <div className="header-actions">
        <Assign auth={auth} online={online} selectedConversation={selectedConversation} />
        <Filter auth={auth} path={path} online={online} params={params} selectedConversation={selectedConversation} />
        <MoreOptions showStats={showStats} selectedConversation={selectedConversation} />
      </div>
    </header>
  );
};

Header.defaultProps = {
  selectedConversation: null
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  showStats: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object)
};

export default Header;
