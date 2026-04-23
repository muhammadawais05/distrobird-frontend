import dynamic from "next/dynamic";

const getLoader = () => <p>LOADING!!!</p>; // TODO update this

const FroalaEditorView = dynamic(() => import("react-froala-wysiwyg/FroalaEditorView"), {
  loading: getLoader,
  ssr: false
});

export default FroalaEditorView;
