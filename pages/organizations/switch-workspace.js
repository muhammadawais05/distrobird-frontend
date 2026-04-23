import { useRouter } from "next/router";

import main from "../../components/css/main";
import settings from "../../components/css/settings";

const Component = () => {
  const {
    isReady,
    query: { name }
  } = useRouter();

  return (
    <>
      <div className="workspace-loader">
        <div className="workspace-loader-inner">
          <span>
            <b>{isReady ? `Loading ${name} workspace...` : ""}</b>
          </span>
        </div>
      </div>
      <style jsx>{main}</style>
      <style jsx>{settings}</style>
    </>
  );
};

Component.propTypes = {};

export default Component;
