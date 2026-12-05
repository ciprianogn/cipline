export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navigation: NavGroup[] = [
  {
    label: 'Empezar',
    items: [
      { label: 'Introducción', href: '/' },
      { label: 'Instalación', href: '/getting-started' },
      { label: 'Tokens', href: '/tokens' },
    ],
  },
  {
    label: 'Acciones',
    items: [
      { label: 'Button', href: '/components/button' },
      { label: 'Icon Button', href: '/components/icon-button' },
      { label: 'Badge', href: '/components/badge' },
      { label: 'Avatar', href: '/components/avatar' },
    ],
  },
  {
    label: 'Formularios',
    items: [
      { label: 'Input', href: '/components/input' },
      { label: 'Textarea', href: '/components/textarea' },
      { label: 'Select', href: '/components/select' },
      { label: 'Switch', href: '/components/switch' },
      { label: 'Checkbox', href: '/components/checkbox' },
      { label: 'Radio', href: '/components/radio' },
    ],
  },
  {
    label: 'Navegación',
    items: [
      { label: 'Navbar', href: '/components/navbar' },
      { label: 'Tabs', href: '/components/tabs' },
      { label: 'Breadcrumbs', href: '/components/breadcrumbs' },
      { label: 'Pagination', href: '/components/pagination' },
      { label: 'Sidebar', href: '/components/sidebar' },
    ],
  },
  {
    label: 'Overlays',
    items: [
      { label: 'Modal', href: '/components/modal' },
      { label: 'Drawer', href: '/components/drawer' },
      { label: 'Bottom Sheet', href: '/components/sheet' },
      { label: 'Dropdown', href: '/components/dropdown' },
      { label: 'Tooltip', href: '/components/tooltip' },
      { label: 'Popover', href: '/components/popover' },
    ],
  },
  {
    label: 'Data Display',
    items: [
      { label: 'Card', href: '/components/card' },
      { label: 'Table', href: '/components/table' },
      { label: 'Accordion', href: '/components/accordion' },
      { label: 'Stat', href: '/components/stat' },
      { label: 'Timeline', href: '/components/timeline' },
    ],
  },
  {
    label: 'Feedback',
    items: [
      { label: 'Alert', href: '/components/alert' },
      { label: 'Toast', href: '/components/toast' },
      { label: 'Skeleton', href: '/components/skeleton' },
      { label: 'Progress', href: '/components/progress' },
      { label: 'Spinner', href: '/components/spinner' },
      { label: 'Empty State', href: '/components/empty-state' },
    ],
  },
  {
    label: 'Bloques · Marketing',
    items: [
      { label: 'Hero Sections', href: '/blocks/hero' },
      { label: 'Navbars', href: '/blocks/navbars' },
      { label: 'Bento Grids', href: '/blocks/bento' },
      { label: 'Pricing', href: '/blocks/pricing' },
      { label: 'Dashboards', href: '/blocks/dashboards' },
      { label: 'Auth & Forms', href: '/blocks/auth' },
    ],
  },
  {
    label: 'Bloques · App',
    items: [
      { label: 'Goal Ring Hero', href: '/blocks/app/goal-ring-hero' },
      { label: 'Metric Tiles', href: '/blocks/app/metric-tiles-row' },
      { label: 'Metric Rows', href: '/blocks/app/metric-rows-bars' },
      { label: 'Trend Chart', href: '/blocks/app/trend-chart-card' },
      { label: 'Compare Bars', href: '/blocks/app/compare-bars' },
      { label: 'Date Strip', href: '/blocks/app/week-date-strip' },
      { label: 'Day Timeline', href: '/blocks/app/day-timeline' },
      { label: 'Calendar List', href: '/blocks/app/month-calendar-list' },
      { label: 'Slot Picker', href: '/blocks/app/slot-picker-grouped' },
      { label: 'Discover Header', href: '/blocks/app/discover-header' },
      { label: 'Item Card Media', href: '/blocks/app/item-card-media' },
      { label: 'Item Carousel', href: '/blocks/app/item-card-media-carousel' },
      { label: 'Detail Hero Sheet', href: '/blocks/app/detail-hero-sheet' },
      { label: 'Sticky CTA', href: '/blocks/app/sticky-cta' },
      { label: 'Host Row Follow', href: '/blocks/app/host-row-follow' },
      { label: 'Status History', href: '/blocks/app/status-history-list' },
      { label: 'Map Search Card', href: '/blocks/app/map-search-card' },
      { label: 'People Picker', href: '/blocks/app/people-picker' },
      { label: 'Order Summary', href: '/blocks/app/order-summary' },
    ],
  },
  {
    label: 'Plantillas',
    items: [
      { label: 'Galería', href: '/templates' },
      { label: 'T1 · Home', href: '/templates/t01-mobile-home' },
      { label: 'T2 · Discover', href: '/templates/t02-mobile-discover' },
      { label: 'T3 · Detail', href: '/templates/t03-mobile-detail' },
      { label: 'T4 · Booking', href: '/templates/t04-mobile-booking' },
      { label: 'T5 · Profile', href: '/templates/t05-mobile-profile' },
      { label: 'T6 · Feed', href: '/templates/t06-mobile-feed' },
      { label: 'T7 · Stats', href: '/templates/t07-mobile-stats' },
      { label: 'T8 · Map', href: '/templates/t08-mobile-map' },
      { label: 'T9 · Social', href: '/templates/t09-mobile-social' },
      { label: 'T10 · Settings', href: '/templates/t10-mobile-settings' },
      { label: 'T11 · Notifications', href: '/templates/t11-mobile-notifications' },
      { label: 'T12 · Dashboard', href: '/templates/t12-desktop-dashboard' },
      { label: 'T13 · Listing', href: '/templates/t13-desktop-listing' },
      { label: 'T14 · Analytics', href: '/templates/t14-desktop-analytics' },
      { label: 'T15 · CRM', href: '/templates/t15-desktop-crm' },
      { label: 'T16 · Calendar', href: '/templates/t16-desktop-calendar' },
      { label: 'T17 · Settings', href: '/templates/t17-desktop-settings' },
      { label: 'T18 · Docs', href: '/templates/t18-desktop-docs' },
      { label: 'T19 · Landing', href: '/templates/t19-desktop-landing' },
      { label: 'T20 · Onboarding', href: '/templates/t20-onboarding' },
      { label: 'T21 · Auth', href: '/templates/t21-auth' },
      { label: 'T22 · Checkout', href: '/templates/t22-checkout' },
    ],
  },
];
