import getPath from "../../config/url";
import {
  EDIT_TEMPLATES,
  CREATE_TEMPLATES,
  DELETE_TEMPLATES,
  EDIT_TEMPLATE_FOLDERS,
  CREATE_TEMPLATE_FOLDERS,
  DELETE_TEMPLATE_FOLDERS,
  ADD_OR_REMOVE_TEMPLATES_FROM_FOLDER
} from "../../config/ability/constants";
import { stringifyUrlAndParams } from "../object";
import { checkMemberCan } from "../../containers/common/can/member";

export const TEMPLATES_HEADER_ACTIONS_NODE_ID = "templates-header-actions-node-id";

// todo maybe remove file since we have config.js in editor folder in components
export const EMAIL_SIGNATURE_MERGE_VARIABLE_PARAMS = {
  category: ["member", "organization"]
};
export const DIMENSIONS = { width: "890", height: "234" };
export const SUBJECT_DIMENSIONS = { width: "500", height: "50" };

const COMMENT_DIMENSIONS = { width: "890", height: "50" };
export const COMMENT_CONFIG = {
  ...COMMENT_DIMENSIONS,
  htmlAllowedAttrs: ["data-markup", "class"]
};

export const EMAIL_SIGNATURE_DIMENSIONS = { width: "800", height: "200" };
export const CAMPAIGN_TEMPLATE_DIMENSIONS = { width: "800", height: "200" };

export const templatPermissions = (auth) => {
  const canEditTemplate = checkMemberCan({
    auth,
    actions: [EDIT_TEMPLATES]
  });

  const canMoveTemplate = checkMemberCan({
    auth,
    actions: [ADD_OR_REMOVE_TEMPLATES_FROM_FOLDER]
  });

  const canDeleteTemplate = checkMemberCan({
    auth,
    actions: [DELETE_TEMPLATES]
  });

  const canCreateTemplate = checkMemberCan({
    auth,
    actions: [CREATE_TEMPLATES]
  });

  const canCreateTemplateFolder = checkMemberCan({
    auth,
    actions: [CREATE_TEMPLATE_FOLDERS]
  });

  const canEditTemplateFolder = checkMemberCan({
    auth,
    actions: [EDIT_TEMPLATE_FOLDERS]
  });

  const canDeleteTemplateFolder = checkMemberCan({
    auth,
    actions: [DELETE_TEMPLATE_FOLDERS]
  });

  return {
    canEditTemplate,
    canMoveTemplate,
    canDeleteTemplate,
    canCreateTemplate,
    canEditTemplateFolder,
    canCreateTemplateFolder,
    canDeleteTemplateFolder
  };
};

// NOTE: this prefixes must match those used on backend when evaluating variables
const VariablePrefix = {
  member: "my",
  people: "contact",
  channels: "contact",
  organization: "org",
  floating: "floating"
};

export const mergeVariablesDefaultParams = {
  per_page: 15,
  data_key_name: "",
  type: "for_like_data_key_name"
};

export const bindTributeToEditor = (tribute, editor, shiftEnter, callback = undefined, editorRef = undefined) => {
  tribute.attach(editor.el);
  if (editorRef) editorRef.current = editor;

  editor.events.on(
    "keydown",
    (e) => {
      if (e.which === 13) {
        if (tribute.isActive) return false;
        if (shiftEnter && !e.shiftKey) {
          e.preventDefault();
          callback?.current?.(e);
          return false;
        }
      }
      return undefined;
    },
    true
  );
};

export const getVariableTemplate = ({ id, category, data_key_name: dataKeyName }) =>
  `<span class="fr-deletable fr-tribute" data-markup="#merge-variable[__${id}__]">{{${VariablePrefix[category]}_${dataKeyName}}}</span>`;

export const getVariablesCollection = (fetcher, organization, params) => {
  const baseUrl = getPath("mergeVariablesPath", {
    organization_id: organization.id
  }).route;

  return [
    {
      trigger: "#", // NOTE: trigger must also appear in selectTemplate data-markup. Also used for parsing on the backend.Also used for parsing on the backend
      lookup: "data_key_name",
      fillAttr: "data_key_name",
      requireLeadingSpace: false,
      values(text, cb) {
        const url = stringifyUrlAndParams(baseUrl, { ...params, data_key_name: text });
        fetcher(url, false)
          .then((res) => {
            const ary = res?.data?.data?.map(({ attributes }) => ({
              id: attributes.id,
              category: attributes.category,
              data_key_name: attributes.data_key_name
            }));
            cb(ary);
          })
          .catch();
      },
      selectTemplate: (item) => getVariableTemplate(item.original)
    }
  ];
};

export const getMemberTemplate = ({ id, name, email, picture }) =>
  `<span class="fr-deletable fr-tribute" data-markup="@member[__${id}__]">@${name}</span>`;

export const getMembersCollection = (fetcher, organizationId) => {
  const baseUrl = getPath("membersPath", { organization_id: organizationId }).as;

  return [
    {
      trigger: "@", // NOTE: trigger must also appear in selectTemplate data-markup. Also used for parsing on the backend. Also used for parsing on the backend
      lookup: "name",
      fillAttr: "name",
      requireLeadingSpace: false,
      values(text, cb) {
        const url = stringifyUrlAndParams(baseUrl, {
          query: text,
          per_page: 10,
          type: "for_org_members_with_picture"
        });
        fetcher(url, false).then((res) => {
          const ary = res?.data?.map(({ attributes }) => ({
            id: attributes.id,
            name: attributes.name,
            email: attributes.email,
            picture: attributes.profile_picture_thumbnail
          }));
          cb(ary);
        });
      },
      selectTemplate: (item) => getMemberTemplate(item.original)
    }
  ];
};
