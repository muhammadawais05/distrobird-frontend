import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";
import { useState } from "react";

import Pages from "./pages";
import { search } from "../../../lib/searchables";
import EmptystatesStyle from "../../../components/css/empty-states";
import updateNavigatorSlideOut from "../../../actions/slideOuts/updateNavigatorSlideOut";

const Navigator = ({ auth, organizationStat }) => {
  const dispatch = useDispatch();

  const [results, setResults] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const onChange = (event) => {
    const { value } = event.target;
    setInputValue(value);
    const text = value.trim();
    setResults(text ? search(text) : []);
  };

  const closeSlideout = () => dispatch(updateNavigatorSlideOut({ showSlideOut: false, children: undefined }));

  return (
    <>
      <header className="navigator-header-wrapper">
        <h5 className="navigator-header">Navigation</h5>
        <div onClick={closeSlideout} className="close-button" />
        <div className="control has-icons-right">
          <input
            autoFocus
            type="text"
            value={inputValue}
            onChange={onChange}
            placeholder="Search..."
            className="input is-rounded is-small search-field"
          />
          <span className="icon is-right search-icon">
            <i className="fas fa-search" />
          </span>
        </div>
      </header>
      <section className="navigator-item-wrapper">
        {inputValue ? (
          <>
            {results.length ? (
              results.map((result) => {
                return (
                  <a
                    key={result.label}
                    onClick={() => {
                      closeSlideout();
                      result.onClick({ auth });
                    }}
                    className="navigator-item for-results"
                  >
                    <div className="results-item">{result.label}</div>
                  </a>
                );
              })
            ) : (
              <>
                <section className="illustration-wrapper small">
                  <i className="fas fa-search empty-state-illustration with-fa" />
                  <h3 className="empty-state-header">No results found</h3>
                </section>
                <div className="wrapper-gradient" />
              </>
            )}
          </>
        ) : (
          <Pages auth={auth} closeSlideout={closeSlideout} organizationStat={organizationStat} />
        )}
      </section>
      <style jsx>{EmptystatesStyle}</style>
    </>
  );
};

Navigator.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth, organizationStat }) => ({
  auth,
  organizationStat
});

export default connect(mapStateToProps)(Navigator);
