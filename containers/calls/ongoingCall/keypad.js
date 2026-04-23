import PropTypes from "prop-types";

const Keypad = ({ online, telnyxCall }) => {
  const sendDtmf = (digit) => {
    if (!online) return;

    telnyxCall?.dtmf(`${digit}`);
  };

  return (
    <div>
      <div className="dropdown-menu number-pad is-opened">
        <div className="dropdown-content">
          <div className="dropdown-menu-body">
            <div className="number-pad-wrapper">
              <div className="number-pad">
                <div className="number-pad-row">
                  <div className="number-key">
                    <p onClick={() => sendDtmf(1)} className="number-key-top">
                      1
                    </p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(2)} className="number-key-top">
                      2
                    </p>
                    <p className="number-key-btm">ABC</p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(3)} className="number-key-top">
                      3
                    </p>
                    <p className="number-key-btm">DEF</p>
                  </div>
                </div>
                <div className="number-pad-row">
                  <div className="number-key">
                    <p onClick={() => sendDtmf(4)} className="number-key-top">
                      4
                    </p>
                    <p className="number-key-btm">GHI</p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(5)} className="number-key-top">
                      5
                    </p>
                    <p className="number-key-btm">JKL</p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(6)} className="number-key-top">
                      6
                    </p>
                    <p className="number-key-btm">MNO</p>
                  </div>
                </div>
                <div className="number-pad-row">
                  <div className="number-key">
                    <p onClick={() => sendDtmf(7)} className="number-key-top">
                      7
                    </p>
                    <p className="number-key-btm">PQRS</p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(8)} className="number-key-top">
                      8
                    </p>
                    <p className="number-key-btm">TUV</p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(9)} className="number-key-top">
                      9
                    </p>
                    <p className="number-key-btm">WXYZ</p>
                  </div>
                </div>
                <div className="number-pad-row">
                  <div className="number-key">
                    <p
                      onClick={() => sendDtmf("*")}
                      className="number-key-top no-bg for-star"
                    >
                      *
                    </p>
                  </div>
                  <div className="number-key">
                    <p onClick={() => sendDtmf(0)} className="number-key-top">
                      0
                    </p>
                  </div>
                  <div className="number-key">
                    <p
                      onClick={() => sendDtmf("#")}
                      className="number-key-top no-bg"
                    >
                      #
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Keypad.defaultProps = {
  telnyxCall: undefined
};

Keypad.propTypes = {
  online: PropTypes.bool.isRequired,
  telnyxCall: PropTypes.instanceOf(Object)
};

export default Keypad;
