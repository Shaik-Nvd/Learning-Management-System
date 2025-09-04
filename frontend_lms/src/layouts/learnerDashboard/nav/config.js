// component
import SvgColor from '../../../components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />;

const navConfig = [
  {
    title: 'dashboard',
    path: '/learnerpage/app',
    icon: icon('ic_analytics'),
  },
  {
    title: 'Attendance',
    path: '/learnerpage/attendance',
    icon: icon('ic_user'),
  },
  {
    title: 'My Courses ',
    path: '/learnerpage/joinCourse',
    icon: icon('ic_cart'),
  },
  {
    title: 'My Progress',
    path: '/learnerpage/blog',
    icon: icon('ic_blog'),
  },
  // {
  //   title: 'login',
  //   path: '/login',
  //   icon: icon('ic_lock'),
  // },
  // {
  //   title: 'Not found',
  //   path: '/404',
  //   icon: icon('ic_disabled'),
  // },
];

export default navConfig;
