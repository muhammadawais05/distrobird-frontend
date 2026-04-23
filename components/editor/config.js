const TEMPLATE_EDITOR_TYPE = {
  sms: { value: "sms", label: "SMS" },
  calls: { value: "calls", label: "Call" },
  email: { value: "email", label: "Email" }
};

export const INBOX_EDITOR_TYPE = {
  sms: { value: "sms", label: "SMS" },
  email: { value: "email", label: "Email" }
};

export const getFilesSize = (existingFiles, newFiles) => {
  let size = 0;
  existingFiles.forEach((f) => {
    size += f.size;
  });
  newFiles.forEach((f) => {
    size += f.file.size;
  });
  return size;
};

export default TEMPLATE_EDITOR_TYPE;
