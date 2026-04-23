const InvoiceStats = () => (
  <div className="reports-wrapper">
    <div className="report-block level">
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head qtip tip-top" data-tip="82">
            $23,454
          </h3>
          <p className="data-text">Open</p>
          <p className="data-subtext">Up 32% | 24 hours</p>
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head qtip tip-top" data-tip="176">
            $17,508
          </h3>
          <p className="data-text">Paid</p>
          <p className="data-subtext">Down 1.6% | 24 hours</p>
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head qtip tip-top" data-tip="68">
            $19,466
          </h3>
          <p className="data-text">Overdue</p>
          <p className="data-subtext">Up 3.9% | 24 hours</p>
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head">23 days</h3>
          <p className="data-text">Average Age</p>
          <p className="data-subtext"> &nbsp; </p>
        </div>
      </div>
    </div>
  </div>
);

export default InvoiceStats;
