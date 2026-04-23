import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid"; // todo
import { connect } from "react-redux";
import { Field } from "react-final-form";
import CopyToClipboard from "react-copy-to-clipboard";

import { url } from "../../../../lib/object";
import Image from "../../../../components/image";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import { numberWithCommas, numberWithCommas2 } from "../../../../lib/number";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import icons8FileGreyImage from "../../../../public/images/icons8-file-grey.svg";
import icons8PhoneGreyImage from "../../../../public/images/icons8-phone-grey.svg";
import icons8CalendarGreyImage from "../../../../public/images/icons8-calendar-grey.svg";

const RightSideCalculator = ({ result, values, openToastr, onClickReset }) => {
  const monthly = values.weekly_check;

  // todo function for share your link button
  const onCopy = () => {
    // openToastr({
    //   static: [
    //     {
    //       id: uuidv4(),
    //       autoDismiss: true,
    //       resource: "static",
    //       component: () => <>copied</>,
    //       wrapperClassName: "notification-card"
    //     }
    //   ]
    // });
  };

  const getUrl = () => {
    const { income, average_deal, commission_rate, number_of_weeks, number_of_prospects } = result;
    return `${url}${
      window.location.pathname
    }?req=${!!monthly}|${income}|${average_deal}|${commission_rate}|${number_of_weeks}|${number_of_prospects}`;
  };

  return (
    <div className="calc-container-right">
      <div className="calc-result-container">
        <div className="calc-result-header">
          <span className={`${!values.weekly_check ? "active" : ""} left`}>Weekly</span>

          <div className="toggle-block">
            <Field className="check" name="weekly_check" component={CheckboxSlider} labelClassName="toggle-text" />
          </div>
          <span className={`${values.weekly_check ? "active" : ""} right`}>Monthly</span>
        </div>
        <h3 className="calc-title smaller">Your action plan</h3>
        <p className="calc-text">Here is what you need to do to reach your income goals</p>
        <div className="calc-val-container">
          <div className="calc-flex-container">
            <span className="calc-key">Contact</span>
            <span className="calc-value">
              <b>
                {result
                  ? numberWithCommas2(monthly ? Math.round(result.prospects) : Math.round(result.prospects / 4.0))
                  : 0}
                &nbsp;
              </b>
              Prospects{`${monthly ? "/mo" : "/wk"}`}
            </span>
          </div>
          <div className="calc-flex-container">
            <span className="calc-key">Call</span>
            <span className="calc-value">
              <b>
                {result
                  ? numberWithCommas2(monthly ? Math.round(result.customers) : Math.round(result.customers / 4.0))
                  : 0}
                &nbsp;
              </b>
              Customers
            </span>
          </div>
          <div className="calc-flex-container">
            <span className="calc-key">Sell</span>
            <span className="calc-value">
              <b>
                {result ? numberWithCommas(monthly ? result.sell : result.sell / 4.0) : numberWithCommas(0)}
                &nbsp;
              </b>
              {`${monthly ? "/mo" : "/wk"}`}
            </span>
          </div>
        </div>
        <div className="calc-total">
          <span className="calc-tagged">Earn</span>
          <span className="calc-currency-wrap">
            <b>$</b>
            <span className="calc-currency large">
              {result ? numberWithCommas2((monthly ? result.earn : result.earn / 4.0).toFixed(2)) : 0}
              &nbsp;
            </span>
            {`${monthly ? "/mo" : "/wk"}`}
          </span>
        </div>
        <div className="calc-info-container">
          <h4 className="calc-info-title">This is how your day should look like</h4>
          <div className="calc-flex-container info">
            <span className>
              <Image alt="calls" className="calc-icon" src={icons8PhoneGreyImage} />
              {result
                ? numberWithCommas2(monthly ? Math.round(result.customers) : Math.round(result.customers / 4.0))
                : 0}
              {" Phone calls"}
            </span>
            <span className>
              <Image alt="meetings" className="calc-icon" src={icons8CalendarGreyImage} />
              {result
                ? numberWithCommas2(
                    monthly ? Math.round(result.customers * 0.75) : Math.round((result.customers / 4.0) * 0.75)
                  )
                : 0}
              {" Meetings"}
            </span>
            <span className>
              <Image alt="proposals" className="calc-icon" src={icons8FileGreyImage} />
              {result
                ? numberWithCommas2(
                    monthly ? Math.round(result.customers * 0.75) : Math.round((result.customers / 4.0) * 0.75)
                  )
                : 0}
              {" Proposals"}
            </span>
          </div>
        </div>
        <button type="button" onClick={onClickReset} className="button calc-button is-large is-fullwidth is-dark">
          Calculate again
        </button>
        {result ? (
          <CopyToClipboard onCopy={onCopy} text={getUrl()}>
            <div className="calc-centered">
              <a className="calc-link">Share your results</a>
            </div>
          </CopyToClipboard>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

RightSideCalculator.defaultProps = {
  result: undefined
};

RightSideCalculator.propTypes = {
  result: PropTypes.instanceOf(Object),
  openToastr: PropTypes.func.isRequired,
  onClickReset: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr })(RightSideCalculator);
