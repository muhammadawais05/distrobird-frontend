const RelatedTools = () => {
  return (
    <section className="resources-section section-wrapper">
      <div className="content-wrapper no-mp">
        <h2 className="resources-section-title-left">Related tools</h2>
      </div>
      <div className="content-wrapper">
        <article className="resource-card">
          <figure className="resource-hero-img" style={{ backgroundImage: "url(/images/bg.png)" }}></figure>
          <a className="calc-resource-heading">Compensation sales calculator</a>
          <a className="calc-resource-preview">
            Reduce call volume &amp; wait times by giving your customers the option to switch...
          </a>
          <div className="resource-info">
            <a className="calc-resource-link">Calculate now</a>
          </div>
        </article>
        <article className="resource-card">
          <figure className="resource-hero-img" style={{ backgroundImage: "url(/images/bg-1.png)" }}></figure>
          <a className="calc-resource-heading">Email Signature Generator</a>
          <a className="calc-resource-preview">
            Create a free email signature template with our easy-to-use generator. It works...
          </a>
          <div className="resource-info">
            <a className="calc-resource-link">Calculate now</a>
          </div>
        </article>
        <article className="resource-card">
          <figure className="resource-hero-img" style={{ backgroundImage: "url(/images/bg-2.png)" }}></figure>
          <a className="calc-resource-heading">Customer Service Metrics + KPI Calculator</a>
          <a className="calc-resource-preview">
            Free Customer Care Calculator Customer Service Metrics + KPI Calculator Use this plug-and-play...
          </a>
          <div className="resource-info">
            <a className="calc-resource-link">Calculate now</a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default RelatedTools;
