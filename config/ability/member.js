import { PureAbility, AbilityBuilder } from "@casl/ability";

import {
  USE_DNC,
  READ_TAGS,
  EDIT_TAGS,
  READ_DNCS,
  READ_TEAMS,
  READ_ITEMS,
  EDIT_TEAMS,
  EDIT_ITEMS,
  CREATE_TAGS,
  DELETE_TAGS,
  CREATE_DNCS,
  EDIT_GROUPS,
  EDIT_PEOPLE,
  READ_GROUPS,
  READ_PEOPLE,
  READ_STATUS,
  ASSIGN_TASKS,
  CREATE_ITEMS,
  CREATE_TEAMS,
  DELETE_ITEMS,
  DELETE_TEAMS,
  READ_NUMBERS,
  CREATE_ROLES,
  READ_SEGMENTS,
  READ_INVOICES,
  EDIT_INVOICES,
  EDIT_SEGMENTS,
  CREATE_GROUPS,
  CREATE_PEOPLE,
  DELETE_GROUPS,
  CREATE_STATUS,
  DELETE_STATUS,
  ENRICH_PEOPLE,
  USE_BLOCKLIST,
  READ_CAMPAIGNS,
  EDIT_CAMPAIGNS,
  CREATE_NUMBERS,
  READ_SEQUENCES,
  EDIT_SEQUENCES,
  READ_TEMPLATES,
  EDIT_TEMPLATES,
  DELETE_NUMBERS,
  READ_WORKFLOWS,
  EDIT_WORKFLOWS,
  CREATE_INVOICES,
  DELETE_INVOICES,
  CREATE_SEGMENTS,
  DELETE_SEGMENTS,
  CREATE_SMS_STEP,
  CREATE_CALL_STEP,
  CREATE_WORKFLOWS,
  DELETE_WORKFLOWS,
  CREATE_SEQUENCES,
  DELETE_SEQUENCES,
  EDIT_INTEGRATION,
  UNBLOCK_CONTACTS,
  CREATE_TEMPLATES,
  DELETE_TEMPLATES,
  CREATE_CAMPAIGNS,
  CREATE_STEP_RULE,
  DELETE_CAMPAIGNS,
  CREATE_EMAIL_STEP,
  READ_CALL_REPORTS,
  USE_NUMBER_GROUPS,
  EDIT_SMS_SETTINGS,
  READ_TRANSACTIONS,
  EDIT_OFFICE_HOURS,
  READ_SITE_WIDGETS,
  EDIT_ORGANIZATION,
  EDIT_SITE_WIDGETS,
  CREATE_INTEGRATION,
  DELETE_INTEGRATION,
  READ_NUMBER_GROUPS,
  READ_PAYMENT_FORMS,
  EDIT_PAYMENT_FORMS,
  EDIT_NUMBER_GROUPS,
  EDIT_CALL_SETTINGS,
  EDIT_CALL_PURPOSES,
  LOG_CALL_SENTIMENT,
  ENABLE_CALL_WIDGET,
  READ_CALL_PURPOSES,
  ALLOW_ACW_OVERRIDE,
  READ_SITE_VISITORS,
  MONITOR_CONFERENCE,
  CREATE_TRANSACTIONS,
  REFUND_TRANSACTIONS,
  CREATE_SITE_WIDGETS,
  DELETE_SITE_WIDGETS,
  CREATE_SMS_CAMPAIGN,
  CREATE_CALL_CAMPAIGN,
  CREATE_SEQUENCE_STEP,
  CREATE_NUMBER_GROUPS,
  CREATE_PAYMENT_FORMS,
  DELETE_CALL_PURPOSES,
  CHOOSE_POWER_DIALING,
  DELETE_NUMBER_GROUPS,
  DELETE_PAYMENT_FORMS,
  CREATE_CALL_PURPOSES,
  VIEW_BILLING_DETAILS,
  EDIT_BILLING_DETAILS,
  CREATE_EMAIL_CAMPAIGN,
  READ_TEMPLATE_FOLDERS,
  WHISPER_IN_CONFERENCE,
  BARGE_INTO_CONFERENCE,
  EDIT_TEMPLATE_FOLDERS,
  TRANSCRIBE_CONFERENCE,
  ADD_CAMPAIGN_PLAYBOOK,
  CHOOSE_PREVIEW_DIALING,
  EDIT_CALL_DISPOSITIONS,
  READ_CALL_DISPOSITIONS,
  ADD_CAMPAIGN_EXCLUSIONS,
  CREATE_TEMPLATE_FOLDERS,
  DELETE_TEMPLATE_FOLDERS,
  CREATE_CAMPAIGN_VARIANTS,
  CHOOSE_CUSTOM_RUN_WINDOW,
  CREATE_CALL_DISPOSITIONS,
  DELETE_CALL_DISPOSITIONS,
  CHOOSE_PREDICTIVE_DIALING,
  EDIT_EMAIL_INBOX_ASSIGNABLES,
  CHOOSE_MEMBER_SMART_SEND_MODE,
  CREATE_EMAIL_INBOX_ASSIGNABLES,
  DELETE_EMAIL_INBOX_ASSIGNABLES,
  ASSIGN_OR_UNASSIGN_NUMBERABLES,
  CHOOSE_SMS_FIXED_ORDER_RANKING,
  CHOOSE_SMS_ROUND_ROBIN_RANKING,
  CHOOSE_SMS_LONGEST_IDLE_RANKING,
  CHOOSE_FALLBACK_HANDLING_OPTION,
  ASSIGN_OR_UNASSIGN_SITE_WIDGETS,
  CHOOSE_MANUAL_CAMPAIGN_RUN_MODE,
  ADD_OR_REMOVE_PEOPLE_FROM_GROUP,
  ADD_OR_REMOVE_NUMBERS_FROM_GROUP,
  CHOOSE_CALLS_FIXED_ORDER_RANKING,
  CHOOSE_CALLS_ROUND_ROBIN_RANKING,
  CHOOSE_CALLS_LONGEST_IDLE_RANKING,
  CANCEL_ORGANIZATION_SUBSCRIPTIONS,
  ADD_OR_REMOVE_TEMPLATES_FROM_FOLDER,
  EDIT_OUTSIDE_OFFICE_HOURS_CALL_ROUTING,
  ASSIGN_OR_UNASSIGN_EMAIL_INBOX_ASSIGNABLES,
  ASSIGN_OR_UNASSIGN_ANY_EMAIL_INBOX_ASSIGNABLES
} from "./constants";
import canEditSmsSettings, {
  canChooseSmsFixedOrderRanking,
  canChooseSmsRoundRobinRanking,
  canChooseSmsLongestIdleRanking
} from "../../permissions/memberPermissions/sms";
import {
  canReadDncs,
  canCreateDncs,
  canBlockContact,
  canUnblockContacts
} from "../../permissions/memberPermissions/dncs";
import {
  canEditCallSettings,
  canEditCallPurposes,
  canAllowAcwOverride,
  canViewCallPurposes,
  canLogCallSentiment,
  canMonitorConference,
  canCreateCallPurposes,
  canDeleteCallPurposes,
  canBargeIntoConference,
  canWhisperInConference,
  canEditCallDispositions,
  canTranscribeConference,
  canViewCallDispositions,
  canCreateCallDispositions,
  canDeleteCallDispositions,
  canChooseCallsFixedOrderRanking,
  canChooseCallsRoundRobinRanking,
  canChooseCallsLongestIdleRanking,
  canChooseCallsFallbackHandlingOption,
  canEditOutsideOfficeHoursCallRouting
} from "../../permissions/memberPermissions/calls";
import {
  canEditGroups,
  canReadGroups,
  canCreateGroups,
  canDeleteGroups
} from "../../permissions/memberPermissions/groups";
import {
  canEditPeople,
  canReadPeople,
  canCreatePeople,
  canEnrichPeople,
  canAddOrRemovePeopleFromGroup
} from "../../permissions/memberPermissions/people";
import {
  canReadNumbers,
  canCreateNumbers,
  canDeleteNumbers,
  canAssignOrUnassignNumberables,
  canAddOrRemoveNumbersFromGroup
} from "../../permissions/memberPermissions/numbers";
import {
  canEditSegments,
  canReadSegments,
  canCreateSegments,
  canDeleteSegments
} from "../../permissions/memberPermissions/segments";
import {
  canReadInvoices,
  canEditInvoices,
  canCreateInvoices,
  canDeleteInvoices
} from "../../permissions/memberPermissions/invoices";
import {
  canAddPlaybook,
  canEditCampaigns,
  canReadCampaigns,
  canCreateSmsStep,
  canAddExclusions,
  canCreateCallStep,
  canCreateEmailStep,
  canCreateStepRule,
  canCreateCampaigns,
  canDeleteCampaigns,
  canCreateSmsCampaigns,
  canCreateSequenceStep,
  canChoosePowerDialing,
  canCreateCallCampaigns,
  canChooseManualRunMode,
  canCreateEmailCampaigns,
  canChoosePreviewDialing,
  canChooseMemberSmartSend,
  canChooseCustomRunWindow,
  canCreateCampaignVariants,
  canChoosePredictiveDialing
} from "../../permissions/memberPermissions/campaigns";
import {
  canReadTemplates,
  canEditTemplates,
  canCreateTemplates,
  canDeleteTemplates,
  canAddOrRemoveTemplatesFromFolder
} from "../../permissions/memberPermissions/templates";
import {
  canViewSequences,
  canEditSequences,
  canCreateSequences,
  canDeleteSequences
} from "../../permissions/memberPermissions/sequences";
import {
  canViewWorkflows,
  canEditWorkflows,
  canCreateWorkflows,
  canDeleteWorkflows
} from "../../permissions/memberPermissions/workflows";
import {
  canEditSiteWidgets,
  canReadSiteWidgets,
  canCreateSiteWidgets,
  canDeleteSiteWidgets,
  canEnableCallWidget,
  canAssignOrUnassignSiteWidgets
} from "../../permissions/memberPermissions/siteWidgets";
import {
  canReadTransactions,
  canRefundTransactions,
  canCreateTransactions,
  canCancelOrganizationSubscriptions
} from "../../permissions/memberPermissions/transactions";
import {
  canReadNumberGroups,
  canEditNumberGroups,
  canCreateNumberGroups,
  canDeleteNumberGroups
} from "../../permissions/memberPermissions/numberGroups";
import {
  canReadPaymentForms,
  canEditPaymentForms,
  canCreatePaymentForms,
  canDeletePaymentForms
} from "../../permissions/memberPermissions/paymentForms";
import {
  canCreateIntegration,
  canDeleteIntegration,
  canEditIntegration
} from "../../permissions/memberPermissions/integrations";
import {
  canEditTemplateFolders,
  canReadTemplateFolders,
  canCreateTemplateFolders,
  canDeleteTemplateFolders
} from "../../permissions/memberPermissions/templateFolders";
import {
  canEditEmailInboxAssignables,
  canCreateEmailInboxAssignables,
  canDeleteEmailInboxAssignables,
  canAssignOrUnassignEmailInboxAssignables,
  canAssignOrUnassignAnyEmailInboxAssignables
} from "../../permissions/memberPermissions/emailInboxAssignables";
import { canCreateRole } from "../../permissions/memberPermissions/roles";
import { canAssignTasks } from "../../permissions/memberPermissions/tasks";
import { canViewCallReports } from "../../permissions/memberPermissions/reports";
import { canEditOfficeHours } from "../../permissions/memberPermissions/settings";
import { canReadSiteVisitors } from "../../permissions/memberPermissions/siteVisitors";
import { canEditOrganization } from "../../permissions/memberPermissions/organizations";
import { canEditBillingDetails, canViewBillingDetails } from "../../permissions/memberPermissions/billing";
import { canViewTags, canEditTags, canCreateTags, canDeleteTags } from "../../permissions/memberPermissions/tags";
import { canReadStatuses, canCreateStatuses, canDeleteStatuses } from "../../permissions/memberPermissions/statuses";
import { canEditTeams, canReadTeams, canCreateTeams, canDeleteTeams } from "../../permissions/memberPermissions/teams";
import { canReadItems, canEditItems, canCreateItems, canDeleteItems } from "../../permissions/memberPermissions/items";

class MemberSubscriber {
  constructor({ member, record, organizationStat, permissionType }) {
    this.member = member;
    this.record = record;
    this.permissionType = permissionType;
    this.organizationStat = organizationStat;
    this.memberSubscriptionsGraph = member?.attributes?.final_subscriptions_graph;
    this.memberPermissionsGraph = member?.attributes?.final_permissions_graph;
  }
}

MemberSubscriber.modelName = "MemberSubscriber";

const { can, build } = new AbilityBuilder(PureAbility);
const lambdaMatcher = (matchConditions) => matchConditions;

can(EDIT_PEOPLE, "MemberSubscriber", canEditPeople);
can(READ_PEOPLE, "MemberSubscriber", canReadPeople);
can(CREATE_PEOPLE, "MemberSubscriber", canCreatePeople);
can(ENRICH_PEOPLE, "MemberSubscriber", canEnrichPeople);
can(ADD_OR_REMOVE_PEOPLE_FROM_GROUP, "MemberSubscriber", canAddOrRemovePeopleFromGroup);

can(EDIT_GROUPS, "MemberSubscriber", canEditGroups);
can(READ_GROUPS, "MemberSubscriber", canReadGroups);
can(CREATE_GROUPS, "MemberSubscriber", canCreateGroups);
can(DELETE_GROUPS, "MemberSubscriber", canDeleteGroups);

can(EDIT_SEGMENTS, "MemberSubscriber", canEditSegments);
can(READ_SEGMENTS, "MemberSubscriber", canReadSegments);
can(CREATE_SEGMENTS, "MemberSubscriber", canCreateSegments);
can(DELETE_SEGMENTS, "MemberSubscriber", canDeleteSegments);

can(EDIT_TEAMS, "MemberSubscriber", canEditTeams);
can(READ_TEAMS, "MemberSubscriber", canReadTeams);
can(CREATE_TEAMS, "MemberSubscriber", canCreateTeams);
can(DELETE_TEAMS, "MemberSubscriber", canDeleteTeams);

can(EDIT_OFFICE_HOURS, "MemberSubscriber", canEditOfficeHours);
can(EDIT_SMS_SETTINGS, "MemberSubscriber", canEditSmsSettings);
can(EDIT_CALL_SETTINGS, "MemberSubscriber", canEditCallSettings);
can(EDIT_CALL_PURPOSES, "MemberSubscriber", canEditCallPurposes);
can(READ_CALL_PURPOSES, "MemberSubscriber", canViewCallPurposes);
can(LOG_CALL_SENTIMENT, "MemberSubscriber", canLogCallSentiment);
can(ALLOW_ACW_OVERRIDE, "MemberSubscriber", canAllowAcwOverride);
can(MONITOR_CONFERENCE, "MemberSubscriber", canMonitorConference);
can(CREATE_CALL_PURPOSES, "MemberSubscriber", canCreateCallPurposes);
can(DELETE_CALL_PURPOSES, "MemberSubscriber", canDeleteCallPurposes);
can(WHISPER_IN_CONFERENCE, "MemberSubscriber", canWhisperInConference);
can(BARGE_INTO_CONFERENCE, "MemberSubscriber", canBargeIntoConference);
can(TRANSCRIBE_CONFERENCE, "MemberSubscriber", canTranscribeConference);
can(EDIT_CALL_DISPOSITIONS, "MemberSubscriber", canEditCallDispositions);
can(READ_CALL_DISPOSITIONS, "MemberSubscriber", canViewCallDispositions);
can(CREATE_CALL_DISPOSITIONS, "MemberSubscriber", canCreateCallDispositions);
can(DELETE_CALL_DISPOSITIONS, "MemberSubscriber", canDeleteCallDispositions);
can(EDIT_OUTSIDE_OFFICE_HOURS_CALL_ROUTING, "MemberSubscriber", canEditOutsideOfficeHoursCallRouting);

can(READ_NUMBERS, "MemberSubscriber", canReadNumbers);
can(CREATE_NUMBERS, "MemberSubscriber", canCreateNumbers);
can(DELETE_NUMBERS, "MemberSubscriber", canDeleteNumbers);
can(ASSIGN_OR_UNASSIGN_NUMBERABLES, "MemberSubscriber", canAssignOrUnassignNumberables);
can(ADD_OR_REMOVE_NUMBERS_FROM_GROUP, "MemberSubscriber", canAddOrRemoveNumbersFromGroup);

can(READ_NUMBER_GROUPS, "MemberSubscriber", canReadNumberGroups);
can(EDIT_NUMBER_GROUPS, "MemberSubscriber", canEditNumberGroups);
can(USE_NUMBER_GROUPS, "MemberSubscriber", canCreateNumberGroups);
can(CREATE_NUMBER_GROUPS, "MemberSubscriber", canCreateNumberGroups);
can(DELETE_NUMBER_GROUPS, "MemberSubscriber", canDeleteNumberGroups);

can(READ_ITEMS, "MemberSubscriber", canReadItems);
can(EDIT_ITEMS, "MemberSubscriber", canEditItems);
can(CREATE_ITEMS, "MemberSubscriber", canCreateItems);
can(DELETE_ITEMS, "MemberSubscriber", canDeleteItems);

can(READ_INVOICES, "MemberSubscriber", canReadInvoices);
can(EDIT_INVOICES, "MemberSubscriber", canEditInvoices);
can(CREATE_INVOICES, "MemberSubscriber", canCreateInvoices);
can(DELETE_INVOICES, "MemberSubscriber", canDeleteInvoices);

can(READ_PAYMENT_FORMS, "MemberSubscriber", canReadPaymentForms);
can(EDIT_PAYMENT_FORMS, "MemberSubscriber", canEditPaymentForms);
can(CREATE_PAYMENT_FORMS, "MemberSubscriber", canCreatePaymentForms);
can(DELETE_PAYMENT_FORMS, "MemberSubscriber", canDeletePaymentForms);

can(READ_TRANSACTIONS, "MemberSubscriber", canReadTransactions);
can(CREATE_TRANSACTIONS, "MemberSubscriber", canCreateTransactions);
can(REFUND_TRANSACTIONS, "MemberSubscriber", canRefundTransactions);
can(CANCEL_ORGANIZATION_SUBSCRIPTIONS, "MemberSubscriber", canCancelOrganizationSubscriptions);

can(READ_CALL_REPORTS, "MemberSubscriber", canViewCallReports);

can(READ_TEMPLATES, "MemberSubscriber", canReadTemplates);
can(EDIT_TEMPLATES, "MemberSubscriber", canEditTemplates);
can(CREATE_TEMPLATES, "MemberSubscriber", canCreateTemplates);
can(DELETE_TEMPLATES, "MemberSubscriber", canDeleteTemplates);
can(READ_TEMPLATE_FOLDERS, "MemberSubscriber", canReadTemplateFolders);
can(EDIT_TEMPLATE_FOLDERS, "MemberSubscriber", canEditTemplateFolders);
can(CREATE_TEMPLATE_FOLDERS, "MemberSubscriber", canCreateTemplateFolders);
can(DELETE_TEMPLATE_FOLDERS, "MemberSubscriber", canDeleteTemplateFolders);
can(ADD_OR_REMOVE_TEMPLATES_FROM_FOLDER, "MemberSubscriber", canAddOrRemoveTemplatesFromFolder);

can(READ_CAMPAIGNS, "MemberSubscriber", canReadCampaigns);
can(EDIT_CAMPAIGNS, "MemberSubscriber", canEditCampaigns);
can(CREATE_CAMPAIGNS, "MemberSubscriber", canCreateCampaigns);
can(DELETE_CAMPAIGNS, "MemberSubscriber", canDeleteCampaigns);
can(CHOOSE_POWER_DIALING, "MemberSubscriber", canChoosePowerDialing);
can(CHOOSE_PREVIEW_DIALING, "MemberSubscriber", canChoosePreviewDialing);
can(CHOOSE_CUSTOM_RUN_WINDOW, "MemberSubscriber", canChooseCustomRunWindow);
can(CHOOSE_PREDICTIVE_DIALING, "MemberSubscriber", canChoosePredictiveDialing);
can(CHOOSE_MANUAL_CAMPAIGN_RUN_MODE, "MemberSubscriber", canChooseManualRunMode);
can(CHOOSE_MEMBER_SMART_SEND_MODE, "MemberSubscriber", canChooseMemberSmartSend);

can(CREATE_ROLES, "MemberSubscriber", canCreateRole);

can(CREATE_SMS_STEP, "MemberSubscriber", canCreateSmsStep);
can(CREATE_CALL_STEP, "MemberSubscriber", canCreateCallStep);
can(CREATE_STEP_RULE, "MemberSubscriber", canCreateStepRule);
can(CREATE_EMAIL_STEP, "MemberSubscriber", canCreateEmailStep);
can(ADD_CAMPAIGN_PLAYBOOK, "MemberSubscriber", canAddPlaybook);
can(ADD_CAMPAIGN_EXCLUSIONS, "MemberSubscriber", canAddExclusions);
can(CREATE_SMS_CAMPAIGN, "MemberSubscriber", canCreateSmsCampaigns);
can(CREATE_SEQUENCE_STEP, "MemberSubscriber", canCreateSequenceStep);
can(CREATE_CALL_CAMPAIGN, "MemberSubscriber", canCreateCallCampaigns);
can(CREATE_EMAIL_CAMPAIGN, "MemberSubscriber", canCreateEmailCampaigns);

can(READ_SITE_WIDGETS, "MemberSubscriber", canReadSiteWidgets);
can(EDIT_SITE_WIDGETS, "MemberSubscriber", canEditSiteWidgets);
can(ENABLE_CALL_WIDGET, "MemberSubscriber", canEnableCallWidget);
can(READ_SITE_VISITORS, "MemberSubscriber", canReadSiteVisitors);
can(CREATE_SITE_WIDGETS, "MemberSubscriber", canCreateSiteWidgets);
can(DELETE_SITE_WIDGETS, "MemberSubscriber", canDeleteSiteWidgets);
can(ASSIGN_OR_UNASSIGN_SITE_WIDGETS, "MemberSubscriber", canAssignOrUnassignSiteWidgets);

can(EDIT_EMAIL_INBOX_ASSIGNABLES, "MemberSubscriber", canEditEmailInboxAssignables);
can(CREATE_EMAIL_INBOX_ASSIGNABLES, "MemberSubscriber", canCreateEmailInboxAssignables);
can(DELETE_EMAIL_INBOX_ASSIGNABLES, "MemberSubscriber", canDeleteEmailInboxAssignables);
can(ASSIGN_OR_UNASSIGN_EMAIL_INBOX_ASSIGNABLES, "MemberSubscriber", canAssignOrUnassignEmailInboxAssignables);
can(ASSIGN_OR_UNASSIGN_ANY_EMAIL_INBOX_ASSIGNABLES, "MemberSubscriber", canAssignOrUnassignAnyEmailInboxAssignables);

can(VIEW_BILLING_DETAILS, "MemberSubscriber", canViewBillingDetails);
can(EDIT_BILLING_DETAILS, "MemberSubscriber", canEditBillingDetails);

can(EDIT_ORGANIZATION, "MemberSubscriber", canEditOrganization);

can(READ_STATUS, "MemberSubscriber", canReadStatuses);
can(CREATE_STATUS, "MemberSubscriber", canCreateStatuses);
can(DELETE_STATUS, "MemberSubscriber", canDeleteStatuses);

can(CHOOSE_CALLS_FIXED_ORDER_RANKING, "MemberSubscriber", canChooseCallsFixedOrderRanking);
can(CHOOSE_CALLS_ROUND_ROBIN_RANKING, "MemberSubscriber", canChooseCallsRoundRobinRanking);
can(CHOOSE_CALLS_LONGEST_IDLE_RANKING, "MemberSubscriber", canChooseCallsLongestIdleRanking);
can(CHOOSE_FALLBACK_HANDLING_OPTION, "MemberSubscriber", canChooseCallsFallbackHandlingOption);

can(CREATE_CAMPAIGN_VARIANTS, "MemberSubscriber", canCreateCampaignVariants);
can(CHOOSE_SMS_FIXED_ORDER_RANKING, "MemberSubscriber", canChooseSmsFixedOrderRanking);
can(CHOOSE_SMS_ROUND_ROBIN_RANKING, "MemberSubscriber", canChooseSmsRoundRobinRanking);
can(CHOOSE_SMS_LONGEST_IDLE_RANKING, "MemberSubscriber", canChooseSmsLongestIdleRanking);

can(EDIT_INTEGRATION, "MemberSubscriber", canEditIntegration);
can(CREATE_INTEGRATION, "MemberSubscriber", canCreateIntegration);
can(DELETE_INTEGRATION, "MemberSubscriber", canDeleteIntegration);

can(USE_DNC, "MemberSubscriber", canCreateDncs);
can(READ_DNCS, "MemberSubscriber", canReadDncs);
can(CREATE_DNCS, "MemberSubscriber", canCreateDncs);
can(USE_BLOCKLIST, "MemberSubscriber", canBlockContact);
can(UNBLOCK_CONTACTS, "MemberSubscriber", canUnblockContacts);

can(READ_SEQUENCES, "MemberSubscriber", canViewSequences);
can(EDIT_SEQUENCES, "MemberSubscriber", canEditSequences);
can(CREATE_SEQUENCES, "MemberSubscriber", canCreateSequences);
can(DELETE_SEQUENCES, "MemberSubscriber", canDeleteSequences);

can(READ_WORKFLOWS, "MemberSubscriber", canViewWorkflows);
can(EDIT_WORKFLOWS, "MemberSubscriber", canEditWorkflows);
can(CREATE_WORKFLOWS, "MemberSubscriber", canCreateWorkflows);
can(DELETE_WORKFLOWS, "MemberSubscriber", canDeleteWorkflows);

can(READ_TAGS, "MemberSubscriber", canViewTags);
can(EDIT_TAGS, "MemberSubscriber", canEditTags);
can(CREATE_TAGS, "MemberSubscriber", canCreateTags);
can(DELETE_TAGS, "MemberSubscriber", canDeleteTags);

can(ASSIGN_TASKS, "MemberSubscriber", canAssignTasks);

const memberAbility = build({ conditionsMatcher: lambdaMatcher });

export { memberAbility, MemberSubscriber };
