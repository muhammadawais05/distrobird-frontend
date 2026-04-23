import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useRef, useEffect, useMemo, useCallback } from "react";

import Channel from "./channel";
import Attribute from "./attribute";
import NewChannel from "./newChannel";
import NewCustomAttr from "./newCustomAttr";
import getPath from "../../../../../../config/url";
import getDncs from "../../../../../../actions/dncs/getDncs";
import { useWithSWR } from "../../../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../../../components/suspense";
import { getMergeVariables } from "../../../../../../actions/mergeVariables";
import { existingMergeVariablesParams } from "../../../../../../lib/resourceUtil/people";
import AttributesSkeleton from "../../../../../../components/skeletons/people/attributes";

const Attributes = ({
  auth,
  online,
  getDncs,
  canEdit,
  resource,
  defaultEmail,
  defaultPhone,
  resourceType,
  otherChannels,
  mutateChannels,
  updateResource,
  getMergeVariables
}) => {
  const dncParams = useRef({
    per_page: "all",
    type: "for_person_dnc",
    person_id: resource.id
  });

  const [variables, setVariables] = useState();

  const [showAddAttributes, setShowAddAttrs] = useState(false);
  const [showCustomAttrs, setShowCustomAttrs] = useState(false);

  const [showAddChannel, setShowAddChannel] = useState(false);
  const [showOtherChannels, setShowOtherChannels] = useState(false);

  useEffect(() => {
    if (showAddChannel) setShowAddChannel(canEdit);
    if (showAddAttributes) setShowAddAttrs(canEdit);
  }, [canEdit, showAddAttributes, showAddChannel]);

  const customAttrs = Object.keys(resource.attributes.custom_data);

  const toggleShowOtherChannels = useCallback(() => setShowOtherChannels(!showOtherChannels), [showOtherChannels]);
  const toggleShowCustomAttrs = useCallback(() => setShowCustomAttrs(!showCustomAttrs), [showCustomAttrs]);

  // Generate URLS
  const mergeVariablsBaseUrl = useMemo(() => {
    return getPath("mergeVariablesPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization.id]);

  const dncBaseUrl = useMemo(() => {
    return getPath("dncPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const { data: mergeVariablesData } = useWithSWR({
    auth,
    online,
    fetcher: getMergeVariables,
    baseUrl: mergeVariablsBaseUrl,
    params: existingMergeVariablesParams
  });

  useEffect(() => {
    if (mergeVariablesData?.data?.data?.length) {
      const values = mergeVariablesData.data.data.reduce(function (obj, variable) {
        obj[variable.attributes.data_key_name] = variable.attributes.data_type;
        return obj;
      }, {});
      setVariables(values);
    }
  }, [mergeVariablesData?.data?.data]);

  const {
    data: dncData,
    mutateData: mutateDncs,
    mutateDataResource: modifyDncs
  } = useWithSWR({
    auth,
    online,
    fetcher: getDncs,
    baseUrl: dncBaseUrl,
    params: dncParams.current
  });

  const dncs = useMemo(() => {
    if (dncData?.dnc) {
      return Object.values(dncData.dnc || {}).reduce((acc, { attributes: { blockable, incoming, outgoing, id } }) => {
        acc[blockable] = { incoming, outgoing, id };
        return acc;
      }, {});
    }
  }, [dncData?.dnc]);

  const renderShowOtherChannels = useCallback(() => {
    if (otherChannels.length) {
      const str = showOtherChannels ? "Hide channels" : `Show ${pluralize("channel", otherChannels.length, true)}`;
      return (
        <a onClick={toggleShowOtherChannels} className="user-info-head is-black for-load-more">
          <b>{str}</b>
        </a>
      );
    }
  }, [otherChannels.length, showOtherChannels, toggleShowOtherChannels]);

  const renderChannelsBottomText = useCallback(
    () => (
      <div className="user-info-block">
        {renderShowOtherChannels()}
        {!showAddChannel && canEdit && (
          <p>
            <a className="for-load-more" onClick={() => setShowAddChannel(true)}>
              <b>Add channel</b>
            </a>
          </p>
        )}
      </div>
    ),
    [canEdit, renderShowOtherChannels, showAddChannel]
  );

  const renderShowCustomAttrs = useCallback(() => {
    if (customAttrs.length) {
      const str = showCustomAttrs ? "Hide custom attrs" : `Show ${pluralize("custom attr", customAttrs.length, true)}`;
      return (
        <a onClick={toggleShowCustomAttrs} className="user-info-head is-black for-load-more">
          <b>{str}</b>
        </a>
      );
    }
  }, [customAttrs.length, showCustomAttrs, toggleShowCustomAttrs]);

  const renderCustomAttrsBottomText = useCallback(
    () => (
      <div className="user-info-block is-marginless">
        {renderShowCustomAttrs()}
        {!showAddAttributes && canEdit && (
          <p>
            <a className="for-load-more" onClick={() => setShowAddAttrs(true)}>
              <b>Add attribute</b>
            </a>
          </p>
        )}
      </div>
    ),
    [canEdit, renderShowCustomAttrs, showAddAttributes]
  );

  const renderChannelRow = useCallback(
    (channel, index) => (
      <Channel
        auth={auth}
        _index={index}
        online={online}
        key={channel.id}
        canEdit={canEdit}
        channel={channel}
        person_id={resource.id}
        mutateDncs={mutateDncs}
        modifyDncs={modifyDncs}
        mutateChannels={mutateChannels}
        updateResource={updateResource}
        dnc={dncs?.[channel.attributes.channel]}
      />
    ),
    [auth, dncs, online, canEdit, modifyDncs, mutateDncs, resource.id, updateResource, mutateChannels]
  );

  const renderAttributeRow = useCallback(
    (key, attribute, dataType, value) => (
      <Attribute
        key={key}
        auth={auth}
        value={value}
        online={online}
        canEdit={canEdit}
        dataType={dataType}
        resource={resource}
        attribute={attribute}
        resourceType={resourceType}
        updateResource={updateResource}
      />
    ),
    [auth, canEdit, online, resource, resourceType, updateResource]
  );

  const renderView = useCallback(
    () => (
      <div className="form-body is-marginless is-paddingless edit-variable">
        {defaultEmail && renderChannelRow(defaultEmail)}
        {defaultPhone && renderChannelRow(defaultPhone)}
        {["first_name", "last_name"].map((name) => renderAttributeRow(name, name, "String", resource.attributes[name]))}
        {showOtherChannels && otherChannels.map((channel, index) => renderChannelRow(channel, index + 2))}
        {showCustomAttrs &&
          customAttrs.map((attr) =>
            renderAttributeRow(attr, attr, variables[attr], resource.attributes.custom_data[attr])
          )}
        {renderChannelsBottomText()}
        {showAddChannel && (
          <NewChannel
            auth={auth}
            online={online}
            resource={resource}
            mutateChannels={mutateChannels}
            updateResource={updateResource}
            setShowAddChannel={setShowAddChannel}
          />
        )}
        {renderCustomAttrsBottomText()}
        {showAddAttributes && (
          <NewCustomAttr
            auth={auth}
            online={online}
            resource={resource}
            resourceType={resourceType}
            updateResource={updateResource}
            setShowAddAttrs={setShowAddAttrs}
            mergeVariables={mergeVariablesData}
            initialValues={resource.attributes.custom_data}
          />
        )}
      </div>
    ),
    [
      auth,
      online,
      resource,
      variables,
      customAttrs,
      defaultEmail,
      defaultPhone,
      resourceType,
      otherChannels,
      mutateChannels,
      updateResource,
      showAddChannel,
      showCustomAttrs,
      renderChannelRow,
      showOtherChannels,
      showAddAttributes,
      mergeVariablesData,
      renderAttributeRow,
      renderChannelsBottomText,
      renderCustomAttrsBottomText
    ]
  );

  const renderSkeleton = useCallback(() => <AttributesSkeleton />, []);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderView}
      skeleton={renderSkeleton}
      data={variables && (defaultEmail || defaultPhone) ? mergeVariablesData : undefined}
    />
  );
};

Attributes.defaultProps = {
  defaultEmail: undefined,
  defaultPhone: undefined
};

Attributes.propTypes = {
  online: PropTypes.bool.isRequired,
  getDncs: PropTypes.func.isRequired,
  canEdit: PropTypes.bool.isRequired,
  updateResource: PropTypes.func.isRequired,
  mutateChannels: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  defaultPhone: PropTypes.instanceOf(Object),
  defaultEmail: PropTypes.instanceOf(Object),
  getMergeVariables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  otherChannels: PropTypes.instanceOf(Array).isRequired
};

export default connect(null, { getMergeVariables, getDncs })(Attributes);
