// component
import SvgColor from '../../../components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />;

const navConfig = [
  {
    title: 'dashboard',
    path: '/subhost/app',
    icon: icon('ic_analytics'),
  },
  // {
  //   title: 'Manage Users/Learners',
  //   path: '/subhost/user',
  //   icon: icon('ic_user'),
  // },
  {
    title: 'courses',
    path: '/subhost/courses',
    icon: icon('ic_cart'),
  },
  // {
  //   title: 'Learners',
  //   path: '/subhost/blog',
  //   icon: icon('ic_user'),
  // }, 
  {
    title: 'Learners',
    path: '/subhost/learners',
    icon: icon('ic_user'),
  },
  {
    title: 'Monitoring and Attendance',
    path: '/subhost/monitoring',
    icon: icon('ic_lock'),
  },
  // {
  //   title: 'Not found',
  //   path: '/404',
  //   icon: icon('ic_disabled'),
  // },
];

export default navConfig;
