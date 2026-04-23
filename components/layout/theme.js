import Head from "next/head";
import { useMemo } from "react";

import CREDS from "../../config/creds";
import { defaultOrigins, url } from "../../lib/object";

const Theme = () => {
  const themeUrl = useMemo(() => {
    return url && !defaultOrigins.includes(url)
      ? `${CREDS.aws_assets_url}/partner-themes/${url.replace(/[^\w+]/g, "-")}.css`
      : "";
  }, []);

  return themeUrl ? (
    <Head>
      <link rel="stylesheet" type="text/css" href={themeUrl} />
    </Head>
  ) : null;
};

export default Theme;
