import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState } from "react";

import getPath from "../../config/url";
import WithSWR from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import CategoryListSkeleton from "../../components/skeletons/integration/categoryList";
import getIntegrationCategoryTypes from "../../actions/integrationCategoryTypes/getIntegrationCategoryTypes";

const CategoryTypes = ({ auth, online, getParams, getIntegrationCategoryTypes }) => {
  const baseUrl = useRef("");
  const [category, setCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  if (baseUrl.current === "" && auth.organization?.attributes?.slug) {
    baseUrl.current = getPath("integrationsCategoryTypesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const handleSearch = (event) => {
    const inputValue = event.target.value;
    setSearchTerm(inputValue);
    const data = {
      name: searchTerm,
      type: "for_like_name"
    };
    if (category !== "all") {
      data.integration_category_type_id = category.id;
    }
    getParams(data);
  };

  const handleIntegrationSelection = (e, item) => {
    e.preventDefault();
    let data = {};
    if (item !== "all") {
      data = {
        type: "like_integration",
        integration_category_type_id: item.id
      };
    }
    setCategory(item);
    getParams(data);
  };

  const renderCategorySkeleton = () => {
    return <CategoryListSkeleton />;
  };

  const renderCategories = (data) => {
    return (
      <>
        <li onClick={(e) => handleIntegrationSelection(e, "all")}>
          <a href="">All</a>
        </li>
        {data.data.data.map((item) => (
          <li
            key={item.id}
            className="category-list-item is-active"
            onClick={(e) => handleIntegrationSelection(e, item)}
          >
            <a href="">{item.attributes.name}</a>
          </li>
        ))}
      </>
    );
  };

  return (
    <div className="integration-category-sidebar">
      <div className="integration-search-wrapper">
        <div className="control has-icons-left ">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search integrations"
            className="input is-rounded is-small search-field"
          />
          <span className="icon is-small is-left search-icon">
            <i className="fas fa-search" />
          </span>
        </div>
      </div>
      <div className="integration-category-list-wrapper">
        <ul className="integration-category-list">
          <li className="category-list-heading">Categories</li>
          <WithSWR auth={auth} online={online} baseUrl={baseUrl.current} fetcher={getIntegrationCategoryTypes}>
            {({ data }) => {
              return (
                <SuspenseComponent
                  hasData
                  auth={auth}
                  data={data}
                  component={renderCategories}
                  skeleton={renderCategorySkeleton}
                />
              );
            }}
          </WithSWR>
        </ul>
      </div>
    </div>
  );
};

CategoryTypes.propTypes = {
  online: PropTypes.bool.isRequired,
  getParams: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getIntegrationCategoryTypes: PropTypes.func.isRequired
};

export default connect(null, { getIntegrationCategoryTypes })(CategoryTypes);
