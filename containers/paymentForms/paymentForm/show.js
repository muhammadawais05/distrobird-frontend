import produce from "immer";
import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component, useRef } from "react";
import { Form } from "react-final-form";
import { useRouter } from "next/router";
import arrayMutators from "final-form-arrays";

import WidgetForm from "./widgetForm";
import getPath from "../../../config/url";
import WidgetDetails from "./widgetDetails";
import EmbedPaymentForm from "../embed/index";
import DistroModal from "../../../components/modal";
import { parse422Errors } from "../../../lib/object";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import widgetLogin from "../../../actions/users/widgetLogin";
import { useWithSWR } from "../../../components/swr/withSWR";
import { createToken } from "../../../lib/resourceUtil/cards";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import showPaymentForm from "../../../actions/paymentForms/showPaymentForm";
import createTransaction from "../../../actions/transactions/createTransaction";
import { parseResponse, initialValues, extractChargeData } from "../../../lib/resourceUtil/paymentWidget";

class PaymentComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cards: {},
      error: "",
      user: null,
      stripeError: "",
      userExists: false,
      showEmbedModal: false,
      asyncValidatingEmail: false,
      showRelayConfirmationPage: false
    };
    const {
      router: {
        query: { preview }
      }
    } = props;
    this.previewMode = preview === "true";
    autoBind(this);
  }

  onEmailBlur(e, onAsyncValidation) {
    if (this.previewMode) return;

    const email = e.target.value.trim();

    if (email.length) {
      const { asyncValidate, online } = this.props;
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate email when offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      const params = { email, type: "for_payment_widget" };

      asyncValidate(getPath("validateUserEmail").as, params).then((response) => {
        if (response.valid !== undefined) {
          onAsyncValidation({
            asyncValidating: false,
            asyncErrorMessage: ""
          });
          this.updateState({ userExists: !response.valid });
        } else {
          if (response.success) {
            const asyncErrorMessage = response.response.reason?.length
              ? response.response.did_you_mean
                ? `Did you mean ${response.response.did_you_mean}`
                : "Email is invalid"
              : "";
            onAsyncValidation({
              asyncErrorMessage,
              asyncValidating: !!asyncErrorMessage
            });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Sorry, we could not validate email."
            });
          }
          this.updateState({ userExists: false });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
      this.updateState({ userExists: false });
    }
  }

  async getCards(params) {
    const { widgetLogin, online } = this.props;
    if (!online) return undefined;

    return widgetLogin(params)
      .then((response) => {
        this.updateState(response);
      })
      .catch((err) => {
        this.updateState({ toggleLoggingIn: true });
        return parse422Errors(err, (error) => this.updateState({ error }));
      });
  }

  setAsyncValidatingEmail(validating) {
    const { asyncValidatingEmail } = this.state;
    if (validating !== asyncValidatingEmail) this.updateState({ asyncValidatingEmail: validating });
  }

  setShowRelayConfirmationPage(showRelayConfirmationPage) {
    this.updateState({ showRelayConfirmationPage });
  }

  updateState(data) {
    this.setState(
      produce((draft) => {
        if (data.showRelayConfirmationPage !== undefined) {
          if (draft.showRelayConfirmationPage) {
            // ToDo should we reset form here?
          }
          draft.showRelayConfirmationPage = data.showRelayConfirmationPage;
        }

        if (data.card) {
          const cards = Object.values(data.card);
          cards.forEach((value) => {
            draft.cards[value.id] = value;
          });
          this.form.change("card", cards[0]);
        }

        if (data.userExists !== undefined) {
          draft.userExists = data.userExists;
        }

        if (data.user) {
          draft.user = Object.values(data.user)[0];
          draft.loggingIn = false;
        }

        if (data.logout) {
          draft.user = null;
          draft.cards = {};
        }

        if (data.toggleShowEmbedModal) {
          draft.showEmbedModal = !draft.showEmbedModal;
        }

        if (data.toggleLoggingIn) {
          draft.loggingIn = !draft.loggingIn;
        }

        if (data.stripeError !== undefined) {
          draft.stripeError = data.stripeError;
        }

        if (data.error !== undefined) {
          draft.error = data.error;
        }

        if (data.asyncValidatingEmail !== undefined) {
          draft.asyncValidatingEmail = data.asyncValidatingEmail;
        }
      })
    );
  }

  async submit(values) {
    const { createTransaction, online, stripe } = this.props;
    if (!online || this.previewMode) return undefined;

    const { paymentForm } = this.data;
    const chargeData = extractChargeData(values);
    chargeData.payment_form_token = paymentForm.attributes.token;
    if (!chargeData.card_id) {
      this.updateState({ stripeError: "" });
      const cardData = await createToken(values, stripe, (error) => this.updateState({ stripeError: error }));
      if (!cardData) return; // ToDo check that button is re-enabled
      chargeData.stripe_data = cardData;
    }
    return createTransaction(chargeData)
      .then(() => {
        if (paymentForm.attributes.confirmation_page === "external_confirmation") {
          location.href = paymentForm.attributes.external_confirmation_link;
        } else {
          this.updateState({ showRelayConfirmationPage: true });
        }
      })
      .catch((error) => {
        // ToDo show error notification
        console.log(error);
      });
  }

  logout() {
    this.form.change("card", undefined);
    this.updateState({ logout: true });
  }

  toggleEmbedPaymentForm() {
    this.updateState({ toggleShowEmbedModal: true });
  }

  renderEmbedModal() {
    const { online } = this.props;
    const { paymentForm } = this.data;
    const { showEmbedModal } = this.state;

    return (
      <DistroModal
        open={showEmbedModal}
        closeModal={this.toggleEmbedPaymentForm}
        modalClass="embed-form-modal relay-modal"
      >
        <EmbedPaymentForm
          online={online}
          paymentForm={paymentForm}
          closeEmbedPaymentFormModal={this.toggleEmbedPaymentForm}
        />
      </DistroModal>
    );
  }

  render() {
    const { data, stripe, online } = this.props;
    this.data = parseResponse(data);

    const { paymentForm, items, itemAmounts } = this.data;
    this.initialValues = this.initialValues || initialValues(paymentForm, items, itemAmounts);

    const { user, cards, userExists, stripeError, asyncValidatingEmail, showRelayConfirmationPage } = this.state;

    return (
      <>
        {this.renderEmbedModal()}
        <Form
          onSubmit={this.submit}
          mutators={{ ...arrayMutators }}
          subscription={FORM_SUBSCRIPTION}
          initialValues={this.initialValues}
          render={({ form, handleSubmit, hasValidationErrors, submitting }) => {
            this.form = form;
            return (
              <form onSubmit={handleSubmit} className={this.previewMode ? "for-preview" : ""}>
                {this.previewMode ? (
                  <header className="preview-header">
                    <h6 className="preview-header-text">Payment Form Preview</h6>
                    <button type="button" className="button is-link" onClick={this.toggleEmbedPaymentForm}>
                      Embed Form
                    </button>
                  </header>
                ) : (
                  ""
                )}
                <main className="payment-widget-container">
                  <section className="embed-wrapper columns">
                    <WidgetDetails
                      form={form}
                      items={items}
                      itemAmounts={itemAmounts}
                      paymentForm={paymentForm}
                      setShowRelayConfirmationPage={this.setShowRelayConfirmationPage}
                    />
                    <WidgetForm
                      user={user}
                      form={form}
                      cards={cards}
                      items={items}
                      logout={this.logout}
                      disabled={
                        !online ||
                        !stripe ||
                        submitting ||
                        this.previewMode ||
                        hasValidationErrors ||
                        asyncValidatingEmail
                      }
                      cardError={stripeError}
                      userExists={userExists}
                      getCards={this.getCards}
                      itemAmounts={itemAmounts}
                      paymentForm={paymentForm}
                      previewMode={this.previewMode}
                      checkUserExists={this.onEmailBlur}
                      asyncValidating={asyncValidatingEmail}
                      setAsyncValidating={this.setAsyncValidatingEmail}
                      showRelayConfirmationPage={showRelayConfirmationPage}
                    />
                  </section>
                </main>
              </form>
            );
          }}
        />
      </>
    );
  }
}

PaymentComponent.defaultProps = {
  stripe: null
};

PaymentComponent.propTypes = {
  online: PropTypes.bool.isRequired,
  widgetLogin: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  stripe: PropTypes.objectOf(PropTypes.any),
  createTransaction: PropTypes.func.isRequired,
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  router: PropTypes.objectOf(PropTypes.any).isRequired
};

const PaymentComponentWithSWR = (props) => {
  const { stripe, online, widgetLogin, asyncValidate, showPaymentForm, createTransaction } = props;

  const count = useRef(0);

  const router = useRouter();

  const {
    query: { token, preview }
  } = router;

  const params = useRef({});

  const baseUrl = useRef("");

  const fetchOn = () => {
    if (token) return true;

    throw new Error("incomplete parameters");
  };

  if (!params.current.token && token) {
    params.current = { token, preview };
  }

  if (baseUrl.current === "" && token) {
    baseUrl.current = getPath("showPaymentFormPath").as;
  }

  const fetcher = (path, normalize) => {
    count.current += 1;
    const url = `${path}&increment_views=${count.current <= 1}`;
    return showPaymentForm(url, normalize);
  };

  const { data } = useWithSWR({
    online,
    fetchOn,
    fetcher,
    params: params.current,
    baseUrl: baseUrl.current
  });

  return data ? (
    <PaymentComponent
      data={data}
      online={online}
      stripe={stripe}
      router={router}
      widgetLogin={widgetLogin}
      asyncValidate={asyncValidate}
      createTransaction={createTransaction}
    />
  ) : (
    <></>
  );
};

PaymentComponentWithSWR.defaultProps = {
  stripe: null
};

PaymentComponentWithSWR.propTypes = {
  online: PropTypes.bool.isRequired,
  stripe: PropTypes.instanceOf(Object),
  widgetLogin: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  showPaymentForm: PropTypes.func.isRequired,
  createTransaction: PropTypes.func.isRequired
};

const PaymentWidget = connect(null, {
  showPaymentForm,
  createTransaction,
  widgetLogin,
  asyncValidate
})(PaymentComponentWithSWR);

PaymentWidget.propTypes = {
  online: PropTypes.bool.isRequired
};

export default PaymentWidget;
