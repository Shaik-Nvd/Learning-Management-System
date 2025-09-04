import PropTypes from 'prop-types';

// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import AdapterDateFns from '@mui/lab/AdapterDateFns'
// import { LocalizationProvider as MuiLocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {LocalizationProvider as MuiLocalizationProvider} from '@mui/lab';
import { useLocales } from './use-locales';

// ----------------------------------------------------------------------

export default function LocalizationProvider({ children }) {
  const { currentLang } = useLocales();

  return (
    <MuiLocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={currentLang.adapterLocale}>
      {children}
    </MuiLocalizationProvider>
  );
}

LocalizationProvider.propTypes = {
  children: PropTypes.node,
};
