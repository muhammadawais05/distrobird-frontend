import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Slideout from "./slideout";
import SequenceItemRow from "./row";
import ActionsBar from "../actionsBar";
import CreateStep from "./header/createStep";
import getPath from "../../../../config/url";
import Image from "../../../../components/image";
import Portal from "../../../../components/portal";
import StartSequence from "./header/startSequence";
import { secondsToHours } from "../../../../lib/dateUtil";
import { getModelName } from "../../../../config/modelMap";
import { sortByCampaignOrder } from "../../../../lib/sorts";
import SuspenseComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import LocalSlideOut from "../../../../components/slideOut/localSlideOut";
import stepsEmptyImage from "../../../../public/images/steps-empty.png";
import getSequenceItems from "../../../../actions/sequenceItems/getSequenceItems";
import RowSkeleton from "../../../../components/skeletons/campaign/sequenceItemRow";

const extraClasses = ["settings-slideout", "create-campaign-slideout"];

const Steps = ({ auth, online, sequence, mutateSequence, getSequenceItems, headerActionsNodeId }) => {
  const selectedStep = useRef();
  const slideoutStage = useRef();

  const [selectedId, setSelectedId] = useState();
  const [selectedType, setSelectedType] = useState("");
  const [showSlideOut, setShowSlideOut] = useState(false);

  const params = useMemo(() => ({ sequence_id: sequence?.id }), [sequence?.id]);

  const openSlideOut = useCallback((type, step = undefined, id = undefined, stage = undefined) => {
    setSelectedId(id);
    setSelectedType(type);
    selectedStep.current = step;
    slideoutStage.current = stage;
    setShowSlideOut(true);
  }, []);

  useEffect(() => {
    if (!showSlideOut) {
      selectedStep.current = undefined;
      slideoutStage.current = undefined;
    }
  }, [showSlideOut]);

  const closeSlideOut = useCallback(() => setShowSlideOut(false), []);

  const fetchOn = useCallback(() => {
    if (sequence?.id) return true;

    throw new Error("cannot view sequence items");
  }, [sequence?.id]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("sequenceItemsPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth?.organization]);

  const { data, mutateData } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    fetchOn,
    fetcher: getSequenceItems
  });

  const hasSequenceItem = data?.sequence_item !== undefined;

  const updateStepsData = useCallback(
    (res, id = undefined) => {
      mutateData(res);
      if (res.sequence) {
        mutateSequence({ sequence: res.sequence });
      }
      // Called on create so the next step has the campaign object
      if (id) setSelectedId(id);
    },
    [mutateData, mutateSequence]
  );

  const renderStepRow = useCallback(
    (sequenceItem, index, campaign, day, delay) => {
      return (
        <SequenceItemRow
          day={day}
          auth={auth}
          delay={delay}
          online={online}
          step={index + 1}
          rules={data.rule}
          campaign={campaign}
          templates={data.template}
          openSlideOut={openSlideOut}
          sequenceItem={sequenceItem}
          updateStepsData={updateStepsData}
          sequence={Object.values(data.sequence)[0]}
          campaignTemplates={data.campaign_template}
          lastStep={index + 1 === Object.keys(data.sequence_item).length}
        />
      );
    },
    [auth, data, online, openSlideOut, updateStepsData]
  );

  const getDelay = useCallback(
    (sequenceItems, idx) => {
      const nextSequenceItem = sequenceItems[idx + 1];
      if (!nextSequenceItem) return undefined;

      const campaignType = nextSequenceItem.attributes.itemable_type;
      const nextCampaign = data[getModelName(campaignType)][nextSequenceItem.attributes.itemable_id];
      return nextCampaign.attributes.delay;
    },
    [data]
  );

  const renderView = useCallback(() => {
    let hours = 0;

    const sequenceItems = hasSequenceItem ? Object.values(data.sequence_item).sort(sortByCampaignOrder) : [];

    return (
      <div style={{ overflow: "auto" }} className={`campaign-block-wrapper ${hasSequenceItem ? "" : "util-01"}`}>
        {hasSequenceItem ? (
          sequenceItems.map((sequenceItem, idx) => {
            const campaignType = sequenceItem.attributes.itemable_type;
            const campaign = data[getModelName(campaignType)][sequenceItem.attributes.itemable_id];
            if (idx > 0 && campaign.attributes.delay) {
              hours += secondsToHours(campaign.attributes.delay);
            }
            const delay = getDelay(sequenceItems, idx);
            return renderStepRow(sequenceItem, idx, campaign, Math.ceil(hours / 24) || 1, delay);
          })
        ) : (
          <section className="illustration-wrapper">
            <Image alt="" width={401} className="empty-state-illustration" src={stepsEmptyImage} />
            <h3 className="empty-state-header ex-bt-sp">View or edit the steps and rules in this sequence</h3>
          </section>
        )}
      </div>
    );
  }, [data, getDelay, renderStepRow, hasSequenceItem]);

  const renderSkeleton = useCallback(
    (rows = 4) => (
      <div className="campaign-block-wrapper">
        <RowSkeleton rows={rows} />
      </div>
    ),
    []
  );

  return (
    <>
      <Portal id={headerActionsNodeId} childClass="level-item">
        <CreateStep auth={auth} sequence={sequence} openSlideOut={openSlideOut} hasSequenceItem={hasSequenceItem} />
      </Portal>
      <Portal id={headerActionsNodeId} childClass="level-item">
        <StartSequence auth={auth} data={data} online={online} sequence={sequence} mutateSequence={mutateSequence} />
      </Portal>
      <LocalSlideOut open={showSlideOut} extraClasses={extraClasses}>
        <Slideout
          auth={auth}
          data={data}
          online={online}
          sequence={sequence}
          step={selectedStep.current}
          sequenceItemId={selectedId}
          stage={slideoutStage.current}
          closeSlideOut={closeSlideOut}
          sequenceItemType={selectedType}
          updateStepsData={updateStepsData}
        />
      </LocalSlideOut>
      {!data || hasSequenceItem ? (
        <section className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section has-text">
              <div className="level-item">
                <p className="filter-text">View or edit the steps and rules in this sequence</p>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      <SuspenseComponent hasData auth={auth} data={data} component={renderView} skeleton={renderSkeleton} />
      {data && (
        <ActionsBar auth={auth} sequence={sequence} openSlideOut={openSlideOut} hasSequenceItem={hasSequenceItem} />
      )}
    </>
  );
};

Steps.defaultProps = {
  sequence: undefined
};

Steps.propTypes = {
  online: PropTypes.bool.isRequired,
  sequence: PropTypes.instanceOf(Object),
  mutateSequence: PropTypes.func.isRequired,
  getSequenceItems: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headerActionsNodeId: PropTypes.string.isRequired
};

export default connect(null, { getSequenceItems })(Steps);
