import { Box, SvgIcon, useColorScheme } from "@mui/material";
import { useTheme } from '@mui/material/styles';

import LightLogo from './assets/polympiads-light.svg';
import DarkLogo  from './assets/polympiads-dark.svg';

export default function PolympiadsIcon () {
  const theme = useTheme();
  
  return (
    <Box
      component="img"
      src={theme.palette.mode === 'dark' ? DarkLogo : LightLogo}
      sx={{ width: 89, height: 21 }}
      alt="Polympiads Logo"
    />
  );
}
