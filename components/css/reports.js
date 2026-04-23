import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /*Reports page Styles*/
  .reports.tab-content-wrapper {
    background: var(--background-color-primary);
  }

  .table-options-wrapper.for-reports {
    padding: 2rem 3.8rem 0.8rem 3rem;
    border-bottom: none;
  }

  .reports-container {
    overflow-x: hidden;
    overflow-y: auto;
    margin: 0 0.3rem 0.3rem 0;
  }

  .reports-wrapper {
    /* background: var(--neutral-color); */
    margin: 0.6rem 3rem 2.4rem 3rem;
    border: 1px solid var(--border-color-primary);
    border-radius: 8px;
  }

  .reports-wrapper .report-block {
    padding: 3.2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    margin-bottom: 0;
    width: 100%;
  }

  .reports-wrapper .report-block:last-child {
    border-bottom: 0rem solid var(--border-color-primary);
  }

  .reports-wrapper.free-form .report-block.has-6 {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }

  .reports-wrapper.free-form .report-block.has-5 {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .reports-wrapper.free-form .report-block.has-4 {
    display: -ms-grid;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .reports-wrapper .report-block .level-item {
    width: 25%;
  }

  .reports-wrapper.extended .report-block .level-item {
    width: 20%;
  }

  .reports-wrapper.free-form .report-block .level-item {
    width: auto;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .reports-wrapper .report-block .data-head {
    font-size: 2.4rem;
    margin-bottom: 0.2rem;
  }

  .reports-wrapper.small .report-block .data-head {
    font-size: 2.4rem;
    margin-bottom: 0.4rem;
    font-weight: 400;
  }

  .reports-wrapper .report-block .qtip:before {
    font-size: 1.3rem;
    width: -webkit-max-content;
    width: -moz-max-content;
    width: max-content;
    padding: 1rem 1.6rem;
    top: 2.4rem;
  }

  .reports-wrapper .report-block .qtip.tip-top:after {
    display: none;
  }

  .reports-wrapper .report-block .data-text {
    font-size: 1.3rem;
    margin-bottom: 0.2rem;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .reports-wrapper .report-block .data-subtext {
    font-size: 1.3rem;
    color: var(--primary-color);
    display: inline-flex;
    align-items: center;
    padding-top: 5px;
  }

  .reports-wrapper .report-block .data-subtext span {
    display: flex;
    align-items: center;
  }

  .reports-wrapper .report-block .data-subtext .text-gr {
    color: #43af7e;
  }

  .reports-wrapper .report-block .data-subtext .text-red {
    color: #eb5757;
  }

  .reports-wrapper .report-block .data-subtext img {
    width: 14px;
  }

  .reports-content-wrapper {
    padding: 3rem;
    padding-bottom: 10rem;
  }

  .reports-content-wrapper .table-options-wrapper {
    padding-left: 0;
    padding-right: 0;
    padding-bottom: 1.6rem;
  }

  .reports-content-wrapper .table-wrapper {
    padding-left: 0;
    padding-right: 0;
    max-width: 100% !important;
  }

  .reports-content-wrapper .header-text {
    font-size: 15px;
    /* margin-bottom: 1rem; */
  }

  .reports-content-wrapper .table {
    height: auto;
  }

  .reports-chart-wrapper {
    padding: 3rem;
  }

  .reports .table-wrapper {
    overflow-y: unset;
    overflow-x: unset;
    padding-bottom: 5rem;
    margin-right: 0;
    padding-right: 0;
    max-width: calc(100% - 3rem);
  }

  .reports .table-wrapper .payment-card-icon {
    width: 2.4rem;
    margin-left: 2rem;
  }

  .reports .table-wrapper .progress-bar-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    margin-top: 0.4rem;
  }

  .reports .table-wrapper .progress-bar-label {
    font-size: 1.1rem;
    margin-right: 0.8rem;
    color: var(--text-color-primary);
  }

  .reports .table-wrapper .progress {
    width: 100%;
    height: 0.7rem;
    border-radius: 30rem;
    margin-bottom: 0 !important;
  }

  .reports .table-wrapper .progress::-webkit-progress-bar {
    background-color: transparent;
  }

  .reports .table-wrapper .progress::-webkit-progress-value {
    background-color: var(--primary-color);
    border-radius: 30rem;
  }

  .reports .table-wrapper .progress::-moz-progress-bar {
    background-color: var(--primary-color);
  }

  .reports .table-wrapper .progress::-ms-fill {
    background-color: var(--primary-color);
    border: none;
  }

  .reports-content-block {
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    font-size: 1.3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-bottom: 3rem;
  }

  .reports-container .block-header {
    padding: 3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .reports-container .block-body {
    padding-right: 3rem;
  }

  .reports-content-block .block-header .header-text {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
  }

  .reports-content-block .block-header .button {
    margin-left: 0.8rem;
  }

  .reports-content-block .qtip:before {
    font-size: 1.3rem;
    width: -webkit-max-content;
    width: -moz-max-content;
    width: max-content;
    padding: 1rem 1.6rem;
    top: 2.4rem;
    color: var(--text-color-primary);
  }

  .reports-content-block .qtip.tip-top:after {
    display: none;
  }

  .reports-content-block .tabs {
    font-size: 1.3rem;
    padding: 1.6rem 0 0;
    margin-bottom: 0;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .reports-content-block .tabs ul,
  .reports-content-block .tabs ul {
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .reports-content-block .tabs a,
  .reports-content-block .tabs a {
    border-bottom-color: transparent;
    color: var(--text-color-secondary);
    padding: 0.5rem 0.3rem;
    margin-right: 1.4rem;
  }

  .reports-content-block .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--text-color-primary);
  }

  .reports-content-block .tabs .is-active a {
    border-bottom-color: var(--text-color-primary);
    color: var(--text-color-primary);
  }

  .reports-content-block.col-5 {
    -ms-grid-column-span: 5;
    grid-column: span 5;
  }

  .reports-content-block.col-6 {
    -ms-grid-column-span: 6;
    grid-column: span 6;
  }

  .reports-content-block.col-7 {
    -ms-grid-column-span: 7;
    grid-column: span 7;
  }

  .reports-content-block.col-12 {
    -ms-grid-column-span: 12;
    grid-column: span 12;
  }

  .reports-content-block.row-10 {
    -ms-grid-row-span: 10;
    grid-row: span 10;
  }

  .reports-content-block.row-9 {
    -ms-grid-row-span: 9;
    grid-row: span 9;
  }

  .reports-content-block.row-8 {
    -ms-grid-row-span: 8;
    grid-row: span 8;
  }

  .reports-content-block.row-7 {
    -ms-grid-row-span: 7;
    grid-row: span 7;
  }

  .reports-content-block.row-6 {
    -ms-grid-row-span: 6;
    grid-row: span 6;
  }

  .reports-content-block.row-5 {
    -ms-grid-row-span: 5;
    grid-row: span 5;
  }

  .reports-content-block.row-4 {
    -ms-grid-row-span: 4;
    grid-row: span 4;
  }

  .reports-content-block.merged.top {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .reports-content-block.merged.bottom {
    margin-top: -2.4rem;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-top: none;
  }

  .reports-content-block .block-body {
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    overflow-y: auto;
    padding: 0 2.4rem;
    border-bottom-left-radius: 0rem;
    border-bottom-right-radius: 0rem;
  }

  .reports-content-block .block-body.has-table {
    overflow: hidden;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .reports-content-block .block-body .leaderboard-row {
    margin: 0 -2.4rem;
    padding: 2.4rem;
  }

  .reports-content-block .block-body .leaderboard-row:not(:last-child) {
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .reports-content-block .leaderboard-row .level-item {
    margin-right: 0;
  }

  .reports-content-block .leaderboard-row .row-count {
    margin-right: 1.6rem;
  }

  .reports-content-block .leaderboard-row .leaderboard-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    min-width: 0;
  }

  .reports-content-block .leaderboard-row .member-avatar {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    margin-right: 0.8rem;
  }

  .reports-content-block .leaderboard-row .team-color {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    margin-right: 0.8rem;
    background-color: var(--theme-color-two);
  }

  .reports-content-block .leaderboard-row .member-name,
  .reports-content-block .leaderboard-row .team-name,
  .reports-content-block .leaderboard-row .role {
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .reports-content-block .leaderboard-row .leaderboard-tag {
    font-size: 1.1rem;
    font-weight: var(--font-bold);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0.2rem 1.2rem;
    border-radius: 5rem;
    border: 0.1rem solid var(--border-color-primary);
    color: var(--text-color-secondary);
    background-color: var(--background-color-primary);
  }

  .reports-content-block .leaderboard-row .leaderboard-tag.up {
    border: 0.1rem solid var(--accent-color);
    color: var(--accent-color);
    background-color: rgba(39, 174, 96, 0.08);
  }

  .reports-content-block .leaderboard-row .leaderboard-tag.down {
    border: 0.1rem solid var(--accent-color-two);
    color: var(--accent-color-two);
    background-color: #ffeded;
  }

  .reports-content-block .leaderboard-row .leaderboard-stat {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-left: 2.4rem;
    text-align: center;
  }

  .reports-content-block .leaderboard-row .tasks-count {
    margin-right: 1rem;
  }

  .reports-content-block .leaderboard-row .stat-head {
    font-weight: var(--font-bold);
    margin-bottom: 0.2rem;
  }

  .reports-content-block .engagement-row,
  .reports-content-block .task-row,
  .reports-content-block .sla-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1.6rem 0;
  }

  .reports-content-block .task-row:not(:last-child) {
    padding: 1.6rem 2.4rem;
    margin: 0 -2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .reports-content-block .engagement-row .engagement-details,
  .reports-content-block .task-row .task-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: 75%;
  }

  .reports-content-block .sla-row .sla-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 75%;
    line-height: 2rem;
  }

  .reports-content-block .sla-row .off-duty-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .reports-content-block .sla-row .off-duty-member-team {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .reports-content-block .sla-details .user-avatar {
    width: 3.2rem;
    border-radius: 50%;
    margin-right: 1.6rem;
  }

  .reports-content-block .engagement-row .engagement-action,
  .reports-content-block .task-row .task-info {
    color: var(--text-color-secondary);
    margin-top: 0.4rem;
  }

  .reports-content-block .engagement-row .engagement-time,
  .reports-content-block .sla-row .sla-time {
    color: var(--primary-color);
  }

  .reports-content-block .task-row .task-action {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .reports-content-block .task-row .task-priority-label {
    font-size: 1.1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 0.2rem 1.2rem;
    border-radius: 5rem;
    border: 0.1rem solid var(--border-color-button);
    background-color: var(--background-color-primary);
    margin-right: 1.6rem;
  }

  .reports-content-block .task-row .task-priority-label.urgent {
    color: var(--neutral-color);
    background-color: var(--accent-color-two);
    border-color: var(--accent-color-two);
  }

  .reports-content-block .stats-wrapper {
    padding: 2.4rem 0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-pack: distribute;
    justify-content: space-around;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .reports-content-block .stats-wrapper.is-centered {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .reports-content-block .stats-wrapper.inline {
    margin: 0 -2.4rem;
  }

  .reports-content-block .stats-wrapper.inline.has-6 {
    display: -ms-grid;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }

  .reports-content-block .stats-wrapper.inline.has-4 {
    display: -ms-grid;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .reports-content-block .stats-wrapper .stats-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding: 0 2.4rem;
    text-align: center;
  }

  .reports-content-block .stats-wrapper .stats-head {
    font-size: 2.4rem;
    margin-bottom: 0.4rem;
  }

  .reports-content-block .stats-wrapper .stats-text {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .reports-content-block .stats-wrapper .stats-subtext {
    font-size: 1.3rem;
    color: var(--primary-color);
    margin-top: 0.2rem;
  }

  .reports-content-block .stats-wrapper.is-small .stats-head {
    font-size: 1.6rem;
  }

  .reports-content-block .stats-wrapper.is-small .stats-text {
    color: var(--text-color-secondary);
  }

  .reports-content-block .block-footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 1.6rem 2.4rem;
    color: var(--text-color-secondary);
    border-top: 0.1rem solid var(--border-color-primary);
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background: #f5f5f5;
    border-radius: 0 0 6px 6px;
  }

  .reports-content-block .block-footer .legend-item .legend-name {
    color: #000515;
  }

  .reports-content-block .block-footer.is-spaced {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .reports-content-block .block-footer .time-update {
    margin: 0 auto;
  }

  .reports-content-block .block-footer .time-text {
    color: var(--text-color-primary);
  }

  .reports-content-block .block-footer .graph-trend-text i {
    font-size: 1.6rem;
    margin-right: 0.2rem;
  }

  .reports-content-block .block-footer .graph-trend-text.positive {
    color: var(--accent-color);
  }

  .reports-content-block .block-footer .graph-trend-text.negative {
    color: var(--accent-color-two);
  }

  .reports-content-block .block-footer .legend-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .reports-content-block .block-footer .legend-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0.8rem;
  }

  .reports-content-block .block-footer .legend-item:not(:last-child) {
    margin-right: 2.4rem;
  }

  .reports-content-block .block-footer .legend-color {
    margin-right: 0.4rem;
    height: 1.2rem;
    width: 1.2rem;
    border-radius: 5rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    background-color: #bf9aa9;
  }

  .reports-content-block .block-footer .legend-color.success {
    background-color: #43af7e;
  }

  .reports-content-block .block-footer .legend-color.danger {
    background-color: #eb5757;
  }

  .reports-content-block .block-footer .heatmap-legend {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .reports-content-block .heatmap-legend *:not(:last-child) {
    margin-right: 0.8rem;
  }

  .reports-content-block .block-footer .heatmap-legend-block {
    height: 2.6rem;
    width: 3.6rem;
    border-radius: 0.4rem;
  }

  .reports-content-block .block-footer .heatmap-legend-block.for-15 {
    opacity: 15%;
  }

  .reports-content-block .block-footer .heatmap-legend-block.for-35 {
    opacity: 35%;
  }

  .reports-content-block .block-footer .heatmap-legend-block.for-55 {
    opacity: 55%;
  }

  .reports-content-block .block-footer .heatmap-legend-block.for-75 {
    opacity: 75%;
  }

  .reports-content-block .block-footer .heatmap-legend-block.for-100 {
    opacity: 100%;
  }

  .reports-content-block .heatmap-legend.is-blue .heatmap-legend-block {
    background: #7788aa;
  }

  .reports-content-block .heatmap-legend.is-green .heatmap-legend-block {
    background: #8ac6d1;
  }

  .reports-content-block .heatmap-legend.is-peach .heatmap-legend-block {
    background: #e89b9b;
  }

  .reports-content-block .table-options-wrapper {
    padding: 2rem 0;
    background: var(--neutral-color);
    border-bottom: none;
  }

  .reports-content-block .table-wrapper {
    border-top: 0.1rem solid var(--border-color-primary);
    margin-left: -2.4rem;
    margin-right: -2.4rem;
    overflow: unset;
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    padding-bottom: 8rem;
  }
`;
