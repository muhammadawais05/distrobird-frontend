export const routingModes = [
  {
    value: "longest_idle",
    label: "Longest Idle",
    permissionKey: "longest_idle_sms_routing_allowed"
  },
  {
    value: "fixed_order",
    label: "Fixed Order",
    permissionKey: "fixed_order_sms_routing_allowed"
  },
  {
    value: "round_robin",
    label: "Round Robin",
    permissionKey: "round_robin_sms_routing_allowed"
  },
  {
    value: "simultaneous",
    label: "Simultaneous",
    toolTip: "SMS is automatically assigned to team member who responds first"
  }
];

export const PERIODS = [
  { title: "Normal office hours", key: "within_office_hours", className: "grid-area-one" },
  { title: "Outside office hours", key: "outside_office_hours", className: "grid-area-two" }
];
