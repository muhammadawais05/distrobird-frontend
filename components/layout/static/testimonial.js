import { useRef, useMemo } from "react";

import Image from "../../image";
import useAppName from "../../hooks/useAppName";
import SlickCarousel from "../../slickCarousel";
import sliderControlLeftImage from "../../../public/images/slider-control-left.svg";
import sliderControlRightImage from "../../../public/images/slider-control-right.svg";

export default function Testimonial() {
  const sliderRef = useRef();

  const appName = useAppName();

  const handleLeft = () => sliderRef.current.slickPrev();
  const handleRight = () => sliderRef.current.slickNext();

  const items = useMemo(
    () => [
      {
        name: "Kellie Hahn",
        role: "VP of Marketing, Keiko Corp.",
        image: "/images/Kellie-hahn.png",
        title: `${appName} cuts the time it takes to reach our customers in half`,
        text: `Calling ${appName} an all-in-one tool is an oversimplification of the value it delivers. All the workflows we need to acquire and support our SMB users across all channels are deeply integrated. I couldn’t be happier with our choice `
      },
      {
        name: "Douglas Johnson",
        role: "Sales Team Lead, SalesHero",
        image: "/images/Douglas-johnson.png",
        title: `${appName} cuts the time it takes to reach our customers`,
        text: `The #1 reason why we chose ${appName} is because it provides all the building blocks we need to engage our customers in a unified way — From email, texting, telephony and collaboration. This is probably the last tool you’ll buy for lead and customer outreach `
      },
      {
        name: "Jackie Hill",
        role: "Team Lead, QuotaPath",
        image:
          "https://uploads-ssl.webflow.com/5a1f335f4e116a0001396c59/5a3f5e1f80557a0001777fd2_58977e002a25945021983580_Customer%202.jpg",
        title: `${appName} cuts the time`,
        text: `Stitching together a bunch of integrations and add-ons across multiple vendors is not my idea of productivity or efficiency. Thats why we chose ${appName} — each module is as full featured as any standalone competition`
      },
      {
        name: "Douglas Johnson",
        role: "Sales Team Lead, SalesHero",
        image: "images/Douglas-johnson.png",
        title: `${appName} cuts the time it takes to reach our customers`,
        text: `The #1 reason why we chose ${appName} is because it provides all the building blocks we need to engage our customers in a unified way — From email, texting, telephony and collaboration. This is probably the last tool you’ll buy for lead and customer outreach `
      }
    ],
    [appName]
  );

  return (
    <section className="testimonials-section section-wrapper">
      <section className="content-wrapper">
        <div className="slider-control-wrapper">
          <div role="button" onClick={handleLeft} className="slider-control left">
            <Image src={sliderControlLeftImage} alt="" />
          </div>
          <div role="button" onClick={handleRight} className="slider-control right">
            <Image src={sliderControlRightImage} alt="" />
          </div>
        </div>
        <SlickCarousel infinite sliderRef={sliderRef}>
          {items.map((item, index) => {
            return (
              <section key={index} className="testimonial-card" key={item.title}>
                <blockquote className="testimonial-text">{item.text}</blockquote>
                <cite className="testimonial-source">
                  <span
                    className="source-avatar"
                    style={{
                      backgroundImage: `url(${item.image})`
                    }}
                  />
                  <section className="source-details">
                    <p className="source-name">{item.name}</p>
                    <p className="source-role-company">{item.role}</p>
                  </section>
                </cite>
              </section>
            );
          })}
        </SlickCarousel>
      </section>
    </section>
  );
}
