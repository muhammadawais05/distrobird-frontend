import produce from "immer";
import Head from "next/head";
import autobind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";
import * as React from "react";
import Parser from "html-react-parser";
import { useRouter } from "next/router";

import InvoiceSummary from "./summary";
import PaymentForm from "./paymentForm";
import Confirmation from "./confirmation";
import getPath from "../../../config/url";
import WithSWR from "../../../components/swr/withSWR";
import { numberWithCommas } from "../../../lib/number";
import { formatTableDate } from "../../../lib/dateUtil";
import { createToken } from "../../../lib/resourceUtil/cards";
import invoicePayment from "../../../actions/invoices/payment";
import acmeLogoImage from "../../../public/images/acme-logo.svg";
import { appName, stringToNames, url } from "../../../lib/object";
import { parseResponse } from "../../../lib/resourceUtil/invoices";
import createTransaction from "../../../actions/transactions/createTransaction";

class InvoicePayment extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      paid: false,
      currentTab: 0,
      cardError: ""
    };
    const {
      router: {
        query: { preview, uid }
      }
    } = props;
    this.uid = uid;
    this.previewMode = preview === "true";
    this.tabs = [InvoiceSummary, PaymentForm];
    autobind(this);
  }

  nextTab() {
    const { currentTab } = this.state;
    this.updateState({ currentTab: currentTab + 1 });
  }

  prevTab() {
    const { currentTab } = this.state;
    this.updateState({ currentTab: currentTab - 1 });
  }

  async submit(values) {
    const { invoice } = this.data;
    const { createTransaction, online, stripe } = this.props;
    if (!online) return undefined;

    const stripe_data = await createToken(values, stripe, (cardError) => this.updateState({ cardError }));
    if (stripe_data) {
      this.updateState({ cardError: "" });
      const paymentData = {
        stripe_data,
        invoice_uid: this.uid,
        organization_id: invoice.attributes.organization_id
      };
      return createTransaction(paymentData)
        .then(() => this.updateState({ paid: true }))
        .catch((error) => console.log(error));
    }
  }

  updateState(data) {
    this.setState(
      produce((draft) => {
        if (data.paid) draft.paid = data.paid;

        if (data.currentTab !== undefined) draft.currentTab = data.currentTab;

        if (data.cardError !== undefined) draft.cardError = data.cardError;
      })
    );
  }

  confirmationMessage() {
    const { person, invoice, support_email, support_phone_number } = this.data;
    const showEmail = invoice.attributes.show_support_email && support_email;
    const showNumber = invoice.attributes.show_support_phone_number && support_phone_number;

    let message = `Thanks ${
      stringToNames(person.attributes.full_name).firstName
    }! An email receipt has been sent to you.`;

    if (showEmail || showNumber) {
      message += " If you have any questions, please ";
      if (showNumber) {
        message += `text ${support_phone_number.attributes.friendly_name}`;
      }

      if (showEmail) {
        message += `${showNumber ? " or " : ""}`;
        message += `send an email to ${support_email.attributes.source}.`;
      } else {
        message += ".";
      }
    }

    return message;
  }

  organizationAddress() {
    let organizationAddress = "";
    const {
      invoice,
      organization: {
        attributes: { country, state, address, city }
      }
    } = this.data;
    if (invoice.attributes.show_support_address) {
      if (address) organizationAddress += `${address}`;
      if (city) {
        organizationAddress += `${organizationAddress ? ", " : ""}${city}`;
      }
      if (state) {
        organizationAddress += `${organizationAddress ? ", " : ""}${state}`;
      }
      if (country) {
        organizationAddress += `${organizationAddress ? ". " : ""}${country}`;
      }
    }
    return organizationAddress;
  }

  organizationContact() {
    const { invoice, organization, support_email, support_phone_number } = this.data;
    let contact = "";
    if (invoice.attributes.show_support_email && support_email) {
      contact += `For any further enquires please contact ${organization.attributes.name} on <a>${support_email.attributes.source}</a>`;
    }
    if (invoice.attributes.show_support_phone_number && support_phone_number) {
      contact += contact
        ? ` or call <a>${support_phone_number.attributes.friendly_name}</a>.`
        : `For any further enquires please call ${organization.attributes.name} on <a>${support_phone_number.attributes.friendly_name}</a>.`;
    } else {
      contact += `${contact ? "." : ""}`;
    }
    return contact;
  }

  invoiceAmounts() {
    const { invoiceItems, invoice, itemAmounts } = this.data;
    const {
      attributes: { charge_additional_fee, additional_fees }
    } = invoice;

    const amount = Object.values(invoiceItems).reduce((total, { attributes: { item_amount_id, amount, quantity } }) => {
      if (item_amount_id && itemAmounts[item_amount_id]) {
        return total + parseInt(itemAmounts[item_amount_id].attributes.amount) * quantity;
      }
      return total + amount * quantity;
    }, 0);

    let additionalFee = 0;
    if (charge_additional_fee) {
      additionalFee = additional_fees.reduce((total, fee) => {
        if (!fee.value) return total;
        if (fee.type === "amount") return total + fee.value;
        if (fee.type === "percent") {
          return total + (fee.value * amount) / 100.0;
        }
        return total;
      }, 0);
    }

    return {
      amount: numberWithCommas(amount / 100.0),
      additionalFee: numberWithCommas(additionalFee / 100.0),
      total: numberWithCommas((amount + additionalFee) / 100.0)
    };
  }

  render() {
    const { stripe, data, online, router } = this.props;
    this.data = parseResponse(data);
    const { items, person, invoice, itemAmounts, organization, invoiceItems } = this.data;

    const { paid, currentTab, cardError } = this.state;

    const Tab = this.tabs[currentTab];
    const orgImage = organization.attributes.logo[0];

    const amounts = this.invoiceAmounts();

    return (
      <>
        <Head>
          <meta property="og:title" content={invoice.attributes.title} />
          <meta property="og:url" content={`${url}${router.asPath}`} />
          {orgImage && <meta property="og:image" content={orgImage.url} />}
          <meta property="og:description" content={`${organization.attributes.name} requests ${amounts.total}`} />
        </Head>
        <header className="invoice-wrapper-head">
          <section className="invoice-container">
            <div
              className="company-logo"
              style={{
                backgroundImage: `url(${orgImage ? orgImage.url : acmeLogoImage})`
              }}
            />
            <h5 className="company-name">{invoice.attributes.title}</h5>
            <span className="invoice-number">{`Invoice #: ${invoice.attributes.number}`}</span>
          </section>
        </header>
        <article className="invoice-wrapper-body">
          <section className="invoice-container">
            {(paid || invoice.attributes.paid) && !this.previewMode ? (
              <Confirmation
                person={person}
                organization={organization}
                totalAmount={amounts.total}
                confirmationMessage={this.confirmationMessage()}
              />
            ) : (
              <>
                <section className="invoice-amount-wrapper">
                  <h4 className="invoice-total-amount">{amounts.total}</h4>
                  {invoice.attributes.due_at && (
                    <span className="invoice-due-date">
                      Payment due by <b>{formatTableDate(invoice.attributes.due_at)}</b>
                    </span>
                  )}
                  <span className="invoice-billed-to">
                    <b>{`Billed to ${person.attributes.full_name}`}</b>
                  </span>
                </section>
                <Tab
                  items={items}
                  person={person}
                  invoice={invoice}
                  amounts={amounts}
                  submit={this.submit}
                  cardError={cardError}
                  nextTab={this.nextTab}
                  prevTab={this.prevTab}
                  itemAmounts={itemAmounts}
                  invoiceItems={invoiceItems}
                  organization={organization}
                  disabled={!stripe || this.previewMode || invoice.attributes.cancelled || !online}
                />
              </>
            )}
          </section>
          <footer className="invoice-wrapper-footer">
            <span className="footer-row">
              Powered by{" "}
              <a className="alto-link" href="/">
                {appName}
              </a>
            </span>
            <span className="footer-row">{Parser(this.organizationContact())}</span>
            <span className="footer-row company-address">{this.organizationAddress()}</span>
          </footer>
        </article>
      </>
    );
  }
}

InvoicePayment.defaultProps = {
  stripe: null
};

InvoicePayment.propTypes = {
  online: PropTypes.bool.isRequired,
  stripe: PropTypes.instanceOf(Object),
  createTransaction: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

const Component = ({ invoicePayment, stripe, createTransaction, online }) => {
  const count = useRef(0);

  const router = useRouter();

  const {
    query: { uid, preview }
  } = router;

  const params = useRef({});

  if (!params.current.uid && uid) {
    params.current = { uid, preview };
  }

  const baseUrl = useRef("");

  if (baseUrl.current === "" && uid) {
    baseUrl.current = getPath("invoicePaymentPath").as;
  }

  const fetchOn = () => {
    if (uid) return true;
    throw "incomplete parameters";
  };

  const fetcher = (path, normalize) => {
    count.current = count.current + 1;
    const url = `${path}&increment_views=${count.current <= 1}`;
    return invoicePayment(url, normalize);
  };

  return (
    <WithSWR online={online} fetchOn={fetchOn} fetcher={fetcher} params={params.current} baseUrl={baseUrl.current}>
      {({ data, isValidating }) => {
        return data ? (
          <InvoicePayment
            data={data}
            online={online}
            stripe={stripe}
            router={router}
            isValidating={isValidating}
            createTransaction={createTransaction}
          />
        ) : (
          <>TODO SKELETON</>
        );
      }}
    </WithSWR>
  );
};

Component.defaultProps = {
  stripe: null
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  stripe: PropTypes.instanceOf(Object),
  invoicePayment: PropTypes.func.isRequired,
  createTransaction: PropTypes.func.isRequired
};

const Invoice = connect(null, { invoicePayment, createTransaction })(Component);

Invoice.propTypes = {
  online: PropTypes.bool.isRequired
};

export default Invoice;
