import Link from "next/link";
import pluralize from "pluralize";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import TableDropdown from "./tableDropdown";
import { formatTableDate } from "../../lib/dateUtil";
import Checkbox from "../../components/inputs/checkbox";
import { getImageOrIcon } from "../../lib/resourceUtil/people";
import TEMPLATE_EDITOR_TYPE from "../../components/editor/config";

const TemplateRow = ({
  auth,
  index,
  member,
  template,
  selectAll,
  checkedItems,
  triggerEditTags,
  triggerSendTest,
  canMoveTemplate,
  canEditTemplate,
  onCheckBoxChange,
  templateFolderid,
  canCreateTemplate,
  canDeleteTemplate,
  triggerEditTemplate,
  triggerMoveTemplate,
  triggerCreateTemplate,
  triggerDeleteTemplate
}) => {
  return (
    <div key={template.id} className={`table-row ${checkedItems.get(template.id) ? "selected" : ""}`}>
      <div className="table-cell">
        <Checkbox
          _index={index}
          name={template.id}
          onChange={onCheckBoxChange}
          checked={checkedItems.get(template.id) || selectAll}
        />
      </div>
      <div className="table-cell">
        <div className="overflow-item" title={template.attributes.name}>
          {canEditTemplate ? (
            <a onClick={() => triggerEditTemplate(template.id)}>{template.attributes.name}</a>
          ) : (
            template.attributes.name
          )}
        </div>
      </div>
      <div className="table-cell">
        {template.attributes.is_default ? (
          <div className="table-contact-group">Default</div>
        ) : (
          <div className="table-contact-group">
            {getImageOrIcon({
              initial: member.attributes.name[0],
              colorCode: member.attributes.color_code,
              imageUrl: member.attributes.profile_picture_thumbnail
            })}
            <Link
              {...getPath("showMemberPath", {
                id: member.id,
                organization_id: auth.organization.attributes.slug
              })}
            >
              <a className="table-contact-name">{member.attributes.name}</a>
            </Link>
          </div>
        )}
      </div>
      <div className="table-cell">{formatTableDate(template.attributes.created_at)}</div>
      <div className="table-cell">{TEMPLATE_EDITOR_TYPE[template.attributes.template_type].label}</div>
      <div className="table-cell">
        <a className="table-blue-link" onClick={() => triggerEditTags(template.id)}>
          {pluralize("tag", template.attributes.template_tags_count, true)}
        </a>
      </div>
      <div className="table-cell">--</div>
      <div className="table-cell">--</div>
      <div className="table-cell">--</div>
      <div className="table-cell">--</div>
      <div className="table-cell has-options">
        <TableDropdown
          id={template.id}
          canMove={canMoveTemplate}
          canEdit={canEditTemplate}
          canCreate={canCreateTemplate}
          canDelete={canDeleteTemplate}
          triggerSendTest={triggerSendTest}
          templateFolderid={templateFolderid}
          triggerEditTemplate={triggerEditTemplate}
          triggerMoveTemplate={triggerMoveTemplate}
          triggerCreateTemplate={triggerCreateTemplate}
          triggerDeleteTemplate={triggerDeleteTemplate}
        />
      </div>
    </div>
  );
};

TemplateRow.defaultProps = {
  templateFolderid: undefined
};

TemplateRow.propTypes = {
  templateFolderid: PropTypes.string,
  index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  triggerEditTags: PropTypes.func.isRequired,
  canMoveTemplate: PropTypes.bool.isRequired,
  canEditTemplate: PropTypes.bool.isRequired,
  triggerSendTest: PropTypes.func.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  canCreateTemplate: PropTypes.bool.isRequired,
  canDeleteTemplate: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  triggerEditTemplate: PropTypes.func.isRequired,
  triggerMoveTemplate: PropTypes.func.isRequired,
  member: PropTypes.instanceOf(Object).isRequired,
  triggerCreateTemplate: PropTypes.func.isRequired,
  triggerDeleteTemplate: PropTypes.func.isRequired,
  template: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default TemplateRow;
