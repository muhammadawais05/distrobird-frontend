import Papa from "papaparse";
import PropTypes from "prop-types";
import { Form, Field } from "react-final-form";
import { useCallback, useRef, useState } from "react";

import { squish } from "../../../../lib/object";
import Image from "../../../../components/image";
import useAppName from "../../../../components/hooks/useAppName";
import { FORM_WITH_VALUES, GROUP_ATTR } from "../../../../config/form";
import tooltipIconImage from "../../../../public/images/tooltip-icon.svg";
import renderDropzoneInput from "../../../../components/inputs/file/import";

const accepted = { "text/csv": [".csv"] }; // TODO:  application/vnd.ms-excel?

const FILE_FIELD_NAME = "files";

const isValidCSVName = (name) => name.substring(name.length - ".csv".length) === ".csv";

// TODO: TESTTTTTTTT THIS IN SAFARI AND WINDOWS!!!!!!!!!!!!!!!!!
/**
 * Function is used to validate file type. Dropzone component lets you pass in file type validation function
 * since such requirements could differ per component.
 * @return {null}
 */
const getFileTypeError = ({ name }) => (isValidCSVName(name) ? "" : `${name} should be a csv file.`);

const validate = (values) => {
  /*
    (file[0].type.includes("csv") ||
      [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel"
      ].includes(file[0].type))
    )
  */
  const errors = {};
  const files = values[FILE_FIELD_NAME];
  if (!files || !files.length || !isValidCSVName(files[0].file.name)) errors[FILE_FIELD_NAME] = "Select a csv file";
  return errors;
};

// Supports only 1 file at a time
const FileSelection = ({ peopleVocabulary, nextStep, dataToSubmit, onCloseModal }) => {
  const appName = useAppName();

  const [fileErrors, setFileErrors] = useState([]);

  const csvFirstRow = useRef(null);
  const csvHeaderRow = useRef(null);
  const headersWithPreview = useRef({});

  /**
   * Handles when user submits file selection form.
   * @param  {Object} values contains form values
   * @return {null} Move modal to next step
   */

  const onSubmit = useCallback(
    (values) => {
      // group is a reserved keyword when uploading csv files. It will be added back before upload request.
      delete headersWithPreview.current[GROUP_ATTR];
      dataToSubmit.file = values[FILE_FIELD_NAME][0].file;
      dataToSubmit.attributes = headersWithPreview.current;
      nextStep();
    },
    [dataToSubmit, nextStep]
  );

  const buildHeaderWithPreview = useCallback(() => {
    headersWithPreview.current = {};
    csvHeaderRow.current.forEach((header, index) => {
      headersWithPreview.current[header.trim()] = csvFirstRow.current[index];
    });
  }, []);

  /*
    NOTE:
    1. check if error... if yes abort and then cant read file
    2. Else if 1st row header has empty, abort short error
    3. Else then read another row for values. abort ... DONE
   */

  const parseCsvRow = useCallback(
    ({ data, errors }, parser, file, previousFiles, change) => {
      let error = "";

      if (errors.length) {
        error = `We're unable to read ${file.file.name}.`;
      } else {
        if (csvHeaderRow.current) {
          parser.abort();
          csvFirstRow.current = data;
          buildHeaderWithPreview();
          return;
        } else {
          csvHeaderRow.current = data;

          let badHeaders = [];
          let trimmedHeader = "";
          const headersCount = {};

          // clean up headers
          data.forEach((header, index) => {
            if (squish(header) === "") {
              badHeaders.push(`Column ${index + 1}`);
            } else {
              trimmedHeader = header.trim();
              headersCount[trimmedHeader] = (headersCount[trimmedHeader] || 0) + 1;
            }
          });

          // 1. check if file has headers
          if (!Object.keys(headersCount).length) {
            error = `${file.file.name} has no headers.`;
          } // 2. check for empty headers
          else if (badHeaders.length) {
            error = `${badHeaders.join(", ")} in ${file.file.name} ${
              badHeaders.length == 1 ? "requires a header." : "require headers."
            }`;
          } // 3. check for duplicated headers
          else {
            badHeaders = [];
            Object.keys(headersCount).forEach((header) => {
              if (headersCount[header] > 1) badHeaders.push(`${header} has duplicate headers`);
            });

            if (badHeaders.length) error = `${badHeaders.join(", ")} in ${file.file.name}.`;
          }
        }
      }

      const newFileErrors = [];
      if (error.length) {
        parser.abort();
        newFileErrors.push({ error, id: file.id, preview: file.preview });
      } else {
        change(FILE_FIELD_NAME, previousFiles.concat(file));
      }
      setFileErrors(newFileErrors);
    },
    [buildHeaderWithPreview]
  );

  /**
   * Function is called when user picks a file. File is fed to Papaparse for parsing.
   * @param  {Array} previousFiles Files user already selected
   * @param  {Array} newFiles Files user just selected
   * @param  {Function} change react-final-form form change function. Used to update file field if parsing is successful.
   * @return {null}
   */
  const onChange = useCallback(
    (previousFiles, newFiles, change) => {
      csvFirstRow.current = null;
      csvHeaderRow.current = null;
      // will not handle files whose headers don't start on the first line
      // will not handle if file has headers then skips a row
      Papa.parse(newFiles[0].file, {
        step: (data, parser) => parseCsvRow(data, parser, newFiles[0], previousFiles, change)
      });
    },
    [parseCsvRow]
  );

  /**
   * Function is called when user remove a file in Dropzone component
   * @return {null}
   */
  const onRemoveFile = useCallback(() => {
    setFileErrors([]);
  }, []);

  // Errors can come from validation or from parsing the file
  // both file and form errors can't exist at the same time in this component
  const getErrors = useCallback(
    (files, formErrors) => {
      if (formErrors[FILE_FIELD_NAME] && files[FILE_FIELD_NAME] && files[FILE_FIELD_NAME].length) {
        return [
          {
            id: files[FILE_FIELD_NAME][0].id,
            error: formErrors[FILE_FIELD_NAME]
          }
        ];
      }
      return fileErrors;
    },
    [fileErrors]
  );

  return (
    <Form
      validate={validate}
      onSubmit={onSubmit}
      subscription={FORM_WITH_VALUES}
      render={({ values, errors, submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Import {peopleVocabulary}</div>
            <div className="close-button" onClick={onCloseModal} />
          </header>
          <div className="progress-nav-wrapper">
            <div className="progress-nav current">
              <div className="progress-nav-status">1</div>
              <div className="progress-nav-name">Upload CSV</div>
            </div>
            <div className="progress-nav ">
              <div className="progress-nav-status">2</div>
              <div className="progress-nav-name">Manage columns</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">3</div>
              <div className="progress-nav-name">Enrich data</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">4</div>
              <div className="progress-nav-name">Manage Visibility</div>
            </div>
          </div>
          <div className="relay-modal-body form-body">
            <div className="unlink-template-notification wide">
              <div className="unlink-msg-wrapper">
                <p>
                  Import contacts via a CSV file. Not sure how to format your file?{" "}
                  <a>
                    <b>Use this template.</b>
                  </a>
                  To add your contacts to groups, include a "group" column in your CSV file, and specify the group name
                  for each contact.
                  <br />
                </p>
                <div className="tooltip-text">
                  Need to update existing contacts in Distrobird? <b>See how</b>&nbsp;
                  <span className="tooltip-group">
                    <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
                    <span className="tooltip-content">
                      To update an existing contact in Distrobird, simply update your original CSV file with any
                      variables you'd like to add to the contact, keeping the original email/phone number the same. then
                      re-upload the file
                      <span className="tooltip-content-ext" />
                    </span>
                  </span>
                </div>
                <p />
              </div>
            </div>
            <div className="import-item-wrapper">
              <Field
                accept={accepted}
                name={FILE_FIELD_NAME}
                zoneName={FILE_FIELD_NAME}
                onRemoveNewFile={onRemoveFile}
                component={renderDropzoneInput}
                files={values[FILE_FIELD_NAME]}
                errors={getErrors(values, errors)}
                getFileTypeError={getFileTypeError}
                onChange={(previousFiles, newFiles) => onChange(previousFiles, newFiles, change)}
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" className="button is-link" disabled={hasValidationErrors || submitting}>
              Continue
            </button>
          </footer>
        </form>
      )}
    />
  );
};

FileSelection.propTypes = {
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  peopleVocabulary: PropTypes.string.isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default FileSelection;
