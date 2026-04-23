import { Component } from "react";
import PropTypes from "prop-types";

// NOTE: fast refresh ends up clearing the pooledElements

class DateDisplay extends Component {
  static pooledTimer = null;
  static pooledElements = [];

  constructor(props) {
    super(props);
    this.state = {};
  }

  static startPooledTimer(interval = 10000) {
    DateDisplay.clearPooledTimer();
    DateDisplay.pooledTimer = setInterval(() => {
      DateDisplay.pooledElements.forEach(element => element.update());
    }, interval);
  }

  /**
   * Stops the pooled timer
   */
  static clearPooledTimer() {
    if (DateDisplay.pooledTimer) {
      clearInterval(DateDisplay.pooledTimer);
      DateDisplay.pooledTimer = null;
      // NOTE: a fix for fast refresh resetting pooledElements
      if (process.env.NODE_ENV !== "development")
        DateDisplay.pooledElements = [];
    }
  }

  /**
   * Adds a DateDisplay instance to the pooled elements list
   *
   * @param {DateDisplay|React.Component} element
   */
  static pushPooledElement(element) {
    if (!(element instanceof DateDisplay)) {
      // console.error("Element not an instance of DateDisplay.");
      return;
    }
    if (DateDisplay.pooledElements.indexOf(element) === -1) {
      DateDisplay.pooledElements.push(element);
    }
  }

  /**
   * Removes a DateDisplay instance from the pooled elements list
   *
   * @param {DateDisplay|React.Component} element
   */
  static removePooledElement(element) {
    const index = DateDisplay.pooledElements.indexOf(element);
    if (index !== -1) {
      DateDisplay.pooledElements.splice(index, 1);
    }
  }

  componentDidMount() {
    if (DateDisplay.pooledTimer) {
      DateDisplay.removePooledElement(this); // this might not be necessary
      DateDisplay.pushPooledElement(this);
    }
  }

  update() {
    this.setState({});
  }

  render() {
    return this.props.callback();
  }
}

DateDisplay.propTypes = {
  callback: PropTypes.func.isRequired
};

export default DateDisplay;
