import Router from "next/router";

import getPath from "../config/url";

export const searchables = [
  {
    label: "Your profile",
    tags: "member settings profile picture",
    onClick: ({ auth }) => {
      Router.push(
        getPath("showMemberPath", {
          id: auth.member.id,
          organization_id: auth.organization.attributes.slug
        }).as
      );
    }
  },
  {
    label: "Plans and billing",
    tags: "plans billing subscription cancellation upgrade credit bank contact card addons product balance licenses",
    onClick: ({ auth }) => {
      Router.push(
        getPath("billingPath", {
          id: auth.member.id,
          organization_id: auth.organization.attributes.slug
        }).as
      );
    }
  }
];

export const search = (value) => {
  const matches = [];
  searchables.forEach((searchable) => {
    if (searchable.tags.includes(value)) {
      matches.push({
        label: searchable.label,
        onClick: searchable.onClick,
        shortcut: searchable.shortcut
      });
    }
  });
  return matches;
};
