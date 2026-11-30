/** Global ProWorker pricing — workers */

export const GLOBAL_MONTHLY_PRICE = 7;
export const GLOBAL_YEARLY_PRICE = 50;
export const GLOBAL_YEARLY_MONTHLY_EQUIV = Math.round((GLOBAL_YEARLY_PRICE / 12) * 100) / 100;
export const GLOBAL_YEARLY_SAVE = GLOBAL_MONTHLY_PRICE * 12 - GLOBAL_YEARLY_PRICE;

const PLAN_FEATURES = [
  'Worker profile with your full work history',
  'Post finished jobs with photos, video and price',
  'Clients call you directly from your post',
  'No lead fees, no commission',
];

export const GLOBAL_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: GLOBAL_MONTHLY_PRICE,
    period: 'month',
    blurb: 'Flexible. Cancel anytime.',
    features: PLAN_FEATURES,
    highlight: false,
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: GLOBAL_YEARLY_PRICE,
    period: 'year',
    blurb: `About $${GLOBAL_YEARLY_MONTHLY_EQUIV}/month. Save $${GLOBAL_YEARLY_SAVE} a year.`,
    features: PLAN_FEATURES,
    highlight: true,
  },
];

export const GLOBAL_TRADES = [
  'Plumber',
  'Electrician',
  'Carpenter',
  'Painter',
  'Roofer',
  'HVAC technician',
  'Mechanic',
  'Cleaner',
  'Landscaper',
  'Handyman',
  'Welder',
  'Mason',
];

export const GLOBAL_PERKS = [
  {
    title: 'Post finished work',
    body: 'Share each completed job with photos or video and the price you charged.',
  },
  {
    title: 'Clients see work and price',
    body: 'They compare your results and rates before they ever pick up the phone.',
  },
  {
    title: 'Call or browse more',
    body: 'Clients call you for the same job or scroll your past work to judge your quality.',
  },
];
