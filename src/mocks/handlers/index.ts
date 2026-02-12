import { ordersHandlers } from './orders';
import { samplesHandlers } from './samples';
import { resultsHandlers } from './results';
import { reportsHandlers } from './reports';
import { testsHandlers } from './tests';
import { dashboardHandlers } from './dashboard';
import { auditHandlers } from './audit';

export const handlers = [
  ...ordersHandlers,
  ...samplesHandlers,
  ...resultsHandlers,
  ...reportsHandlers,
  ...testsHandlers,
  ...dashboardHandlers,
  ...auditHandlers,
];
