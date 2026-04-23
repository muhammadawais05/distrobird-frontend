import { nakedUrl } from "../lib/object";

const paths = {
  homePath: { href: "/", type: "static", view_with_completed_org: true },
  termsPath: { href: "/terms", type: "static", view_with_completed_org: true },
  emailLandingPagePath: {
    type: "static",
    href: "/email-landing-page",
    view_with_completed_org: true
  },
  smsCounterPath: {
    type: "static",
    href: "/tools/sms-counter",
    view_with_completed_org: true
  },
  blogPath: {
    href: "/blog",
    type: "static",
    view_with_completed_org: true
  },
  salesCalculatorPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/tools/sales-calculator"
  },
  salesCompensationPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/tools/sales-compensation"
  },
  blogPostPath: {
    type: "static",
    href: "/blog/[slug]",
    view_with_completed_org: true
  },
  blogAuthorPath: {
    type: "static",
    href: "/blog/authors/[slug]",
    view_with_completed_org: true
  },
  blogTagPath: {
    type: "static",
    href: "/blog/tags/[slug]",
    view_with_completed_org: true
  },
  validateEmail: {
    type: "organization",
    href: "/validate_email",
    view_with_completed_org: true
  },
  validateUserEmail: {
    type: "organization",
    href: "/users/validate_email",
    view_with_completed_org: true
  },
  validateOrgEmail: {
    type: "organization",
    href: "/organizations/[organization_id]/email_inbox_assignables/validate_email",
    view_with_completed_org: true
  },
  validateItemSmsKeyword: {
    type: "organization",
    href: "/organizations/[organization_id]/items/validate_sms_keyword",
    view_with_completed_org: true
  },
  validateInvoiceNumber: {
    type: "organization",
    href: "/organizations/[organization_id]/invoices/validate_number",
    view_with_completed_org: true
  },
  validateItemName: {
    type: "organization",
    href: "/organizations/[organization_id]/items/validate_name",
    view_with_completed_org: true
  },
  setupGuidePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/setup-guide"
  },
  validateRoleName: {
    type: "organization",
    href: "/organizations/[organization_id]/roles/validate_name",
    view_with_completed_org: true
  },
  validateGroupName: {
    type: "organization",
    href: "/organizations/[organization_id]/groups/validate_name",
    view_with_completed_org: true
  },
  validateSequenceName: {
    type: "organization",
    href: "/organizations/[organization_id]/sequences/validate_name",
    view_with_completed_org: true
  },
  validateVerifiedNumber: {
    type: "organization",
    href: "/organizations/[organization_id]/verified_numbers/validate_number",
    view_with_completed_org: true
  },
  validateNumberGroupName: {
    type: "organization",
    href: "/organizations/[organization_id]/number_groups/validate_name",
    view_with_completed_org: true
  },
  validateBillingContactEmail: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/billing_contacts/validate_email"
  },
  validateMergeVariableDataKeyName: {
    type: "organization",
    href: "/organizations/[organization_id]/merge_variables/validate_data_key_name",
    view_with_completed_org: true
  },
  validateTeamName: {
    type: "organization",
    href: "/organizations/[organization_id]/teams/validate_name",
    view_with_completed_org: true
  },
  validateSegmentName: {
    type: "organization",
    href: "/organizations/[organization_id]/segments/validate_name",
    view_with_completed_org: true
  },
  validatePaymentFormName: {
    type: "organization",
    href: "/organizations/[organization_id]/payment_forms/validate_name",
    view_with_completed_org: true
  },
  channelsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/channels"
  },
  validateChannel: {
    type: "organization",
    href: "/organizations/[organization_id]/channels/validate_channel",
    view_with_completed_org: true
  },
  validateTemplateName: {
    type: "organization",
    href: "/organizations/[organization_id]/templates/validate_name",
    view_with_completed_org: true
  },
  validateRuleName: {
    type: "organization",
    href: "/organizations/[organization_id]/rules/validate_name",
    view_with_completed_org: true
  },
  validateTemplateFolderName: {
    type: "organization",
    href: "/organizations/[organization_id]/template_folders/validate_name",
    view_with_completed_org: true
  },
  validateTagName: {
    type: "organization",
    href: "/organizations/[organization_id]/tags/validate_name",
    view_with_completed_org: true
  },
  validateCallDispositionName: {
    type: "organization",
    href: "/organizations/[organization_id]/call_dispositions/validate_name",
    view_with_completed_org: true
  },
  validateCallPurposeName: {
    type: "organization",
    href: "/organizations/[organization_id]/call_purposes/validate_name",
    view_with_completed_org: true
  },
  validateSiteWidgetName: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/site_widgets/validate_name"
  },
  aboutUsPath: {
    type: "static",
    href: "/about-us",
    view_with_completed_org: true
  },
  pricingPath: {
    type: "static",
    href: "/pricing",
    view_with_completed_org: true
  },
  whyDistrobirdPath: {
    type: "static",
    href: "/why-distrobird",
    view_with_completed_org: true
  },
  signInPath: {
    type: "auth",
    href: "/auth/sign-in",
    view_with_completed_org: false
  },
  signUpPath: {
    // This path is also set in backend config file
    type: "auth",
    href: "/auth/sign-up",
    view_with_completed_org: false
  },
  partnersPath: {
    type: "static",
    href: "/partners",
    view_with_completed_org: false
  },
  partnersApplicationPath: {
    type: "static",
    href: "/partner-application",
    view_with_completed_org: false
  },
  privacyPath: {
    type: "static",
    href: "/terms-privacy",
    view_with_completed_org: true
  },
  invoicePaymentPath: {
    href: "/invoice",
    type: "organization",
    view_with_completed_org: true
  },
  showPaymentFormPath: {
    type: "organization",
    href: "/payment_form",
    view_with_completed_org: true
  },
  couponsPath: {
    type: "admin",
    href: "/admin/coupons",
    route: "/admin/stripe_coupons",
    view_with_completed_org: true
  },
  organizationSubscriptionTierOverridesPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/admin/organization_subscription_tier_overrides"
  },
  platformDataPath: {
    type: "admin",
    href: "/admin/platform_data",
    view_with_completed_org: true
  },
  numberMeterdPricesPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/number_metered_prices"
  },
  meterdPricesPath: {
    type: "static",
    href: "/metered_prices",
    view_with_completed_org: true
  },
  smsMeterdPricesPath: {
    type: "static",
    href: "/sms_metered_prices",
    view_with_completed_org: true
  },
  inboundCallMeterdPricesPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/inbound_call_metered_prices"
  },
  organizationMeteredFeesPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/admin/organization_metered_fees"
  },
  organizationNumberFeesPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/admin/organization_number_fees"
  },
  organizationSmsFeesPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/admin/organization_sms_fees"
  },
  adminDashboardPath: {
    type: "admin",
    href: "/admin",
    view_with_completed_org: true
  },
  adminValidateCouponPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/admin/stripe_coupons/validate_name"
  },
  organizationsPath: {
    type: "admin",
    href: "/admin/organizations",
    view_with_completed_org: true
  },
  adminPartnersPath: {
    type: "admin",
    href: "/admin/partners",
    view_with_completed_org: true
  },
  getResourceFiltersPath: {
    type: "organization",
    href: "/resource_filters",
    view_with_completed_org: true
  },
  getResourceEventsPath: {
    type: "organization",
    href: "/resource_events",
    view_with_completed_org: true
  },
  resetPasswordPath: {
    type: "auth",
    href: "/auth/reset-password",
    view_with_completed_org: false
  },
  forgotPasswordPath: {
    type: "auth",
    href: "/auth/forgot-password",
    view_with_completed_org: false
  },
  acceptableUsePath: {
    type: "static",
    href: "/terms-acceptable-use",
    view_with_completed_org: true
  },
  connectAccountPath: {
    type: "static",
    href: "/connect-account",
    view_with_completed_org: true
  },
  paymentsPath: {
    type: "static",
    href: "/product-payments",
    view_with_completed_org: true
  },
  alternativesPath: {
    type: "static",
    href: "/alternatives",
    view_with_completed_org: true
  },
  frontPath: {
    type: "static",
    href: "/front-alternative",
    view_with_completed_org: true
  },
  dialpadPath: {
    type: "static",
    href: "/dialpad-alternative",
    view_with_completed_org: true
  },
  aircallPath: {
    type: "static",
    href: "/aircall-alternative",
    view_with_completed_org: true
  },
  apolloIOPath: {
    type: "static",
    href: "/apolloIO-alternative",
    view_with_completed_org: true
  },
  zendeskPath: {
    type: "static",
    href: "/zendesk-alternative",
    view_with_completed_org: true
  },
  persistIQPath: {
    type: "static",
    href: "/persistIQ-alternative",
    view_with_completed_org: true
  },
  talkdeskPath: {
    type: "static",
    href: "/talkdesk-alternative",
    view_with_completed_org: true
  },
  outreachIOPath: {
    type: "static",
    href: "/outreachIO-alternative",
    view_with_completed_org: true
  },
  cloudtalkPath: {
    type: "static",
    href: "/cloudtalk-alternative",
    view_with_completed_org: true
  },
  salesloftPath: {
    type: "static",
    href: "/salesloft-alternative",
    view_with_completed_org: true
  },
  AcceptInvitationPath: {
    type: "onboarding",
    view_with_completed_org: true,
    href: "/auth/accept-invitation"
  },
  switchingWorkspacePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/switch-workspace"
  },
  earlyStagePath: {
    type: "static",
    view_with_completed_org: true,
    href: "/solution-early-stage"
  },
  sharedInboxPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-shared-inbox"
  },
  outboundVoicePath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-voice"
  },
  callDeflectionPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-inbound-call-deflection"
  },
  p2pCampaignsPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-sms-p2p-campaigns"
  },
  emailAutomationPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-email-automation"
  },
  formTrackingPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-form-tracking"
  },
  webChatPath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-web-chat"
  },
  campaignSequencePath: {
    type: "static",
    view_with_completed_org: true,
    href: "/product-campaign-sequence"
  },
  customerSuccessPath: {
    href: "/solution-customer-success",
    type: "static",
    view_with_completed_org: true
  },
  staffRecruitingPath: {
    type: "static",
    href: "/staff-recruiting",
    view_with_completed_org: true
  },
  securityCompliancePath: {
    type: "static",
    href: "/security-compliance",
    view_with_completed_org: true
  },
  politicsAdvocacyCampaignsPath: {
    type: "static",
    href: "/politics-advocacy-campaigns",
    view_with_completed_org: true
  },
  logisticsPath: {
    type: "static",
    href: "/logistics",
    view_with_completed_org: true
  },
  b2bSaasPath: {
    type: "static",
    href: "/b2b-saas",
    view_with_completed_org: true
  },
  callCenterPath: {
    type: "static",
    href: "/call-center",
    view_with_completed_org: true
  },
  customerSupportPath: {
    type: "static",
    href: "/customer-support",
    view_with_completed_org: true
  },
  salesPath: {
    type: "static",
    href: "/sales",
    view_with_completed_org: true
  },
  adminPartnerShowPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/admin/partners/[id]"
  },
  connectEmailRedirectPath: {
    type: "onboarding",
    href: "/connect-email",
    view_with_completed_org: false
  },
  connectEmailPath: {
    type: "onboarding",
    href: "/auth/connect-email",
    view_with_completed_org: false
  },
  inviteMembersPath: {
    type: "onboarding",
    href: "/auth/invite-members",
    view_with_completed_org: false
  },
  pickFreeNumberPath: {
    type: "onboarding",
    href: "/auth/pick-free-number",
    view_with_completed_org: false
  },
  newWorkspacePath: {
    type: "onboarding",
    href: "/auth/new-workspace",
    view_with_completed_org: true
  },
  confirmEmailPath: {
    type: "onboarding",
    href: "/auth/confirm-email",
    view_with_completed_org: true
  },
  currentUserPath: {
    type: "organization",
    href: "/users/current_user",
    view_with_completed_org: true
  },
  chooseWorkSpacePath: {
    type: "onboarding",
    view_with_completed_org: true,
    href: "/auth/choose-workspace"
  },
  userOrganizationsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/users/[id]/organizations"
  },
  showOrganizationPath: {
    type: "organization",
    view_with_completed_org: true,
    route: "/organizations/[organization_id]",
    href: "/organizations/[organization_id]/settings"
  },
  inboxPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/inbox"
  },
  segmentsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/segments"
  },
  groupsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/groups"
  },
  numbersPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/numbers",
    route: "/organizations/[organization_id]/numbers"
  },
  verifiedNumbersPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/verified-numbers",
    route: "/organizations/[organization_id]/verified_numbers"
  },
  emailInboxAssignablesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/email-inbox-assignables",
    route: "/organizations/[organization_id]/email_inbox_assignables"
  },
  memberEmailInboxPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/members/[member_id]/member_email_inbox"
  },
  emailInboxAssignablePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/email-inbox-assignables/[id]",
    route: "/organizations/[organization_id]/email_inbox_assignables/[id]"
  },
  tasksPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/tasks"
  },
  taskStatsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/tasks/stats"
  },
  teamsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/teams"
  },
  dncPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/dncs"
  },
  rolesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/roles"
  },
  rolePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/roles/[id]"
  },
  itemsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/items"
  },
  membersPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/members"
  },
  peoplePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/[vocabulary]"
  },
  // todo remove this
  xPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/x"
  },
  getInvoicesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/invoices"
  },
  partnerAccountsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/accounts"
  },
  organizationSettingsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/settings"
  },
  templatesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/templates",
    route: "/organizations/[organization_id]/templates"
  },
  templateFoldersPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/template_folders"
  },
  showTemplateFolderPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/template-folders/[id]",
    route: "/organizations/[organization_id]/template_folders/[id]"
  },
  tagsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/tags",
    route: "/organizations/[organization_id]/tags"
  },
  teamPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/teams/[id]"
  },
  sequenceStatsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/sequences/[id]"
  },
  callsCampaignReportsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/campaigns/[id]/reports/calls"
  },
  conversationsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/conversations"
  },
  conversationEventsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/conversations/[id]/events"
  },
  contactEventAttachmentsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/contact_events/attachments"
  },
  organizationPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/organization"
  },
  getPermissionGroupsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/permission_groups"
  },
  numberGroupsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/number-groups",
    route: "/organizations/[organization_id]/number_groups"
  },
  showNumberGroupPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/number-groups/[id]",
    route: "/organizations/[organization_id]/number_groups/[id]"
  },
  emailInboxesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/email-inboxes",
    route: "/organizations/[organization_id]/email_inboxes"
  },
  mergeVariablesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/merge-variables",
    route: "/organizations/[organization_id]/merge_variables"
  },
  defaultSharedInboxTeamPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/default_shared_inbox_team",
    route: "/organizations/[organization_id]/default_shared_inbox_team"
  },
  defaultTeamPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/teams/default_team",
    route: "/organizations/[organization_id]/teams/default_team"
  },
  conferencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/conferences"
  },
  conferencePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/conferences/[id]"
  },
  conferenceIndexStatsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/conferences/index_stats"
  },
  showMemberPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/members/[id]"
  },
  showGroupPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/groups/[id]"
  },
  showSegmentPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/segments/[id]"
  },
  dataUploadsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/import-history",
    route: "/organizations/[organization_id]/data_uploads"
  },
  paymentFormsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/payment-forms",
    route: "/organizations/[organization_id]/payment_forms"
  },
  acceptPaymentsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/accept-payments"
  },
  callSettingPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/call_settings/[id]"
  },
  chargesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/transactions/charges"
  },
  refundsPath: {
    type: "organization",
    view_with_completed_org: true,
    route: "/organizations/[organization_id]/refunds",
    href: "/organizations/[organization_id]/transactions/refunds"
  },
  inboundCallsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/calls/inbound-calls"
  },
  outboundCallsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/calls/outbound-calls"
  },
  invoicesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/transactions/invoices"
  },
  partnerIdPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/partners/[partner_id]"
  },
  platformSubscriptionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/platform_subscriptions"
  },
  platformSubscriptionPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/platform_subscriptions/show"
  },
  licensesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/licenses"
  },
  platformFeaturePath: {
    type: "admin",
    href: "/platform_feature",
    view_with_completed_org: true
  },
  platformFeatureGroupsPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/platform_feature_groups"
  },
  subscriptionTierBillablePlatformProductsPath: {
    type: "admin",
    view_with_completed_org: true,
    href: "/subscription_tier_billable_platform_products"
  },
  organizationSubscriptionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/transactions/subscriptions",
    route: "/organizations/[organization_id]/organization_subscriptions"
  },
  preAuthorizedPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/transactions/pre-authorized",
    route: "/organizations/[organization_id]/transactions/pre_authorized"
  },
  templateTagsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/template_tags"
  },
  callDispositionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/call-dispositions",
    route: "/organizations/[organization_id]/call_dispositions"
  },
  callPurposesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/call-purposes",
    route: "/organizations/[organization_id]/call_purposes"
  },
  integrationsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/integrations"
  },
  integrationPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/integrations/[integration_slug]"
  },
  integrationsCategoryTypesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/integration_category_types"
  },
  organizationIntegrationsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/organization_integrations"
  },
  showIntegrationPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/integrations/[id]"
  },
  ngpVanPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/integrations/ngp-van"
  },
  memberStatusesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/member-statuses",
    route: "/organizations/[organization_id]/member_statuses"
  },
  statusesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/statuses"
  },
  sequenceAudiencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequence_audiences"
  },
  sequenceExclusionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequence-exclusions",
    route: "/organizations/[organization_id]/sequence_exclusions"
  },
  sequenceExclusionAudiencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequence-exclusion-audiences",
    route: "/organizations/[organization_id]/sequence_exclusion_audiences"
  },
  automationsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/automations"
  },
  sequenceStatusStatPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequences/sequence_stats",
    route: "/organizations/[organization_id]/sequences/sequence_stats"
  },
  sequencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequences"
  },
  showSequencePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequences/[id]"
  },
  sequenceItemsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sequence-items",
    route: "/organizations/[organization_id]/sequence_items"
  },
  siteVisitorLivePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/live-visit",
    route: "/organizations/[organization_id]/site_visitors/online"
  },
  siteVisitorHistoryPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/visit-history",
    route: "/organizations/[organization_id]/site_visitors"
  },
  siteVisitorsStatsCountPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/live-visit",
    route: "/organizations/[organization_id]/reports/site_visitors/site_visitors_stats_count"
  },
  siteVisitorLiveReportsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/site_visitors/online_site_visitors"
  },
  siteVisitorFormSubmissionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/form-submissions",
    route: "/organizations/[organization_id]/site_visitors/form_submissions"
  },
  siteVisitsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/site_visits"
  },
  formSubmissionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/form_submissions"
  },
  formSubmissionFormGroupsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/form_submission_form_groups"
  },
  billingPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/billing"
  },
  productPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/products/[stbpp_id]"
  },
  addonPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/addons/[stbpp_id]"
  },
  callReportsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/calls"
  },
  todaysStatPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/organization_stats/todays_stat"
  },
  campaignsStatsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/campaigns"
  },
  OutboundHeatMapPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/campaigns/outbound_heat_map"
  },
  lifetimeConferencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/conferences"
  },
  dailyConferencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/conferences/daily"
  },
  callPurposeConferencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/conferences/call_purposes"
  },
  callDispositionConferencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/conferences/call_dispositions"
  },
  liveConferencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/conferences/live"
  },
  statusReportsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/reports/statuses"
  },
  completeStripeIntegrationPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/complete-stripe-integration"
  },
  siteWidgetIndexPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/site-widgets",
    route: "/organizations/[organization_id]/site_widgets"
  },
  showSiteWidgetPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/site-widgets/[id]",
    route: "/organizations/[organization_id]/site_widgets/[id]"
  },
  billingInvoicesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/billing_invoices"
  },
  requestsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/requests"
  },
  billingEventsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/billing_events"
  },
  getCardsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/cards"
  },
  getAccountReloadsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/account_reloads"
  },
  getBankAccountsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/bank_accounts"
  },
  getBillingContactsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/billing_contacts"
  },
  getTransactionsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/transactions"
  },
  formSubmissionConfigPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/form_submission_configs"
  },
  validateConfigPageUrlPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/form_submission_configs/validate_page_url_path"
  },
  formSubmissionFormsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/form_submission_forms"
  },
  groupPeoplePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/group_people"
  },
  contactEventsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/contact_events"
  },
  rulesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/rules"
  },
  showWorkflowPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/workflows/[id]",
    route: "/organizations/[organization_id]/rules/[id]"
  },
  showWorkflowAudiencesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/rules/[id]/audiences",
    route: "/organizations/[organization_id]/rules/[id]/audiences"
  },
  officeHoursPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/office_hours"
  },
  stripeIntegrationUrlPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/stripe_integration_url"
  },
  everyoneApiDataPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/enrichments/everyone_api"
  },
  invitationsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/invitations"
  },
  assignablesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/assignables"
  },
  fragmentablesPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/fragmentables"
  },
  testFormsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/test-forms"
  },
  uploadsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/uploads"
  },
  callSettingsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/call_settings"
  },
  smsSettingsPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/sms_settings"
  },
  generateTelnyxJwtPath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/members/[member_id]/generate_telnyx_jwt"
  },
  holdOrUnholdConferencePath: {
    type: "organization",
    view_with_completed_org: true,
    href: "/organizations/[organization_id]/conferences/[conference_id]/hold_or_unhold"
  }
};

const getPath = (pathName, params = {}) => {
  const { href, route } = paths[pathName];

  let as = href;
  let apiRoute = route;

  if (params) {
    Object.keys(params).forEach((key) => {
      if (apiRoute) apiRoute = apiRoute.replace(`[${key}]`, params[key]);
      as = as.replace(`[${key}]`, params[key]);
    });
  }

  const data = { href, as };
  if (apiRoute) data.route = apiRoute;
  return data;
};

const pathByHref = Object.values(paths).reduce((acc, val) => {
  acc[val.href] = val;
  return acc;
}, {});

const viewWithCompletedOrg = (href) => pathByHref[href].view_with_completed_org;
const isPathType = (href, type) => pathByHref[href].type === type;

const baseUrl = () => {
  if (process.env.NEXT_PUBLIC_STAGE === "development") {
    // When testing multi-tenant locally, you can use a different port. See Caddyfile on backend for port definitions.
    const port = nakedUrl === "localhost:3000" ? 3001 : 3003;
    return `https://api.localhost:${port}/v1`;
  }
  return `${nakedUrl.replace("www", "https://api")}/v1`;
};

export default getPath;
export { baseUrl, isPathType, viewWithCompletedOrg };
