import qs from "qs";

const Component = () => null;

export function getServerSideProps(context) {
  const arr = decodeURIComponent(context.query.state).split("--");
  const urlObj = new URL(arr.pop());
  const queryObj = { ...context.query, state: arr.join("--") };
  return {
    redirect: {
      permanent: true,
      destination: `${urlObj.origin}${urlObj.pathname}?${qs.stringify(queryObj)}${urlObj.hash}`
    }
  };
}

export default Component;
