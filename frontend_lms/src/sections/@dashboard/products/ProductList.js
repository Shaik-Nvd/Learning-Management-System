import PropTypes from 'prop-types';
// @mui
import { Grid } from '@mui/material';
import ShopProductCard from './ProductCard';

// ----------------------------------------------------------------------

ProductList.propTypes = {
  courses: PropTypes.array.isRequired,
};
export default function ProductList({ courses, ...other }) {
  return (<>
{console.log("courses", courses)}

    <Grid container spacing={3} {...other}>
      {courses.map((product) => (
        <Grid key={product.id} item xs={12} sm={6} md={3}>
          <ShopProductCard product={product} />
        </Grid>
      ))}
    </Grid>
    </>);
}
