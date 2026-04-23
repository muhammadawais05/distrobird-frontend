import { shallow } from "enzyme";
import Home from "../../pages";

describe("Home", () => {
  it("should match snapshot of home page", () => {
    const home = shallow(<Home />);
    expect(home).toMatchSnapshot();
  });
});
