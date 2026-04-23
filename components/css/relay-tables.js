import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  .dashboard-nav.with-sub-nav {
    border-bottom: none;
    padding: 2.8rem 3rem 1.4rem;
    position: relative;
    z-index: 50;
  }

  /* ==== Table Options Wrapper Styles ==== */
  .table-options-wrapper {
    position: relative;
    padding: 1rem 3rem 1.6rem 3rem;
    background: #f5f5f5;
  }

  .team-settings-wrapper .table-options-wrapper {
    padding-right: 0;
    padding-left: 0;
  }

  .table-options-wrapper .table-options-group {
    padding: 0 0 0rem 0;
    margin: 0 auto;
  }

  .table-options-wrapper .table-options-group .filters-section-tabbed {
    width: 72%;
    padding: 1rem 2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    position: relative;
  }

  .table-options-wrapper .table-options-group .filters-section-tabbed.for-outcomes-reasons {
    width: 99%;
  }

  .table-options-wrapper .table-options-group .filters-section-tabbed.for-states {
    width: 99%;
  }

  .table-options-wrapper .filters-section-tabbed .filter-action {
    position: absolute;
    top: 0;
    width: 2rem;
    height: 100%;
    font-size: 1.5rem;
    color: #333;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background: transparent;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .table-options-wrapper .filters-section-tabbed .filter-action:hover {
    cursor: pointer;
    background: #eaf0f5;
  }

  .table-options-wrapper .filters-section-tabbed .filter-action:active {
    background: transparent;
  }

  .table-options-wrapper .filters-section-tabbed .filter-action.left {
    left: 0;
  }

  .table-options-wrapper .filters-section-tabbed .filter-action.right {
    right: 0;
  }

  .table-options-wrapper .filters-section-tabbed .button-tab-group {
    width: auto;
    -ms-flex-item-align: start;
    align-self: flex-start;
  }

  .table-options-wrapper .filters-section-tabbed .button-tab {
    width: 8rem;
    max-width: 8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    font-size: 1.25rem;
  }

  .table-options-wrapper .filters-section-tabbed.for-states .button-tab {
    width: 12rem;
    max-width: 12rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
  }

  .table-options-wrapper .filters-section-tabbed.for-dispositions .button-tab,
  .table-options-wrapper .filters-section-tabbed.for-outcomes-reasons .button-tab {
    width: auto;
    min-width: 8rem;
    max-width: unset;
    padding: 0 2rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .table-options-wrapper .table-options-group .filters-section {
    width: 100%;
    border-radius: 0.6rem;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .table-options-wrapper .table-options-group .filters-section.prospecting {
    width: 48%;
  }

  .table-options-wrapper .table-options-group .filters-section.contacts {
    width: 100%;
  }

  .table-options-wrapper .table-options-group .filters-section.transactions {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table-options-wrapper .table-options-group .filters-section.has-text {
    background: #fff4eb;
    border: 0.1rem solid #e67e22;
    border-radius: 0.6rem;
    padding: 1rem 1.6rem;
  }

  .table-options-wrapper .table-options-group .filters-section.delete-contacts {
    width: 100%;
    line-height: 2rem;
  }

  .table-options-wrapper .table-options-group .level-item:not(:last-child) {
    margin: 0.5rem 1rem 0.5rem 0;
  }

  .table-options-wrapper .table-options-group .level-item.last-filter {
    margin-left: auto;
  }

  .table-options-wrapper .campaign-title.input-text {
    font-size: 1.45rem;
    border-color: transparent;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    margin-right: 1rem;
    border-bottom: 0.1rem dashed var(--border-color-button);
    background: transparent;
  }

  .table-options-wrapper .campaign-title.input-text:focus,
  .table-options-wrapper .campaign-title.input-text:active {
    background: transparent;
    border-color: transparent;
    border-bottom-color: var(--border-color-hover);
  }

  .table-options-wrapper .table-options-group .filter-text {
    font-size: 1.25rem;
  }

  .table-options-wrapper .table-options-group .add-filter {
    font-size: 1.15rem;
    font-weight: var(--font-bold);
  }

  .table-options-wrapper .table-options-group .add-filter.disabled {
    color: var(--text-color-secondary);
  }

  .table-options-wrapper .table-options-group .add-filter.disabled:hover {
    color: var(--text-color-secondary);
  }

  .table-options-wrapper .table-options-group .button.is-grey {
    height: 3.2rem;
    background: #e7e7e7;
    padding-left: 2rem;
    padding-right: 2rem;
    border-color: #e7e7e7;
    color: #000515;
    font-weight: var(--font-medium);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table-options-wrapper .table-options-group .button.is-grey .plus {
    font-size: 2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 3.2rem;
    line-height: 0;
    line-height: 0;
    margin-top: -4px;
  }

  .table-options-wrapper .table-options-group .button.is-link {
    font-weight: var(--font-bold);
  }

  .table-options-wrapper .table-options-group .button.dropdown-trigger:not(.is-link) {
    color: #333;
    border-color: #bdbdbd;
    background: #fff;
    font-weight: var(--font-medium);
    border-radius: 66px;
    height: 30px;
    font-size: 12px;
  }

  .table-options-wrapper .table-options-group .button.dropdown-trigger.btn-plus:not(.is-link) {
    width: 30px;
    border-radius: 15px;
    height: 30px;
  }

  .table-options-wrapper .table-options-group .button.dropdown-trigger-simple:not(.is-link) {
    color: var(--text-color-primary);
    border-color: var(--border-color-button);
    background: transparent;
    font-family: var(--font-regular);
  }

  .table-options-wrapper .table-options-group .button.dropdown-trigger-simple:not(.is-link):hover,
  .table-options-wrapper .table-options-group .button.dropdown-trigger-simple:not(.is-link):focus {
    border-color: var(--primary-color);
    background-color: var(--neutral-color);
    color: var(--primary-color);
  }

  .table-options-wrapper .table-options-group .filter-head {
    font-weight: var(--font-medium);
    font-size: 12px;
    margin-bottom: 1.6px;
  }

  .table-options-wrapper .table-options-group .filter-head ~ img {
    margin-left: 4px;
    margin-top: 2px;
    width: 16px;
  }

  .table-options-wrapper .table-options-group .filter-relationship {
    font-weight: var(--font-bold);
    font-size: 1.15rem;
  }

  .table-options-wrapper .table-options-group .filter-relationship:hover {
    color: var(--primary-color);
  }

  .table-options-wrapper .table-options-group .filter-icon {
    padding-top: 0;
  }

  .table-options-wrapper .table-options-group .level-item.with-input .button,
  .table-options-wrapper .table-options-group .level-item .button.filter-button {
    margin-right: 1rem;
  }

  .table-options-wrapper .table-options-group .button.add-filter-relationship {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
    padding-right: 1.3rem;
    padding-left: 1.3rem;
  }

  .table-options-wrapper .table-options-group .level-item.with-input .button:hover {
    border-right-color: var(--text-color-primary);
  }

  .table-options-wrapper .table-options-group .input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 0;
  }

  .table-options-wrapper .table-options-group .input-text {
    width: 18rem;
    height: 3rem;
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
    border-bottom-right-radius: 0.2rem;
    border-top-right-radius: 0.2rem;
    border-radius: 5px;
  }

  .table-options-wrapper .table-options-group .url-wrapper {
    width: 21rem;
    height: 3.2rem;
    padding: 0.6rem 1.6rem 0;
    font-size: 1.15rem;
    border: 0.1rem solid var(--border-color-primary);
    border-bottom-left-radius: 0.4rem;
    border-top-left-radius: 0.4rem;
    display: inline-block;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .table-options-wrapper .table-options-group .button.copy-url {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
  }

  /*Table Styles*/
  .table-wrapper {
    overflow: hidden;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    padding-right: 3rem;
    padding-left: 3rem;
    position: relative;
  }

  .table-wrapper.is-loading {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .table-wrapper.scrollable {
    overflow: auto;
  }

  .table-wrapper.rm-gutter {
    margin: 0rem 0 0 0;
    padding: 0;
  }

  .table-wrapper .loader-wrapper {
    width: 100%;
    height: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .table-wrapper .loader-text {
    font-size: 1.35rem;
    margin-top: 0.8rem;
  }

  .table-container::-webkit-scrollbar {
    width: 1.2rem;
    height: 1.2rem;
  }

  .table-inner {
    margin-bottom: 8rem;
  }

  .table-container.is-empty {
    overflow: unset;
  }

  .table-inner.is-empty {
    width: 100%;
    height: 100% !important;
    margin-bottom: 0;
  }

  .table {
    display: block;
    font-size: 1.2rem;
    width: 100%;
    max-height: calc(100vh - 174px);
    height: 100vh;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    color: var(--text-color-primary);
    border-radius: 12px;
    overflow: auto;
    border: 1px solid #e0e0e0;
    background: #fff;
  }

  .table.fit-content {
    height: 100%;
  }

  .table-cell .table-button {
    height: 36px;
    width: 36px;
    border-radius: 4px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    cursor: pointer;
  }

  .table-cell .table-button.disabled {
    cursor: not-allowed;
    position: relative;
  }

  .table-cell .table-button.disabled img {
    opacity: 0.3;
  }

  .table-cell .table-button.disabled .tooltip-group {
    z-index: 33;
    height: 100%;
    width: 100%;
    top: 0;
    left: 0;
    position: absolute;
  }

  .table-cell .table-button.disabled .tooltip-group.is-down.is-left .tooltip-content {
    left: unset !important;
    right: 0 !important;
    top: 4.5rem;
    border-color: #f14668;
  }

  .table-cell .table-button.disabled .tooltip-group.is-down.is-left .tooltip-content-ext {
    right: -86px !important;
    border-color: #f14668;
  }

  .table-cell.has-btn {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table .table-row .table-cell.has-options {
    overflow: unset;
  }

  .table-cell .progress {
    background-color: #eee;
    height: 7px;
    width: 120px;
    min-width: 120px;
    max-width: 120px;
    margin-bottom: 0;
    margin-right: 8px;
  }

  .table-cell.is-long span {
    max-width: 150px;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .table-cell.is-ex-long {
    min-width: 245px !important;
  }

  .table-cell .count {
    min-width: 30px;
    display: inline-block;
  }

  .table-cell-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table-cell .table-button img {
    width: 14px;
  }

  .table-cell .table-button img.edit {
    width: 16px;
  }

  .table-cell .table-button:hover {
    background: #f5f5f5;
  }

  .table input[type="checkbox"] {
    vertical-align: middle;
    height: 1.6rem;
    width: 1.6rem;
  }

  .table.x-scroll .table-cell:not(:first-child),
  .table.fixed-width .table-cell:not(:first-child) {
    min-width: 18rem !important;
    white-space: nowrap;
  }

  .table.x-scroll .table-cell:not(:first-child).is-short,
  .table.fixed-width .table-cell:not(:first-child).is-short {
    min-width: 10rem !important;
    white-space: nowrap;
    width: 18%;
  }

  .table .table-cell:not(:first-child).is-short,
  .table .table-cell:not(:first-child).is-short {
    min-width: 10rem !important;
    white-space: nowrap;
    width: 18%;
  }

  .table.x-scroll .table-cell:not(:first-child).is-long,
  .table.fixed-width .table-cell:not(:first-child).is-long {
    width: 29%;
    overflow: visible;
  }

  .table .table-cell:not(:first-child).is-long,
  .table .table-cell:not(:first-child).is-long {
    width: 33%;
  }

  .table.x-scroll .table-cell:not(:first-child),
  .table.fixed-width .table-cell:not(:first-child) {
    white-space: normal;
  }

  .table.small-last .table-cell:last-child {
    width: 8rem;
    min-width: unset;
  }

  .table.x-scroll:not(.no-checkboxes) .table-cell:nth-child(1) {
    position: sticky;
    left: 0;
    z-index: 2;
    background-color: var(--neutral-color);
  }

  .table.x-scroll:not(.no-checkboxes) .table-cell:nth-child(2) {
    position: sticky;
    left: 6rem;
    z-index: 1;
    border-right: 0.1rem solid var(--border-color-primary);
    background-color: var(--neutral-color);
    min-width: 18rem !important;
  }

  .table.x-scroll.no-checkboxes .table-cell:nth-child(1) {
    position: sticky;
    left: 0;
    z-index: 1;
    border-right: 0.1rem solid var(--border-color-primary);
    background-color: var(--neutral-color);
  }

  .table.is-hoverable .table-body .table-row.is-selected,
  .table.is-hoverable .table-body .table-row.is-active {
    cursor: pointer;
  }

  .table .table-header {
    display: block;
    position: sticky;
    top: 0;
    background: white;
    z-index: 1;
    font-weight: var(--font-bold);
    font-size: 12px;
    line-height: 17px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    letter-spacing: 0.3px;
    color: #000515;
  }

  .table.is-ex .table-row .table-cell .dropdown {
    margin-left: 0;
  }

  .table .table-header .table-cell {
    background: #fff;
  }

  .table .table-body {
    display: block;
    height: 100%;
    background-color: #f5f5f5;
  }

  .table .table-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    min-width: 100%;
    background-color: #fff;
  }

  .table .table-row.selected .table-cell {
    background: #f2f2f280;
  }

  .table .table-row .table-cell {
    display: inline-flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    padding: 1.4rem;
    border-bottom: 1px solid #e0e0e0;
    width: 25%;
    white-space: nowrap !important;
    overflow: hidden;
    text-overflow: ellipsis;
    background-color: #fff;
  }

  /* .table .table-row .table-cell:last-child:hover {
  overflow: visible;
} */

  .table .table-row .table-cell.is-ex-long {
    min-width: 25rem !important;
  }

  .table.is-ex .table-row .table-cell:last-child {
    min-width: 28rem !important;
    overflow: unset;
  }

  .table .table-row .table-cell span {
    white-space: nowrap !important;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .table .table-row .table-cell .red-link {
    color: var(--accent-color-two) !important;
  }

  .table .table-row .table-cell.is-column {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .table.is-hoverable .table-row.is-selected .table-cell,
  .table.is-hoverable .table-row.is-active .table-cell {
    background-color: rgba(255, 248, 239, 0.6);
  }

  .table.is-hoverable .table-header .table-row:hover .table-cell {
    background-color: var(--neutral-color);
  }

  .table .table-row .table-cell:first-child {
    text-align: center;
    padding-left: 2rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    min-width: 6rem;
    width: 6rem;
  }

  .table .table-row .table-cell a:not(.dropdown-item):link,
  .table .table-row .table-cell a:not(.dropdown-item):visited {
    color: var(--text-color-primary);
  }

  .table .table-row .table-cell a:not(.dropdown-item):hover,
  .table .table-row .table-cell a:not(.dropdown-item):active {
    color: var(--primary-color);
  }

  .table .table-row .table-cell .dropdown {
    margin-left: 1.06rem;
  }

  .table .table-row .table-cell .dropdown.single {
    margin-left: 0rem;
  }

  .table .table-row .table-cell .table-text {
    margin-bottom: 0.8rem;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }

  .table .table-cell .call-missed {
    color: var(--text-color-secondary);
    font-style: italic;
  }

  .table.calls .table-cell:nth-child(1),
  .table.live-calls .table-cell:nth-child(1) {
    width: 6rem;
  }

  .table.live-calls .table-header .table-cell:last-child,
  .table.live-calls .table-cell:last-child,
  .table.calls .table-header .table-cell:last-child,
  .table.calls .table-cell:last-child {
    border-left: 0.1rem solid var(--border-color-primary);
    text-align: center;
    width: 16rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .table.live-calls .table-cell:last-child .button,
  .table.calls .table-cell:last-child .button {
    margin-right: 0;
  }

  .table .table-body .table-row.missed .table-cell,
  .table .table-body .table-row.missed:hover .table-cell,
  .table .table-body .table-row.completed .table-cell,
  .table .table-body .table-row.completed:hover .table-cell,
  .table .table-body .table-row.disabled .table-cell,
  .table .table-body .table-row.disabled:hover .table-cell {
    background: #f6f5f5;
    color: var(--text-color-secondary);
  }

  .table .table-body .table-row.due,
  .table .table-body .table-row.due:hover {
    background: #ffeded;
  }

  .table .table-row .table-cell a:hover,
  .table .table-row .table-cell a:active {
    text-decoration: underline;
  }

  .table .table-row .table-cell a,
  .table .table-row .table-cell a:hover {
    color: #000515 !important;
  }

  .table .table-row .table-cell a.import-error-link:link,
  .table .table-row .table-cell a.import-error-link:visited,
  .table .table-row .table-cell a.table-blue-link:link,
  .table .table-row .table-cell a.table-blue-link:visited {
    color: var(--background-color-dark);
  }

  .table .table-row .table-cell a.import-error-link:hover,
  .table .table-row .table-cell a.import-error-link:active,
  .table .table-row .table-cell a.table-blue-link:hover,
  .table .table-row .table-cell a.table-blue-link:active {
    color: var(--link-color-hover);
  }

  .table.campaign-dashboard-audience:not(.no-checkboxes) .table-row .table-cell:nth-child(5),
  .table.no-checkboxes.campaign-dashboard-audience .table-row .table-cell:nth-child(2) {
    width: auto;
    min-width: 10rem;
  }

  .table.delete-contacts .table-cell:first-child,
  .table.no-checkboxes .table-cell:first-child {
    width: 25%;
    min-width: 22rem;
    text-align: left;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    -ms-flex-negative: 1;
    flex-shrink: 1;
  }

  .select-audience .table .table-cell:first-child {
    width: auto;
    min-width: 18rem;
    text-align: left;
  }

  .table.for-tags .table-cell:nth-child(2) {
    width: 60%;
  }

  .table.payouts .table-cell:nth-child(1) {
    width: 30%;
    padding-left: 1.4rem;
    text-align: left;
  }

  .table.payouts .table-cell:nth-child(2) {
    width: 40%;
  }

  .table.payouts .table-cell:nth-child(3) {
    width: 30%;
    text-align: right;
  }

  .table.payouts .table-row + table-row:last-child .table-cell,
  .table.table.routing-order .table-body .table-row:last-child .table-cell {
    border-bottom: none;
  }

  .table.usage-billing .table-cell.usage-cost {
    border-left: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
    border-right: 0.1rem solid var(--border-color-primary);
    text-align: center;
  }

  .call-purposes-tab .table-cell:nth-child(2) {
    width: 24%;
  }

  .table.teams-email-pref .table-cell:nth-child(1) {
    min-width: 18rem;
    width: 18rem;
  }

  .table.teams-email-pref .table-cell:nth-child(3) {
    min-width: 12rem;
    width: 12rem;
  }

  .table.routing-order .table-row .table-cell:nth-child(2) {
    min-width: 36%;
    width: 36%;
    padding-left: 0;
  }

  .table.routing-order .table-header,
  .table.routing-order .table-header .table-row .table-cell:first-child {
    border-top-left-radius: 40px;
  }

  .table.routing-order .table-header,
  .table.routing-order .table-header .table-row .table-cell:last-child {
    border-top-right-radius: 40px;
  }

  .table.routing-order .table-body .table-row {
    cursor: grabbing !important;
  }

  .table.routing-order {
    height: fit-content;
    max-height: calc(100vh - 226px);
    overflow: unset;
  }

  .table.routing-order .table-row .table-cell:nth-child(3) {
    min-width: 26%;
    width: 26%;
  }

  .table.routing-order .table-row .table-cell:nth-child(4) {
    min-width: 20%;
    width: 20%;
  }

  .table .table-row .table-cell.short-cell {
    max-width: 13rem;
    min-width: 13rem;
    width: 13rem;
  }

  .table .media {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table-cell.has-drag-icon {
    width: 6rem !important;
    min-width: unset !important;
    padding-right: 0;
    padding-left: 2rem;
    justify-content: center;
  }

  .table .table-drag-icon {
    width: 2rem;
  }

  .table .table-contact-group,
  .table .table-icon-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table .table-contact-group .table-team-label {
    width: 2.8rem;
    height: 2.8rem;
    border-radius: 50%;
  }

  .table .table-icon-group .table-icon {
    width: 3rem;
    height: 3rem;
  }

  .table .table-icon-group .table-icon.number-group {
    margin-left: -0.4rem;
  }

  .table .table-icon-group .table-icon-desc {
    margin-left: 1rem;
    color: var(--text-color-primary);
    max-width: 24rem;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .table .table-contact-group .table-contact-avatar {
    width: 2.5rem;
    height: 2.5rem;
    font-size: 1.25rem;
  }

  .table .table-contact-group .table-contact-avatar.team {
    border-radius: 5rem;
  }

  .table .table-contact-group .table-contact-avatar.customer {
    border-radius: 5rem;
  }

  .table .table-contact-group .table-contact-name {
    margin-left: 1rem;
    color: var(--text-color-primary);
    max-width: 13rem;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .table .table-row .table-cell .table-contact-group .table-contact-name:hover {
    color: #000;
  }

  .table .table-contact-group {
    cursor: pointer;
  }

  .table .table-contact-group i {
    margin-left: 5px;
    margin-top: 3px;
    cursor: pointer;
    font-size: 1.35rem;
    visibility: hidden;
  }

  .table .table-row:hover .table-contact-group i {
    visibility: visible;
  }

  .table .table-contact-group .table-contact-name:hover {
    color: var(--primary-color);
  }

  .table .table-row .overflow-item {
    max-width: 18rem;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .table .table-row .unknown-item {
    color: var(--text-color-secondary);
    font-style: italic;
  }

  .table .table-label-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .table .table-label {
    font-size: 1.15rem;
    color: var(--text-color-secondary);
    padding: 0.3rem 1.2rem;
    background: var(--background-color-primary);
    border-radius: 5rem;
    margin: 0.4rem 0.6rem 0.4rem 0;
  }

  .table .table-label.green {
    color: var(--accent-color);
    background-color: rgb(219 241 228);
  }

  .table .table-label.red {
    color: var(--accent-color-two);
    background-color: #ffeded;
  }

  .table .table-label.orange {
    color: rgb(255, 157, 0);
    background-color: rgb(255, 247, 233);
  }

  .table .table-label.blue {
    color: var(--primary-color);
    background-color: #ebf4ff;
  }

  .table .table-label.grey {
    color: var(--background-color-dark);
    background-color: #f5f5f5;
  }

  .table .table-label.count {
    font-weight: var(--font-bold);
    height: 2.4rem;
    width: 2.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .table .table-row .table-cell.has-channel-icon {
    width: 6rem;
    max-width: 6rem;
    min-width: 6rem;
    text-align: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .table .table-channel-icon {
    width: 3.2rem;
    height: 3.2rem;
    border: 0.1rem solid transparent;
    border-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .table .table-channel-icon i {
    font-size: 1.6rem;
  }

  .table .table-channel-icon path {
    fill: var(--text-color-primary);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .table .table-channel-icon:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .table .table-channel-icon.is-disabled {
    background: #f5f5f5;
    cursor: not-allowed;
  }

  .table .table-channel-icon.is-disabled i {
    color: #00051534;
  }

  .table .table-channel-icon.is-disabled svg path {
    fill: #00051534;
  }

  .table-cell-item-flex {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    position: relative;
  }

  .table-cell-item-flex .button {
    background: transparent;
    border: none;
    cursor: pointer;
    height: 100%;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    position: absolute;
    right: 0;
    padding-right: 4rem;
  }

  .table-cell-item-flex .button.has-other-icons:focus {
    outline: none !important;
    border: 0;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .table-cell-item-flex .button.has-other-icons {
    width: calc(100% - 90px);
  }

  .custom-breadcrumbs {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .custom-breadcrumbs a {
    color: #666;
    font-weight: var(--font-regular);
    font-size: 13px;
    display: inline-block;
  }

  .custom-breadcrumbs a.active {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .custom-breadcrumbs-divider {
    display: inline-block;
    margin: 3.5px 1rem 0 1rem;
    width: 5px;
  }

  /* .table-inner-wrapper {
  position: relative;
  width: min-content;
  min-width: 100%;
  margin-right: 3rem;
} */
  /* ==== Action Bar Styles ==== */
  .actions-bar {
    position: absolute;
    bottom: 0px;
    z-index: 999;
    height: 7.4rem;
    padding: 0 3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background-color: transparent;
    left: 50%;
    -webkit-transform: translateX(-50%);
    -ms-transform: translateX(-50%);
    transform: translateX(-50%);
    width: -webkit-max-content;
    width: -moz-max-content;
    width: max-content;
  }

  .actions-bar-bg .level .button.is-rounded {
    margin-bottom: 0;
  }

  .actions-bar-bg {
    padding: 8px 16px;
    background: #f5f5f5;
    border-radius: 5px;
    -webkit-box-shadow: 0px 4px 4px rgba(50, 50, 71, 0.08);
    box-shadow: 0px 4px 4px rgba(50, 50, 71, 0.08);
    border: 2px solid #000515;
  }

  .actions-bar-bg button.button {
    height: 30px;
    font-size: 12px;
  }

  .selection {
    color: var(--text-color-secondary);
    font-size: 1.25rem;
    margin-left: 1rem;
    letter-spacing: 0;
  }

  .level-item.selection span {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .custom-tab-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: #f5f5f5;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-bottom: 1px solid #bdbdbd;
    margin-left: 3rem;
    margin-right: 3rem;
    position: sticky;
    top: -2rem;
    z-index: 2;
  }

  .custom-tab-container.rm-mg {
    margin-left: 0;
    margin-right: 0;
  }

  .custom-tab-container.top-sp {
    height: 59px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .custom-tab-container.bt-space {
    margin-bottom: 1.6rem;
  }

  .custom-tab-container .custom-tabs {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
  }

  .custom-tab-container .custom-tab-item {
    position: relative;
  }

  .custom-tab-container .custom-tab-item {
    height: 28px;
    display: block;
    margin-right: 48px;
    white-space: nowrap;
    cursor: pointer;
  }

  .custom-tab-container .custom-tab-item:last-child {
    margin-right: 0px;
  }

  .custom-tab-container .custom-tab-item a {
    font-weight: var(--font-regular);
    font-size: 13px;
    color: #999;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .custom-tab-container .custom-tab-item.active a {
    font-weight: var(--font-bold);
    color: #000515;
  }

  .custom-tab-container .custom-tab-item:last-child a {
    margin-right: 0;
  }

  .custom-tab-container .custom-tab-item::after {
    content: "";
    display: block;
    height: 2px;
    width: 2%;
    background: transparent;
    position: absolute;
    left: 0;
    bottom: -2px;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .custom-tab-container .custom-tab-item.active::after {
    width: 100%;
    background: #000515;
  }

  .custom-dropdown-el {
    position: absolute;
    right: 0;
    bottom: 0;
    height: 40px;
    width: 40px;
  }

  .custom-dropdown-el.has-btn {
    width: auto;
    width: unset;
    background: transparent !important;
  }

  .custom-dropdown-el .btn-more,
  .btn-more {
    height: 36px;
    width: 36px;
    border-radius: 4px;
    cursor: pointer;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border: none;
    background: transparent;
    -webkit-transition: all 0.2s linear;
    -o-transition: all 0.2s linear;
    transition: all 0.2s linear;
  }

  .btn-more.inbox {
    margin-top: 2px;
    height: 38px;
  }

  .custom-dropdown-el .btn-more:hover,
  .btn-more:hover {
    background: #e7e7e7;
    border-radius: 66px;
  }

  .btn-more img {
    max-width: 32px !important;
  }

  .custom-btn-filter {
    height: 30px;
    border-radius: 66px;
    border: 1px solid #e7e7e7;
    background: #e7e7e7;
    -webkit-box-shadow: none;
    box-shadow: none;
    font-family: "Atlas", sans-serif;
    font-size: 1.2rem;
    padding: 0 16px;
    cursor: pointer;
  }

  .button:focus,
  .button.is-focused {
    border-color: var(--background-color-dark);
    color: rgb(54, 54, 54);
  }

  .custom-dropdown-el input[type="checkbox"] {
    position: absolute;
    right: 1rem;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  input[type="checkbox"] {
    position: relative;
    width: 22px;
    height: 22px;
    min-width: 22px;
    min-height: 22px;
    color: #000;
    border: 1px solid #bdbdbd;
    border-radius: 6px;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    outline: 0;
    cursor: pointer;
    -webkit-transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
    -o-transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
    transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
  }

  .checkbox-wrapper input[type="checkbox"] {
    position: absolute;
    right: 1rem;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  input[type="checkbox"]::before {
    position: absolute;
    content: "";
    display: block;
    top: 2px;
    left: 7px;
    width: 6px;
    height: 13px;
    border-style: solid;
    border-color: #333;
    border-radius: 1px;
    border-width: 0 2px 2px 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
    opacity: 0;
  }

  input[type="checkbox"]:checked {
    color: #333;
    border-color: #ddd;
    background: #f2f2f2;
  }

  input[type="checkbox"]:checked::before {
    opacity: 1;
  }

  input[type="checkbox"]:checked::before ~ label::before {
    -webkit-clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  }

  /* 
.table.is-fullwidth {
  width: calc(100% - 3rem);
} */

  .react-tabs {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    position: relative;
  }

  .page-fix .react-tabs__tab-panel {
    height: 1vh;
  }

  .table-cell a.dropdown-item.is-active,
  button.dropdown-item.is-active {
    background-color: #000515;
    color: #fff;
  }

  .table .table-row .table-cell .dropdown a.dropdown-item:hover {
    text-decoration: none;
  }

  .table .table-row .table-cell .dropdown-menu {
    max-height: 180px;
    overflow: auto;
  }

  .custom-dropdown-el .dropdown-filter {
    min-width: 180px;
  }

  .table.auto-h {
    height: auto;
    min-height: 200px;
    max-height: calc(100vh - 150px);
    overflow: auto;
  }

  .table-wrapper.no-gutters {
    padding: 0;
  }

  .ext-label-margin {
    margin-bottom: 1.08rem;
  }

  .table-empty-box {
    border: 1px solid var(--border-color-primary) !important;
    border-radius: 8px;
    min-height: 250px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 2.4rem;
  }

  .table-empty-box img {
    max-width: 240px;
  }
`;
