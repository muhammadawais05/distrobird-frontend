import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useState, useRef, useEffect } from "react";

import {
  getErrorTab,
  parse422Errors,
  dispatchOtherReplay
} from "../../../lib/object";
import CreateItemBody from "./body";
import CreateItemHeader from "./header";
import CreateItemFooter from "./footer";
import getPath from "../../../config/url";
import CreateItemProgress from "./progress";
import {
  itemTabFields,
  itemToFormData,
  itemInitialValues
} from "../../../lib/resourceUtil/products";
import ItemAmountsTab from "./amounts/index";
import ItemBasicDetailsTab from "./basicDetails/index";
import showItem from "../../../actions/items/showItem";
import { FORM_WITH_VALUES } from "../../../config/form";
import createItem from "../../../actions/items/createItem";
import updateItem from "../../../actions/items/updateitem";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import destroyCoverImage from "../../../actions/items/destroyCoverImage";
import destroyItemAmount from "../../../actions/itemAmounts/destroyItemAmount";
import PaymentConfirmationFields from "../../../components/payment/paymentConfirmationFields";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";

const CreateItem = ({
  auth,
  item,
  online,
  action,
  showItem,
  createItem,
  updateItem,
  afterSave,
  asyncValidate,
  organizationStat,
  destroyItemAmount,
  destroyCoverImage,
  updateOrganizationStat,
  closeCreateItemSlideOut
}) => {
  const [error, setError] = useState();
  const [currentStage, setCurrentStage] = useState(0);
  const [deletingItemAmount, setDeletingItemAmount] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);
  const [
    isAsyncValidatingSmsKeyword,
    setIsAsyncValidatingSmsKeyword
  ] = useState(false);
  const [fetchedItem, setFetchedItem] = useState(false);

  const setIsAsyncValidatingSmsKeywordState = (validating) => {
    if (validating !== isAsyncValidatingSmsKeyword) {
      setIsAsyncValidatingSmsKeyword(validating);
    }
  };

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const stages = useRef([
    ItemBasicDetailsTab,
    ItemAmountsTab,
    PaymentConfirmationFields
  ]);

  const titles = useRef([
    "Basic Details",
    "Amount Settings",
    "Confirmation & preferences"
  ]);

  const initialValues = useRef(itemInitialValues(item, action));

  const finalForm = useRef();

  useEffect(() => {
    if (item && online && !fetchedItem) {
      showItem({ type: "for_only_amounts", id: item.id }).then((response) => {
        const { item_amount } = response;
        if (item_amount) {
          const amounts = Object.values(item_amount);
          finalForm.current.change(
            "item_amounts",
            amounts.length
              ? amounts.map((item_amount) => {
                  const { attributes } = item_amount;
                  return {
                    ...attributes,
                    amount: attributes.amount / 100.0,
                    id: action === "edit" ? attributes.id : undefined
                  };
                })
              : [{}]
          );
          setFetchedItem(true);
        }
      });
    }
  }, [
    item,
    action,
    online,
    showItem,
    fetchedItem,
    auth.organization.id,
    auth.user.attributes.updated_at
  ]);

  const destroyImage = () => {
    if (!online) return;
    destroyCoverImage(item.id).then(() => {
      finalForm.current.change("image", []);
    });
  };

  const handleError = (err) => {
    const errors = parse422Errors(err, setError);
    if (err.status === 422) {
      const stage = getErrorTab(errors, itemTabFields);
      setCurrentStage(stage);
    }
    return errors;
  };

  const submit = (values) => {
    if (!online) return undefined;

    const formData = itemToFormData(values);

    dispatchOtherReplay(submit, values);

    const saveItem = action === "edit" ? updateItem : createItem;

    return saveItem({ item: formData, id: item?.id })
      .then((response) => {
        if (action === "edit") {
          afterSave(response, false);
        } else {
          const payload = { items_count: organizationStat.items_count + 1 };
          updateOrganizationStat(payload);
          afterSave(response, true);
        }
        closeCreateItemSlideOut();
      })
      .catch((err) => {
        return handleError(err);
      });
  };

  const validateItemName = async (e, onAsyncValidation) => {
    const name = e.target.value.trim();
    if (name) {
      if (
        action === "edit" &&
        name.toLowerCase() === item.attributes.name.toLowerCase()
      ) {
        onAsyncValidation({ asyncValidating: false, asyncErrorMessage: "" });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name while offline."
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      const params = { name };
      if (action === "edit") params.id = item.id;

      const url = getPath("validateItemName", {
        organization_id: auth.organization.id
      }).as;

      asyncValidate(url, params).then((response) => {
        if (response.valid) {
          onAsyncValidation({ asyncValidating: false });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Name has been taken"
          });
        }
      });
    } else {
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const validateItemSmsKeyword = async (e, onAsyncValidation) => {
    const keyword = e.target.value.trim();
    if (keyword) {
      if (
        action === "edit" &&
        keyword.toLowerCase() === item.attributes.sms_keyword?.toLowerCase()
      ) {
        onAsyncValidation({ asyncValidating: false, asyncErrorMessage: "" });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate keyword while offline."
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      const params = { keyword };
      if (action === "edit") params.id = item.id;

      const url = getPath("validateItemSmsKeyword", {
        organization_id: auth.organization.id
      }).as;
      asyncValidate(url, params).then((response) => {
        if (response.valid) {
          onAsyncValidation({ asyncValidating: false });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Sms keyword has been taken"
          });
        }
      });
    } else {
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const nextStage = () => setCurrentStage(currentStage + 1);

  const previousStage = () => setCurrentStage(currentStage - 1);

  const removeItemAmount = (id) => {
    setDeletingItemAmount(true);
    return new Promise((resolve, reject) => {
      destroyItemAmount(id)
        .then(() => {
          setDeletingItemAmount(false);
          resolve();
        })
        .catch(() => {
          setDeletingItemAmount(false);
          reject();
        });
    });
  };

  const showBackButton = currentStage > 0;
  const isFinalStage = currentStage === stages.current.length - 1;

  return (
    <Form
      onSubmit={submit}
      mutators={{ ...arrayMutators }}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({
        form,
        values,
        submitting,
        handleSubmit,
        hasValidationErrors
      }) => {
        finalForm.current = form;
        return (
          <>
            <CreateItemHeader
              action={action}
              closeCreateItemSlideOut={closeCreateItemSlideOut}
            />
            <CreateItemProgress
              titles={titles.current}
              currentStage={currentStage}
            />
            <CreateItemBody
              form={form}
              error={error}
              values={values}
              stages={stages.current}
              currentStage={currentStage}
              removeCoverImage={destroyImage}
              removeItemAmount={removeItemAmount}
              validateItemName={validateItemName}
              setIsAsyncValidatingSmsKeyword={
                setIsAsyncValidatingSmsKeywordState
              }
              deletingItemAmount={deletingItemAmount}
              validateItemSmsKeyword={validateItemSmsKeyword}
              setIsAsyncValidatingName={setIsAsyncValidatingNameState}
            />
            <CreateItemFooter
              next={nextStage}
              prev={previousStage}
              submit={handleSubmit}
              isFinalStage={isFinalStage}
              showBackButton={showBackButton}
              disabled={
                !online ||
                submitting ||
                deletingItemAmount ||
                hasValidationErrors ||
                isAsyncValidatingName ||
                isAsyncValidatingSmsKeyword
              }
            />
          </>
        );
      }}
    />
  );
};

CreateItem.defaultProps = {
  item: null,
  action: "create"
};

CreateItem.propTypes = {
  action: PropTypes.string,
  online: PropTypes.bool.isRequired,
  item: PropTypes.instanceOf(Object),
  showItem: PropTypes.func.isRequired,
  afterSave: PropTypes.func.isRequired,
  createItem: PropTypes.func.isRequired,
  updateItem: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  destroyItemAmount: PropTypes.func.isRequired,
  destroyCoverImage: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  closeCreateItemSlideOut: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  showItem,
  createItem,
  updateItem,
  asyncValidate,
  destroyItemAmount,
  destroyCoverImage,
  updateOrganizationStat
})(CreateItem);
