export interface HomepageEssential {
  label: string;
  title: string;
  href: string;
}

export const homepageEssentials: HomepageEssential[] = [
  {
    label: 'Entry',
    title: 'Visa and transit rules',
    href: '/practical/240-hour-visa-free-transit/',
  },
  {
    label: 'Payments',
    title: 'Alipay and WeChat Pay',
    href: '/practical/alipay-wechat-pay-foreigners/',
  },
  {
    label: 'Internet',
    title: 'eSIM and connectivity',
    href: '/practical/esim-connectivity/',
  },
  {
    label: 'Arrival',
    title: 'Airport to the city',
    href: '/practical/chongqing-airport-to-city/',
  },
  {
    label: 'Tickets',
    title: 'Book timed entry',
    href: '/practical/ticket-booking-wechat-mini-programs/',
  },
];
