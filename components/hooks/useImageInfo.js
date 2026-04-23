import { useCallback } from "react";

import pdfIconImage from "../../public/images/pdf-icon.svg";
import docIconImage from "../../public/images/doc-icon.svg";
import imageIconImage from "../../public/images/image-icon.svg";

const useImageInfo = () => {
  const getPreviewImage = useCallback(
    (file) => ({
      backgroundImage: file.type.includes("image") ? `url(${file.url})` : "url(/images/attachment-placeholder.svg)"
    }),
    []
  );

  const getIcon = useCallback((file) => {
    if (file.type.includes("pdf")) return pdfIconImage;
    if (file.type.includes("doc")) return docIconImage;

    return imageIconImage;
  }, []);

  return { getPreviewImage, getIcon };
};

export default useImageInfo;
