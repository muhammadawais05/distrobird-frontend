import PropTypes from "prop-types";

import ToastrBox from "./toastrBox";
import AnimationWrapper from "../animations/animationWrapper";
import NotificationWrapper from "../animations/notificationWrapper";

const ToastrBoxContainer = ({ notifications }) => {
  const renderNotification = (item) => (
    <NotificationWrapper id={item.id} key={item.id} element="section" wrapperClassName={item.wrapperClassName}>
      <ToastrBox
        componentId={item.id}
        resource={item.resource}
        component={item.component}
        autoDismiss={item.autoDismiss}
        autoDismissTimeout={item.autoDismissTimeout && item.autoDismissTimeout} // TODO is this right?
      />
    </NotificationWrapper>
  );

  return (
    <section className="notification-wrapper is-left">
      <div className="notification-scroller">
        <AnimationWrapper>
          {Object.values(notifications || {}).map((notification) =>
            notification.map((item) => renderNotification(item))
          )}
        </AnimationWrapper>
      </div>
    </section>
  );
};

ToastrBoxContainer.propTypes = {
  notifications: PropTypes.instanceOf(Object).isRequired
};

export default ToastrBoxContainer;
