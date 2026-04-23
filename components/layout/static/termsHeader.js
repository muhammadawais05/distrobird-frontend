import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

import getPath from "../../../config/url";

const tabList = [
  { value: getPath("termsPath").href, title: "Terms of Use" },
  { value: getPath("privacyPath").href, title: "Privacy Policy" },
  {
    value: getPath("acceptableUsePath").href,
    title: "Acceptable Use Policy"
  }
];

const TermsHeader = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(router.pathname);

  const handleClicks = (value) => setActiveTab(value);
  return (
    <article className="hero-section is-centered is-dark has-tabs section-wrapper">
      <section className="content-wrapper">
        <section className="hero-section-text">
          <p className="tagline">&nbsp;</p>
          <h4 className="headline">Legal</h4>
        </section>
      </section>
      <nav className="tabs is-centered">
        <ul>
          {tabList.map((item) => {
            let currentTab = "";
            if (item.value === activeTab) currentTab = "is-active";
            return (
              <li
                key={item.value}
                className={`${currentTab}`}
                onClick={() => handleClicks(item.value)}
              >
                <Link href={{ pathname: item.value }}>
                  <a>{item.title}</a>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </article>
  );
};

export default TermsHeader;
