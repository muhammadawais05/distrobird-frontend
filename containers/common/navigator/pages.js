import Router from "next/router";
import PropTypes from "prop-types";
import { Fragment } from "react";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import { numberWithCommas2 } from "../../../lib/number";
import navInboxImage from "../../../public/images/nav-inbox.svg";
import navCallsImage from "../../../public/images/nav-calls.svg";
import navTeamsImage from "../../../public/images/nav-teams.svg";
import navReportsImage from "../../../public/images/nav-reports.svg";
import navWidgetsImage from "../../../public/images/nav-widgets.svg";
import navNumbersImage from "../../../public/images/nav-numbers.svg";
import navSupportImage from "../../../public/images/nav-support.svg";
import navSettingsImage from "../../../public/images/nav-settings.svg";
import navContactsImage from "../../../public/images/nav-contacts.svg";
import navTemplatesImage from "../../../public/images/nav-templates.svg";
import { orgVocab, getVocabPathName } from "../../../lib/resourceUtil/organization";
import navCampaignsSequencesImage from "../../../public/images/nav-campaigns-sequences.svg";

const getPages = (auth, organizationStat) => {
  const params = { organization_id: auth.organization.attributes.slug };
  return [
    [
      {
        title: "Inbox",
        icon: navInboxImage,
        path: getPath("inboxPath", params).as
      },
      {
        title: "Calls",
        icon: navCallsImage,
        path: getPath("inboundCallsPath", params).as
      },
      {
        icon: navContactsImage,
        title: orgVocab(auth).contacts,
        count: organizationStat.people_count,
        path: getPath("peoplePath", {
          ...params,
          vocabulary: getVocabPathName(auth, "contacts")
        }).as
      },
      {
        title: "Automations",
        icon: navCampaignsSequencesImage,
        path: getPath("automationsPath", params).as
      },
      // {
      //   title: "Invoicing & payments",
      //   icon: "nav-invoicing-payments.svg",
      //   count: organizationStat.invoices_count,
      //   path: getPath("invoicesPath", params).as
      // },
      // {
      //   icon: "nav-rules.svg",
      //   title: "Rules & automation",
      //   path: getPath("homePath", params).as
      // },
      {
        title: "Templates",
        icon: navTemplatesImage,
        count: organizationStat.templates_count,
        path: getPath("templatesPath", params).as
      },
      {
        title: "Reports",
        icon: navReportsImage,
        path: getPath("callReportsPath", params).as
      }
    ],
    [
      {
        title: "Widgets",
        icon: navWidgetsImage,
        path: getPath("siteWidgetIndexPath", params).as
      },
      {
        title: "Teams",
        icon: navTeamsImage,
        count: organizationStat.teams_count,
        path: getPath("teamsPath", params).as
      },
      {
        title: "Phone numbers",
        icon: navNumbersImage,
        count: organizationStat.numbers_count,
        path: getPath("numbersPath", params).as
      },
      // {
      //   title: "Integrations",
      //   icon: "nav-integrations.svg",
      //   path: getPath("integrationsPath", params).as
      // },
      {
        title: "Settings",
        icon: navSettingsImage,
        path: getPath("organizationSettingsPath", params).as
      },
      {
        title: "Support",
        icon: navSupportImage,
        path: getPath("homePath", params).as
      }
    ]
  ];
};

const Pages = ({ auth, closeSlideout, organizationStat }) => {
  const pages = getPages(auth, organizationStat);

  const routeTo = (path) => {
    closeSlideout();
    Router.push(path);
  };

  return pages.map((group, idx) => {
    return (
      <Fragment key={idx}>
        {group.map(({ path, icon, title, count }) => (
          <a key={title} className="navigator-item" onClick={() => routeTo(path)}>
            <Image alt="inbox icon" className="navigator-icon" src={icon} />
            <span>{title}</span>
            {count !== undefined && <span className="nav-item-count">{numberWithCommas2(count)}</span>}
          </a>
        ))}
      </Fragment>
    );
  });
};

Pages.propTypes = {
  closeSlideout: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Pages;
