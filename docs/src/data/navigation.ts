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
    label: 'Bloques',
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
    label: 'Plantillas',
    items: [
      { label: 'Galería', href: '/templates' },
    ],
  },
];
