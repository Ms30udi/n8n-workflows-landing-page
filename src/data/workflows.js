import marketing from "./workflows.marketing.json";
import sales from "./workflows.sales.json";
import support from "./workflows.support.json";
import ai from "./workflows.ai.json";
import ecommerce from "./workflows.ecommerce.json";
import productivity from "./workflows.productivity.json";
import finance from "./workflows.finance.json";
import developer from "./workflows.developer.json";

export const workflows = [
  ...marketing,
  ...sales,
  ...support,
  ...ai,
  ...ecommerce,
  ...productivity,
  ...finance,
  ...developer
];
