import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useMemo, useEffect } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import { useWithSWR } from "../../components/swr/withSWR";
import getDefaultTeam from "../../actions/teams/getDefaultTeam";
import completeOnboarding from "../../actions/members/completeOnboarding";
import chevronRightWhiteImage from "../../public/images/chevron-right-white.svg";

const ActionsModal = ({ auth, online, onCloseModal, getDefaultTeam, completeOnboarding }) => {
  const router = useRouter();
  const name = auth.user?.attributes?.name;
  const memberId = auth.member.attributes.id;
  const params = { organization_id: auth.organization?.attributes?.slug };

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("defaultTeamPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const { data: defaultTeam } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getDefaultTeam
  });

  useEffect(() => {
    if (!online) return undefined;

    completeOnboarding(memberId).then().catch();
  }, [completeOnboarding, memberId, online]);

  const teamsPath = getPath("teamsPath", params).as;
  const teamSettingsPath = getPath("teamPath", {
    id: defaultTeam?.id,
    organization_id: auth.organization.attributes.slug
  }).as;
  const automationsPath = getPath("automationsPath", params).as;
  const siteWidgetIndexPath = getPath("siteWidgetIndexPath", params).as;

  return (
    <section className="onboarding-main-wrapper">
      <section className="onboarding-form-wrapper form-body new dark">
        <header className="onboarding-form-header-wrapper new no-title">
          <a className="close-button dark" onClick={onCloseModal} />
        </header>
        <div className="onboarding-content-form-card extended dark">
          <h3 className="no-sub">
            {name ? name.split(" ")[0] : ""}, How would
            <br />
            you like to begin?
          </h3>
          <form>
            <a onClick={() => router.push(automationsPath)} className="relay-modal-body-list-item">
              <span className="list-item-number">1</span>
              <span className="list-item-text">Create an email or SMS sequence</span>
              <Image alt="click here" className="list-item-icon" src={chevronRightWhiteImage} />
            </a>
            <a onClick={() => router.push(teamsPath)} className="relay-modal-body-list-item">
              <span className="list-item-number">2</span>
              <span className="list-item-text">Collaborate on incoming customer emails (shared inbox)</span>
              <Image alt="click here" className="list-item-icon" src={chevronRightWhiteImage} />
            </a>
            <a onClick={() => router.push(automationsPath)} className="relay-modal-body-list-item">
              <span className="list-item-number">3</span>
              <span className="list-item-text">Create an outbound call campaign</span>
              <Image alt="click here" className="list-item-icon" src={chevronRightWhiteImage} />
            </a>
            <a onClick={() => router.push(teamSettingsPath)} className="relay-modal-body-list-item">
              <span className="list-item-number">4</span>
              <span className="list-item-text">Configure inbound calling</span>
              <Image alt="click here" className="list-item-icon" src={chevronRightWhiteImage} />
            </a>
            <a onClick={() => router.push(siteWidgetIndexPath)} className="relay-modal-body-list-item">
              <span className="list-item-number">5</span>
              <span className="list-item-text">Chat with site visitors and track form submissions</span>
              <Image alt="click here" className="list-item-icon" src={chevronRightWhiteImage} />
            </a>
          </form>
          <br />
          <p onClick={onCloseModal} className="onboarding-foot-text">
            <a>Show me later</a>
          </p>
        </div>
      </section>
    </section>
  );
};

ActionsModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  getDefaultTeam: PropTypes.func.isRequired,
  completeOnboarding: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getDefaultTeam, completeOnboarding })(ActionsModal);
