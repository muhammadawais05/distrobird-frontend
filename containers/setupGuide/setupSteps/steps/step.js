import Link from "next/link";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";

import getPath from "../../../../config/url";
import Image from "../../../../components/image";
import { setupSteps } from "../../../../lib/setupGuide";
import { getVocabPathName } from "../../../../lib/resourceUtil/organization";

const Step = ({ auth, stepKey, stepValue, trialLeft, trialDaysBonus }) => {
  const [expand, setExpand] = useState(false);

  const step = setupSteps[stepKey];

  const toggleExpand = useCallback(() => setExpand((state) => !state), []);

  const pathParams = useMemo(() => {
    if (auth.organization) {
      return {
        vocabulary: getVocabPathName(auth, "contacts"),
        organization_id: auth.organization.attributes.slug
      };
    }
    return {};
  }, [auth]);

  return (
    <div className={`setup-accordion-item${expand ? " is-active" : ""}`}>
      <div onClick={toggleExpand} className="setup-accordion-header">
        <Image src={step.icon} alt="invite" />
        <div className="setup-accordion-header-fl">
          <p>
            {step.desc}
            <span className="setup-arr-down">
              <i className={`fa ${expand ? "fa-angle-up" : "fa-angle-down"}`} />
            </span>
          </p>
          <span>
            {stepValue ? (
              <>
                <i className="fa fa-check" />
                &nbsp;&nbsp; Completed
              </>
            ) : (
              `${trialLeft ? `Get ${pluralize("day", trialDaysBonus, true)}` : ""}`
            )}
          </span>
        </div>
      </div>
      {expand && (
        <div className="setup-accordion-body">
          {step.steps.map((subStep, index) => {
            let path;
            if (subStep.path) {
              if (subStep.isMemberStep) {
                path = getPath(subStep.path, {
                  id: auth.member.id,
                  organization_id: auth.organization.attributes.slug
                }).as;
              } else path = getPath(subStep.path, pathParams).as;
            }
            return (
              <>
                <div key={subStep.title} className="setup-accordion-body-item">
                  <h4>
                    <span>
                      <b>{subStep.title}</b>
                    </span>

                    {subStep.path && (
                      <Link href={path}>
                        <button type="button" className="is-small button is-rounded">
                          {subStep.buttonText}
                        </button>
                      </Link>
                    )}
                  </h4>
                  {subStep.desc && <p>{subStep.desc}</p>}
                  {subStep.guide ? (
                    <a href className="button is-outlined is-rounded is-medium">
                      <b>
                        <i className="fa fa-info-circle" />
                        &nbsp;Show me how
                      </b>
                    </a>
                  ) : null}
                </div>
                {step.steps.length > index + 1 && <br />}
              </>
            );
          })}
          {step.guide ? (
            <div className="setup-accordion-body-item">
              <a href="" className="inverted">
                <b>
                  <i className="fa fa-info-circle" />
                  &nbsp;How to guide
                </b>
              </a>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

Step.propTypes = {
  stepValue: PropTypes.bool.isRequired,
  stepKey: PropTypes.string.isRequired,
  trialLeft: PropTypes.bool.isRequired,
  trialDaysBonus: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Step;
