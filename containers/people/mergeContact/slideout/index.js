import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState, useEffect } from "react";

import MergeContactBody from "./body";
import ViewContacts from "./viewContacts";
import MergeContactHeader from "./header";
import MergeContactFooter from "./footer";
import MergeContacts from "./mergeContacts";
import getPath from "../../../../config/url";
import MergeContactProgress from "./progress";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import { useWithSWR } from "../../../../components/swr/withSWR";
import mergePeople from "../../../../actions/people/mergePeople";
import { getMergeVariables } from "../../../../actions/mergeVariables";
import { capitalize, dispatchOtherReplay } from "../../../../lib/object";
import { mergeVariablesParams } from "../../../../lib/resourceUtil/people";

const STAGES = [
  {
    label: "View Contacts",
    component: ViewContacts
  },
  {
    label: "Merge Contacts",
    component: MergeContacts
  }
];

const SlideOut = ({ auth, online, mergePeople, onPersonAdd, onPersonDelete, onCloseSlideOut, getMergeVariables }) => {
  const stage = useRef();
  const baseUrl = useRef("");

  const [people, setPeople] = useState({});
  const [channels, setChannels] = useState({});
  const [variables, setVariables] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("mergeVariablesPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl: baseUrl.current,
    fetcher: getMergeVariables,
    params: mergeVariablesParams
  });

  useEffect(() => {
    if (data?.data?.data) {
      const values = data?.data?.data.reduce((obj, variable) => {
        obj[variable.attributes.data_key_name] = variable.attributes.data_type;
        return obj;
      }, {});
      setVariables(values);
    }
  }, [data?.data?.data]);

  const getDateFormat = (date) => dayjs.unix(date).format("YYYY/MM/DD");

  const displayValue = (label, value) => {
    let result;
    const dataType = variables[label];
    if (dataType === "Boolean") {
      result = capitalize(value.toString());
    } else if (dataType === "Date") {
      result = getDateFormat(value);
    } else {
      result = value;
    }
    return result;
  };

  const onSubmit = (values) => {
    dispatchOtherReplay(onSubmit, values);

    const peopleIds = Object.keys(people).sort((a, b) => a - b);
    const personId = peopleIds.pop();
    const params = { person_id: personId, people_ids: peopleIds, attributes: {} };
    Object.entries(values).forEach(([key, value]) => {
      params.attributes[key] = value.value;
    });

    mergePeople(params).then((response) => {
      onPersonDelete(peopleIds);
      onPersonAdd(response, false);
      onCloseSlideOut();
    });
  };

  const nextStage = () => setCurrentStage(currentStage + 1);

  const previousStage = () => setCurrentStage(currentStage - 1);

  const showBackButton = currentStage > 0;

  const isFinalStage = currentStage === STAGES.length - 1;

  stage.current = STAGES[currentStage].component;

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_SUBSCRIPTION}
      render={({ submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <>
            <MergeContactHeader closeSlideOut={onCloseSlideOut} />

            <article className="view-duplicates form-section is-active">
              <MergeContactProgress stages={STAGES} currentStage={currentStage} />
              <MergeContactBody
                auth={auth}
                online={online}
                people={people}
                channels={channels}
                setPeople={setPeople}
                Stage={stage.current}
                setChannels={setChannels}
                displayValue={displayValue}
              />
              <MergeContactFooter
                next={nextStage}
                prev={previousStage}
                submit={handleSubmit}
                isFinalStage={isFinalStage}
                showBackButton={showBackButton}
                disabled={!online || submitting || hasValidationErrors || Object.keys(people).length <= 1}
              />
            </article>
          </>
        );
      }}
    />
  );
};

SlideOut.propTypes = {
  online: PropTypes.bool.isRequired,
  mergePeople: PropTypes.func.isRequired,
  onPersonAdd: PropTypes.func.isRequired,
  onPersonDelete: PropTypes.func.isRequired,
  onCloseSlideOut: PropTypes.func.isRequired,
  getMergeVariables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { mergePeople, getMergeVariables })(SlideOut);
