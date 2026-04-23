import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../components/image";
import chambersImage from "../../../public/images/chambers-img.jpg";
import accelerationImage from "../../../public/images/acceleration-img.jpg";

const partners = {
  "#": [
    { name: "@iBizAfrica", url: "http://www.ibizafrica.co.ke/" },
    { name: "100state", url: "https://100state.com/" },
    { name: "1871", url: "http://1871.com/" },
    { name: "21212", url: "http://21212.com/" },
    { name: "360 Capital Partners", url: "http://360capitalpartners.com/" },
    { name: "85 labs", url: "http://85labs.com/" },
    { name: "57Markets", url: "http://www.57markets.com/" },
    { name: "500 Startups", url: "https://500.co/" }
  ],
  A: [
    { name: "AAU Inkubator", url: "https://www.sea.aau.dk/" },
    { name: "Acelera MGTI", url: "http://aceleramgti.com/" },
    { name: "Acelera Partners", url: "http://aceleratech.com.br/" },
    { name: "Aceleratech", url: "http://aceleratech.com.br/" },
    { name: "Accelerator Centre", url: "http://www.acceleratorcentre.com/" },
    { name: "Advise.me", url: "http://advise.me/" },
    { name: "Afkar.me", url: "http://www.afkar.me/" },
    { name: "Alchemist Accelerator", url: "https://alchemistaccelerator.com/" },
    { name: "AngelCube", url: "https://angelCube.com/" },
    { name: "AngelPad", url: "https://angelPad.org/" },
    { name: "Anjos do Brasil", url: "https://www.anjosdobrasil.net/" },
    { name: "Atlanta Tech Village", url: "https://atlantatechvillage.com/" },
    { name: "Axel Springer Plug and Play Accelerator", url: "http://www.axelspringerplugandplay.com/" }
  ],
  B: [
    { name: "Bank of Ireland", url: "http://www.bankofireland.com/" },
    { name: "Bayer Grants4Apps Accelerator", url: "http://www.grants4apps.com/accelerator/" },
    { name: "Ben Franklin: Project Liberty", url: "http://www.sep.benfranklin.org/project-liberty/" },
    { name: "Berkeley LAUNCH", url: "http://21212.com/" },
    { name: "Berkeley Skydeck", url: "http://skydeck.berkeley.edu/" },
    { name: "Berlin Startup Academy", url: "http://berlinstartupacademy.com/" },
    { name: "BizON", url: "http://www.mybizon.com/" },
    { name: "Blueprint Health", url: "http://www.blueprinthealth.org/" },
    { name: "Bomba Camp", url: "http://bombacamp.com/" },
    { name: "Boost", url: "http://www.boost.vc/" },
    { name: "Brand Knew", url: "http://www.brand-knew.com/" },
    { name: "Buba", url: "http://www.buba.com.tr/" },
    { name: "Building Global Innovators", url: "http://mitportugal-iei.org/" }
  ],
  C: [
    { name: "Capital Factory", url: "https://capitalfactory.com/" },
    { name: "Capital Innovators", url: "http://capitalinnovators.com/" },
    { name: "Catalyzer Startup Accelerator", url: "http://catalyzer.co/" },
    { name: "Centrale Supélec Entrepreneuriat", url: "http://www.between-entrepreneurs.com/" },
    { name: "Centre for Entrepreneurship TU Berlin", url: "http://www.entrepreneurship.tu-berlin.de/" },
    { name: "Centro de Inovação, Empreendedorismo e Tecnologia", url: "http://www.cietec.org.br/" },
    { name: "Chrysalis", url: "http://www.chrysalis.cl/" },
    { name: "Co-creation Hub", url: "https://cchubnigeria.com/" },
    { name: "Co.lab", url: "http://playcolab.com" },
    { name: "Collider", url: "http://collider.io/" },
    { name: "Columbia Business Lab", url: "https://www8.gsb.columbia.edu/notes/tags/columbia-business-lab" },
    { name: "Communitech Rev", url: "https://rev.communitech.ca/" },
    { name: "Copenhagen School of Entrepreneurship", url: "http://www.cse.cbs.dk/" },
    { name: "CreativeHQ", url: "http://www.creativehq.co.nz/" }
  ],
  D: [{ name: "DreamIt", url: "http://dreamit.com/" }],
  E: [
    { name: "Eleven Accelerator Venture Fund", url: "http://11.me/" },
    { name: "EMLYON Incubateur", url: "https://emlyonincubateur.wordpress.com/nou/" },
    { name: "EPFL Innovation Park", url: "http://epfl-innovationpark.ch/" },
    { name: "Entrepreneurs Roundtable Accelerator (ERA)", url: "http://www.eranyc.com/" },
    { name: "ESSEC", url: "http://www.essec.edu/discover-essec/essec-ventures/incubators/incubators.html" },
    { name: "Etohum", url: "http://www.etohum.com/" },
    { name: "Excelerate Labs", url: "http://www.exceleratelabs.com/" },
    { name: "http://expara.com/#!/", url: "Expara" }
  ],
  F: [
    { name: "Fábrica de Startups", url: "http://www.fabricadestartups.com/" },
    { name: "FIreID", url: "http://www.fireid.com/" },
    { name: "The Family", url: "http://www.thefamily.co/" },
    { name: "Fishburners", url: "http://fishburners.org/" },
    { name: "Florida Innovation Hub at UF", url: "http://www.floridainnovationhub.ufl.edu/" },
    { name: "Flyonthecloud", url: "http://flyonthecloud.com/" },
    { name: "Founder Institute", url: "http://fi.co/" },
    { name: "Founders Floor", url: "http://www.foundersfloor.com/" },
    { name: "FounderFuel", url: "http://www.founderfuel.com/" },
    { name: "FounderSuite", url: "https://foundersuite.com/" },
    { name: "Fundacity", url: "http://www.fundacity.com/" },
    { name: "FutureWorld", url: "https://www.futureworld.sg/" },
    { name: "FZKPT", url: "http://www.fzkpt.pl/" }
  ],
  G: [
    { name: "GameFounders", url: "http://www.gamefounders.com/" },
    { name: "Gener8tor", url: "http://www.gener8tor.com/" },
    { name: "German Silicon Valley Accelerator", url: "http://germanaccelerator.com/" },
    { name: "Global Accelerator Network", url: "http://gan.co/" },
    { name: "Grand Innovations", url: "https://grand-innovations.com/" },
    { name: "GreenStart", url: "http://www.greenstart.com/" }
  ],
  H: [
    { name: "HackFwd", url: "http://hackfwd.com/hello" },
    { name: "Hardware Club", url: "http://hardwareclub.co/" },
    { name: "HealthStart", url: "http://healthstart.co.in/" },
    { name: "HIGHLINE", url: "http://highline.vc/" },
    { name: "High Tech Gründerfonds", url: "http://www.high-tech-gruenderfonds.de/" },
    { name: "hub:raum", url: "https://www.hubraum.com/" }
  ],
  I: [
    { name: "Idealab", url: "http://www.idealab.com/" },
    { name: "ignite100", url: "http://ignite100.com/" },
    { name: "iMinds", url: "http://www.iminds.be/" },
    { name: "Incubateur HEC", url: "http://www.hec.fr/incubateur-hec/" },
    { name: "IncubaUC", url: "http://incubauc.cl/" },
    { name: "INcubes", url: "http://www.incubes.ca/" },
    { name: "Incubio", url: "http://incubio.com/" },
    { name: "IncuBus Ventures LtdWebsite", url: "http://www.incubusldn.com/" },
    { name: "Innowest", url: "http://innowest.org/" },
    { name: "Invent Coworking", url: "http://inventcoworking.com/" },
    { name: "iStarter", url: "http://www.istarter.it/" },
    { name: "IT-Vaeksthuset 5TE", url: "http://symbion.dk/kontorfaellesskab-5te/" }
  ],
  J: [
    { name: "JFDI.Asia", url: "http://jfdi.asia/" },
    { name: "Jungle Ventures", url: "http://www.jungle-ventures.com/" }
  ],
  K: [
    { name: "KPCB Edge", url: "https://www.kpcbedge.com/" },
    { name: "Kickstarter", url: "http://www.kickstarter.com/" },
    { name: "Kima Ventures", url: "http://www.kimaventures.com/" },
    { name: "Kitchen Budapest Incubation Lab", url: "http://kibu.hu/#/" },
    { name: "Kizoo", url: "http://www.kizoo.com/" },
    { name: "Kyron.me", url: "http://kyron.me/" }
  ],
  L: [
    { name: "L-spark", url: "#" },
    { name: "Lancetalent", url: "http://emprende.lancetalent.com/" },
    { name: "LaunchHouse", url: "http://www.launchhouse.com/" },
    { name: "Launchgarage", url: "http://launchgarage.com/" },
    { name: "Launchpad", url: "http://www.launchpad.la/" },
    { name: "Launch Academy", url: "http://www.launchacademy.ca/" },
    { name: "LearnLaunch Accelerator", url: "http://www.learnlaunch.com/" },
    { name: "Lean Startup Machine", url: "http://leanstartupmachine.com/" },
    { name: "Le Booster", url: "http://lebooster.net/" },
    { name: "Little Tokyo Two", url: "http://www.littletokyotwo.com/" },
    { name: "LUISS ENLABS", url: "http://luissenlabs.com/" }
  ],
  M: [
    { name: "Mach37", url: "https://www.mach37.com/" },
    { name: "MAD", url: "http://www.incubator.com.my/" },
    { name: "Make Offices", url: "http://www.uberoffices.com/" },
    { name: "Matter VC", url: "http://matter.vc/" },
    { name: "Meltwater Entrepreneurial School of Technology", url: "http://meltwater.org/" },
    { name: "Mola", url: "http://www.mola.com/" },
    { name: "MSU Business Incubator", url: "http://www.inmsu.ru/ru/" },
    { name: "Muru-D", url: "https://muru-d.com/" }
  ],
  N: [
    { name: "Nana Bianca", url: "http://nanabianca.it/" },
    { name: "NewME Accelerator", url: "http://www.newmeaccelerator.com/" },
    { name: "NTU", url: "http://www.ntu.edu.sg/Pages/home.aspx" },
    { name: "Numa Paris", url: "https://paris.numa.co/Sprint" },
    { name: "NXTP Labs", url: "http://www.nxtplabs.com/" },
    { name: " NYU-Poly Incubator Initiatives", url: "http://www.poly.edu/business/incubators/" }
  ],
  O: [
    { name: "Oasis500", url: "http://www.oasis500.com/" },
    { name: "Odyssey", url: "http://www.hellopay.com.sg/odyssey.html/" },
    { name: "Openfund", url: "http://theopenfund.com/" },
    { name: "Open Network Lab", url: "http://onlab.jp/" },
    { name: "Outsource Brazil", url: "http://outsourcebrazil.com.br/" },
    { name: "Oxygen Accelerator", url: "http://oxygenaccelerator.com/" }
  ],
  P: [
    { name: "PARIS PIONNIERES", url: "http://www.parispionnieres.org/" },
    { name: "PCH International Accelerator", url: "http://www.pchintl.com/accelerator/accelerator.aspx/" },
    { name: "Pipa", url: "http://www.pipa.vc/en" },
    { name: "Plug and Play", url: "http://plugandplaytechcenter.com/" },
    { name: "Points of Light Civic Accelerator", url: "http://cvcx.org/accelerator/" },
    { name: "Portland Seed Fund", url: "http://www.portlandseedfund.com/" },
    { name: "Project-A", url: "http://www.project-a.com/" },
    { name: "Pi Labs", url: "http://www.pilabs.co.uk/" },
    { name: "Project Flying Elephant", url: "http://projectflyingelephant.com/en/" },
    { name: "Propeller Venture Accelerator", url: "http://www.ryanacademy.ie/propeller-venture-accelerator/" }
  ],
  Q: [
    { name: "Quest Ventures", url: "http://www.questventures.com/" },
    { name: "Quattour Dimensionis", url: "http://qd.ifmo.ru/" }
  ],
  R: [
    { name: "Reno Collective", url: "http://renocollective.com/" },
    { name: "REVTECH", url: "http://www.revtechaccelerator.com/" },
    { name: "Rock Health", url: "http://rockhealth.com/" },
    { name: "RocketSpace", url: "http://www.rocket-space.com/" },
    { name: "Rockstart Accelerator", url: "http://rockstart.com/accelerator/" }
  ],
  S: [
    { name: "Sandbox Industries", url: "http://www.sandboxindustries.com/" },
    { name: "Sciences Po", url: "http://www.sciencespo.fr/entrepreneurs/la-page-d-accueil" },
    { name: "Startup and Entrepreneurship Ecosystem Development (SEED)", url: "http://seed.mg.gov.br/" },
    { name: "SeedCamp", url: "http://seedcamp.com/" },
    { name: "Seedfund", url: "http://seedfund.in/" },
    { name: "SeedRocket", url: "http://www.seedrocket.com/" },
    { name: "SKTA", url: "http://sktainnopartners.com/" },
    { name: "SKU", url: "http://www.sku.is/" },
    { name: "SLO HotHouse", url: "http://www.slohothouse.com/" },
    { name: "South Summit", url: "http://spain-startup.com/" },
    { name: "SparkLabs", url: "http://www.startacus.net/home" },
    { name: "StartupLabs Ventures", url: "http://startlabs.co/" },
    { name: "Startmate", url: "http://www.startmate.com.au/" },
    { name: "StartupHouse", url: "http://www.startuphouse.com/" },
    { name: "Startup Leadership", url: "http://startupleadership.com/" },
    { name: "Startupbootcamp", url: "http://startupbootcamp.org/" },
    { name: "http://www.startupbangkok.com/", url: "Startup Bangkok" },
    { name: "Startup Chile", url: "http://startupchile.org/" },
    { name: "Startup Commune", url: "http://startupcommune.org/" },
    { name: "http://startuplisboa.com/", url: "Startup Lisboa" },
    { name: "Startup Pirates", url: "http://startuppirates.org/" },
    { name: "Startup Sauna", url: "http://startupsauna.com/" },
    { name: "StartX", url: "http://startx.stanford.edu/" },
    { name: "Strascheg Center for Entrepreneurship Munich", url: "http://www.sce.de/en/entrepreneurship.html" },
    { name: "SUND Innovation Hub", url: "https://www.facebook.com/sundinnovationhub/?fref=ts" },
    { name: "Sup46", url: "http://sup46.com/" }
  ],
  T: [
    { name: "Taiwan Startup Stadium", url: "http://www.startupstadium.tw/" },
    { name: "Talent Garden", url: "http://www.talentgarden.it/en" },
    { name: "Team Europe Ventures", url: "http://www.teameurope.net/" },
    { name: "Tech Nexus", url: "http://www.technexus.com/" },
    { name: "Techcelerate", url: "http://techcelerate.org/" },
    { name: "TechHub", url: "http://www.techhub.com/" },
    { name: "Techmall SA", url: "http://techmallsa.com.br/" },
    { name: "TechPad", url: "http://www.techpad.org/" },
    { name: "Tech Wildcatters", url: "http://www.techwildcatters.com/" },
    { name: "Telecom ParisTech", url: "http://entrepreneurs.telecom-paristech.fr/" },
    { name: "The Marketers Club", url: "http://www.themarketersclub.org/" },
    { name: "The Warehouse", url: "http://www.thewarehousechi.com/" },
    { name: "Thryve", url: "http://thryve.org/" },
    { name: "Tlabs", url: "http://tlabs.in/" },
    { name: "TrueStart", url: "http://www.truestart.co.uk/" },
    { name: "Tumml", url: "http://www.tumml.org/" },
    { name: "Tuspark", url: "http://en.tusholdings.com/" }
  ],
  U: [
    { name: "UNITEC Incubator", url: "http://unitec.edu/" },
    { name: "UDD Ventures", url: "http://www.uddventures.cl/aceleradora/" },
    { name: "Umbono", url: "http://www.umbono.com/" },
    { name: "UpWest Labs", url: "http://www.upwestlabs.com/" }
  ],
  V: [
    { name: "VeloCity", url: "http://velocity.uwaterloo.ca/" },
    { name: "Ventiur", url: "http://ventiur.net/" },
    { name: "VentureOutNY", url: "http://www.ventureoutny.com/" },
    { name: "Venture Stars", url: "http://www.venture-stars.com/" },
    { name: "Vox Capital", url: "http://www.voxcapital.com.br" }
  ],
  W: [
    { name: "Wayra", url: "http://wayra.co/" },
    { name: "WeWork Labs", url: "https://www.wework.com/labs" },
    { name: "WoW", url: "http://www.wow.ac/wow2015/en/" },
    { name: "Wolox", url: "http://www.wolox.com.ar/" }
  ],
  Y: [
    { name: "Y Combinator", url: "https://www.ycombinator.com/" },
    { name: "Ynext", url: "https://ynext.yodlee.com/" },
    { name: "YorkButterFactory", url: "http://yorkbutterfactory.com/" }
  ]
};

const Component = ({ groupKey, groupsList }) => {
  const [showMore, setShowMore] = useState(false);

  const toggleShowMore = () => setShowMore(!showMore);

  return (
    <ul className="accelerators-list-group">
      <li className="accelerators-list-item head">{groupKey}</li>
      {groupsList.slice(0, 5).map((item) => {
        return (
          <li key={item.name} className="accelerators-list-item">
            <a href={item.url} rel="noopener noreferrer nofollow" target="_blank">
              {item.name}
            </a>
          </li>
        );
      })}
      {!showMore && groupsList.length > 5 && (
        <li className="accelerators-list-item show-more">
          <a onClick={toggleShowMore}>see more</a>
        </li>
      )}
      {showMore && (
        <>
          {groupsList.slice(5).map((item) => {
            return (
              <li key={item.name} className="accelerators-list-item">
                <a href={item.url} rel="noopener noreferrer nofollow" target="_blank">
                  {item.name}
                </a>
              </li>
            );
          })}
          <li className="accelerators-list-item show-less">
            <a onClick={toggleShowMore}>show less</a>
          </li>
        </>
      )}
    </ul>
  );
};

Component.propTypes = {
  groupKey: PropTypes.string.isRequired,
  groupsList: PropTypes.instanceOf(Object).isRequired
};

const StartupPartners = () => {
  return (
    <div className="partners-tab-content is-opened">
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={chambersImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Chambers of Commerce</h3>
              <p className="comparison-info-text">
                Your primary objective is to help your member organizations grow. Furnish them with the most effective
                prospect and customer engagement tool in the market
              </p>
              <h4 className="comparison-sub-title">Benefits</h4>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Free license</li>
                <li className="comparison-info-list-item">Discounted member pricing</li>
                <li className="comparison-info-list-item">Co-hosted programming</li>
                <li className="comparison-info-list-item">Free member go-to-market consulting</li>
                <li className="comparison-info-list-item">Revenue Community on Facebook</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={accelerationImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Accelerator and VC Partners</h3>
              <p className="comparison-info-text">
                We collaborate with accelerators, incubators, VC firms, and co-working spaces to help startups grow
                predictably
              </p>
              <h4 className="comparison-sub-title">Benefits</h4>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Start-up friendly pricing</li>
                <li className="comparison-info-list-item">Co-hosted programming</li>
                <li className="comparison-info-list-item">Free go-to-market consulting for startups</li>
                <li className="comparison-info-list-item">Revenue Community on Facebook</li>
                <li className="comparison-info-list-item">Free license</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="accelerators-list-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="section-header list-centered">We work startups from these accelerator programs</h6>
          <section className="accelerators-list-wrapper">
            {Object.keys(partners).map((group) => {
              return <Component key={group} groupKey={group} groupsList={partners[group]} />;
            })}
          </section>
          <p className="accelerators-enquiry-text">
            Don’t see your incubator here?&nbsp;
            <a href="mailto:team@withrelay.com">Send us an email</a>
          </p>
        </section>
      </section>
    </div>
  );
};

export default StartupPartners;
