import PropTypes from "prop-types";
import { useEffect, useRef, useState, useCallback } from "react";

import Header from "./header";
import BuyNumbers from "./buyNumbers";
import NumbersList from "./numbersList";
import getModel from "../../config/modelMap";
import DistroModal from "../../components/modal";
import DistroTabs from "../../components/distroTabs";

const tabsObject = { all: 0, "assigned-to-me": 1, "provision-by-me": 2 };

const Numbers = ({ auth, online, organizationStat }) => {
  const [currentTab, setCurrentTab] = useState();
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const buyModalInitialValues = useRef(); // NOTE: you could use a state variable too

  const toggleBuyModal = useCallback(() => {
    setOpenBuyModal((state) => {
      if (!state) {
        buyModalInitialValues.current = {
          assign_to_entity: "assignable",
          assignable: {
            label: auth.member.attributes.name,
            value: `${getModel("member")}-${auth.member.id}`
          }
        };
      }
      return !state;
    });
  }, [auth.member?.attributes?.name, auth.member?.id]);

  const renderBuyNumberModal = useCallback(() => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          auth={auth}
          online={online}
          closeModal={toggleBuyModal}
          initialValues={buyModalInitialValues.current}
        />
      </DistroModal>
    );
  }, [auth, online, openBuyModal, toggleBuyModal]);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>All</a>,
        panel: (
          <NumbersList
            auth={auth}
            online={online}
            setOpenBuyModal={setOpenBuyModal}
            organizationStat={organizationStat}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Assigned to me</a>,
        panel: (
          <NumbersList
            auth={auth}
            online={online}
            type="for_like_number_for_member"
            setOpenBuyModal={setOpenBuyModal}
            organizationStat={organizationStat}
          />
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Provisioned by me</a>,
        panel: (
          <NumbersList
            auth={auth}
            online={online}
            type="for_member"
            setOpenBuyModal={setOpenBuyModal}
            organizationStat={organizationStat}
          />
        )
      }
    ];
  }, [auth, online, organizationStat]);
  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  return (
    <>
      {renderBuyNumberModal()}
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} toggleBuyModal={toggleBuyModal} />
        <section className="dashboard-body">
          <DistroTabs
            tabs={tabs}
            pathName="numbersPath"
            tabsObject={tabsObject}
            onTabSelect={onTabSelect}
            selectedTabClassName="active"
            tabClassName="custom-tab-item"
            tabListClassName="custom-tabs"
            tabsClassName="tab-content-wrapper is-opened"
            tabListWrapperClassName="custom-tab-container bt-space top-sp"
          />
        </section>
      </section>
    </>
  );
};

Numbers.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Numbers;
