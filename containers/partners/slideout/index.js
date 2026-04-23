import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { Component } from "react";
import { serialize as objectToFormData } from "object-to-formdata";

import CreatePartnerBody from "./body";
import getPath from "../../../config/url";
import CreatePartnerHeader from "./header";
import CreatePartnerFooter from "./footer";
import CreatePartnerProgress from "./progress";
import PartnerPricingTab from "./forms/pricing";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import PartnerContactPersonTab from "./forms/contactPerson";
import updatePartner from "../../../actions/partners/updatePartner";
import PartnerCompanyInformationTab from "./forms/companyInformation";
import { dispatchOtherReplay, parse422Errors } from "../../../lib/object";
import { partnerInitialValues } from "../../../lib/resourceUtil/partners";
import createAdminPartner from "../../../actions/partners/createAdminPartner";

const stages = [
  {
    component: PartnerContactPersonTab,
    label: "Contact Person"
  },
  {
    component: PartnerCompanyInformationTab,
    label: "Company Information"
  },
  {
    component: PartnerPricingTab,
    label: "Pricing"
  }
];

class CreatePartner extends Component {
  constructor(props) {
    super(props);
    autoBind(this);
    const { partner } = props;
    this.state = {
      partner,
      currentStage: 0
    };
    this.initialValues = partnerInitialValues(partner);
  }

  async submit(values) {
    const {
      online,
      updateState,
      updatePartner,
      createAdminPartner
    } = this.props;
    const { partner } = this.state;
    if (!online) return;

    const data = {
      ...values,
      country: values.country.value,
      team_size: values.team_size.value,
      partner_type: values.partner_type.value,
      number_of_clients: values.number_of_clients.value,
      subscription_products_discount:
        values.subscription_products_discount || 0,
      sign_up_path: getPath("signUpPath").as,
      markup_commission: values.markup_commission || 0,
      metered_products_discount: values.metered_products_discount || 0
    };
    if (data.partner_type === "white_label") {
      data.organization_id = values.organization.id;
    } else {
      data.markup_commission = 0;
    }
    if (data.logo?.[0]) data.logo = values.logo[0].file;
    const formData = objectToFormData(data);
    dispatchOtherReplay(this.submit, values);
    try {
      const response = partner
        ? await updatePartner({ id: partner.id, partner: formData })
        : await createAdminPartner(formData);
      updateState(response);
      this.setState({
        partner: Object.values(response.partner)[0]
      });
    } catch (error) {
      return parse422Errors(error, error => this.setState({ error }));
    }
  }

  nextStage() {
    this.setState(prevState => ({
      currentStage: prevState.currentStage + 1
    }));
  }

  previousStage() {
    this.setState(prevState => ({ currentStage: prevState.currentStage - 1 }));
  }

  render() {
    const { currentStage, partner, error } = this.state;
    const { removeLogo, closeSlideOut, online } = this.props;

    const showBackButton = currentStage > 0;
    const stage = stages[currentStage].component;
    const isFinalStage = currentStage === stages.length - 1;

    return (
      <Form
        onSubmit={this.submit}
        subscription={FORM_SUBSCRIPTION}
        initialValues={this.initialValues}
        render={({ form, handleSubmit, submitting, hasValidationErrors }) => {
          this.form = form;
          return (
            <>
              <CreatePartnerHeader
                closeSlideOut={closeSlideOut}
                action={partner ? "edit" : "create"}
              />
              <CreatePartnerProgress
                stages={stages}
                currentStage={currentStage}
              />
              <CreatePartnerBody
                form={form}
                error={error}
                Stage={stage}
                online={online}
                partner={partner}
                removeLogo={removeLogo}
              />
              <CreatePartnerFooter
                submit={handleSubmit}
                next={this.nextStage}
                prev={this.previousStage}
                isFinalStage={isFinalStage}
                showBackButton={showBackButton}
                disabled={submitting || hasValidationErrors || !online}
              />
            </>
          );
        }}
      />
    );
  }
}

CreatePartner.defaultProps = {
  partner: undefined
};

CreatePartner.propTypes = {
  online: PropTypes.bool.isRequired,
  removeLogo: PropTypes.func.isRequired,
  updateState: PropTypes.func.isRequired,
  updatePartner: PropTypes.func.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  partner: PropTypes.objectOf(PropTypes.any),
  createAdminPartner: PropTypes.func.isRequired
};

export default connect(
  null,
  { createAdminPartner, updatePartner }
)(CreatePartner);
