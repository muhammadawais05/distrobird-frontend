import { useCallback } from "react";

const useDownloadLink = () => {
  const renderDownloadLink = useCallback(
    ({ href, children, className }) => (
      <a download target="_blank" className={className || ""} rel="noreferrer noopener" href={href}>
        {children}
      </a>
    ),
    []
  );
  return { renderDownloadLink };
};
export default useDownloadLink;
