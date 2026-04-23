import { Field } from "react-final-form";

import { CALL_SENTIMENTS } from "../../../../lib/callUtil";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";

const Sentiment = () => {
  return (
    <div className="input-group">
      <div className="input-group">
        <label className="input-label">Sentiment</label>
        <Field
          clearable
          name="sentiment"
          component={SelectInput}
          className="input-select"
          options={CALL_SENTIMENTS}
          placeholder="Select sentiment"
          getOptionLabel={({ sentiment }) => sentiment}
          getOptionValue={({ sentiment_value: value }) => value}
        />
      </div>
    </div>
  );
};

export default Sentiment;
