import { useState } from "react";
import PropTypes from "prop-types";
import withUser from "../../../containers/hocs/withUser";
import MainLayout from "../../../components/layout/dashboard";
import SettingsSidebar from "../../../containers/common/settingsSidebar";

import settings from "../../../components/css/settings";
import relayForms from "../../../components/css/relay-forms";
import relayTables from "../../../components/css/relay-tables";

const Component = ({ online, auth }) => {
  const [form1Name, setForm1Name] = useState("");
  const [form2Good, setForm2Good] = useState("");
  const [form1Message, setForm1Message] = useState("");
  const [form2Message, setForm2Message] = useState("");
  return (
    <MainLayout auth={auth} online={online} title="Org Settings">
      <SettingsSidebar auth={auth} online={online} />
      <form
        onSubmit={e => {
          e.preventDefault();
          console.log("submitted form 1");
        }}
      >
        <h3>form 1</h3>
        <input
          type="text"
          value={form1Name}
          onChange={e => {
            setForm1Name(e.target.value);
          }}
        />
        <textarea
          value={form1Message}
          onChange={e => {
            setForm1Message(e.target.value);
          }}
        />
        <button type="submit">Submit form 1</button>
      </form>

      <form
        onSubmit={e => {
          e.preventDefault();
          console.log("submitted form 2");
        }}
      >
        <h3>form 2</h3>
        <input
          type="checkbox"
          value={form2Good}
          onChange={e => {
            setForm2Good(e.target.checked);
          }}
        />
        <textarea
          value={form2Message}
          onChange={e => {
            setForm2Message(e.target.value);
          }}
        />
        <button type="submit">Submit form 2</button>
      </form>
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
