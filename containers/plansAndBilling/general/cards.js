import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import CardModal from "./cardModal";
import getPath from "../../../config/url";
import Image from "../../../components/image";
import DistroModal from "../../../components/modal";
import getCards from "../../../actions/cards/getCards";
import SuspenseComponent from "../../../components/suspense";
import destroyCard from "../../../actions/cards/destroyCard";
import { useWithSWR } from "../../../components/swr/withSWR";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { capitalize, cardImageLabel } from "../../../lib/object";
import plusIconImage from "../../../public/images/plus-icon.svg";
import generalNotification from "../../../lib/notifications/general";
import LineSkeleton from "../../../components/skeletons/common/line";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { cardHasExpired, cardImages } from "../../../lib/resourceUtil/cards";

const Cards = ({ auth, online, canView, canEdit, getCards, openToastr, destroyCard, updatePrompt }) => {
  const cardId = useRef();

  const [showAddCardModal, setShowAddCardModal] = useState(false);

  const toggleShowAddCardModal = useCallback(() => setShowAddCardModal((show) => !show), []);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("getCardsPath", { organization_id: auth.organization.id }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const fetchOn = () => canView;

  const { data, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: getCards
  });

  const cards = Object.values(data?.card || {});

  const renderCards = () => {
    return (
      <>
        {cards.map((card) => {
          const { id, attributes } = card;
          const expired = cardHasExpired(attributes.exp_month, attributes.exp_year);

          return (
            <div key={id} className={`billing-flex-item${expired ? " expired" : ""}`}>
              <div className="billing-main-info">
                <Image src={`/images/${cardImages[cardImageLabel(attributes.brand)]}.svg`} alt="" />
                <span>
                  {capitalize(cardImageLabel(attributes.brand))}:&nbsp;
                  <b>{`****${attributes.last_four}`}</b>
                </span>
              </div>
              <div className="billing-main-info spaced">
                {expired ? "Expired" : "Expires"} &nbsp;
                <span className="has-text-dark">{`${attributes.exp_month}/${attributes.exp_year}`}</span>
              </div>
              <div className="billing-main-footer">
                {canEdit && (
                  <a
                    className="link-blue"
                    onClick={() => {
                      cardId.current = id;
                      toggleShowAddCardModal();
                    }}
                  >
                    Update
                  </a>
                )}

                {canEdit && !attributes.is_default && (
                  <a
                    onClick={() => {
                      cardId.current = id;
                      triggerCardDelete();
                    }}
                    className="has-text-danger btn-icon-clickable"
                  >
                    <i className="fa fa-trash-alt" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </>
    );
  };

  const renderCardSkeleton = () => {
    return (
      <div className="billing-flex-item">
        <div className="billing-main-info">
          <LineSkeleton width={30} height={25} />
          &nbsp;&nbsp;
          <span>
            <LineSkeleton width={100} height={20} />
          </span>
        </div>
        <div className="billing-main-info spaced">
          <LineSkeleton width={100} height={20} />
          &nbsp;&nbsp;
          <span className="has-text-dark">
            <LineSkeleton width={100} height={20} />
          </span>
        </div>
        <div className="billing-main-footer">
          {canEdit && <LineSkeleton width={50} height={15} />}

          {canEdit && <LineSkeleton width={20} height={15} />}
        </div>
      </div>
    );
  };

  const renderAddCard = () => {
    return (
      <div
        onClick={() => {
          cardId.current = undefined;
          toggleShowAddCardModal();
        }}
        className="billing-flex-item placeholder"
      >
        <Image src={plusIconImage} alt="" width="32" />
        <span>Add card</span>
      </div>
    );
  };

  const renderAddCardSkeleton = () => (
    <div className="billing-flex-item placeholder">
      <LineSkeleton width={25} height={25} />
      <span>
        <LineSkeleton width={100} height={15} />
      </span>
    </div>
  );

  const renderAddCardModal = () => {
    return (
      <DistroModal
        open={showAddCardModal}
        closeModal={toggleShowAddCardModal}
        modalClass="add-payment-method-modal relay-modal"
      >
        <CardModal
          online={online}
          afterSave={(res) => {
            mutateData(res);
            toggleShowAddCardModal();
          }}
          close={toggleShowAddCardModal}
          card={data?.card?.[cardId.current]}
        />
      </DistroModal>
    );
  };

  const deleteCard = useCallback(() => {
    return destroyCard(cardId.current).then(() => {
      mutateDataResource("card", cardId.current);
      updatePrompt({ open: false });
      openToastr(
        generalNotification({
          resource: "cards",
          notificationText: "Card removed successfully"
        })
      );
    });
  }, [destroyCard, openToastr, updatePrompt, mutateDataResource]);

  const triggerCardDelete = () => {
    const card = data.card[cardId.current];

    updatePrompt({
      open: true,
      callback: deleteCard,
      headerText: "Remove Card",
      message: `Remove card **** **** **** ${card.attributes.last_four}?`
    });
  };

  return (
    <>
      {renderAddCardModal()}
      <div>
        <h2 className="team-title">Payment method (card)</h2>
        <div className="billing-flex-container">
          <SuspenseComponent
            hasData
            auth={auth}
            data={data}
            component={renderCards}
            skeleton={() => (
              <>
                {renderCardSkeleton()}
                {renderCardSkeleton()}
              </>
            )}
          />
          <SuspenseComponent
            hasData
            auth={auth}
            data={data}
            component={renderAddCard}
            skeleton={renderAddCardSkeleton}
          />
        </div>
        <hr className="billing-divider" />
      </div>
    </>
  );
};

Cards.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  getCards: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  destroyCard: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getCards,
  openToastr,
  destroyCard,
  updatePrompt
})(Cards);
