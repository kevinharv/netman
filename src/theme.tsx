<<<<<<< HEAD
export const theme = {
  className: "dark",
};
=======
import { createTheme } from "@mui/material";
import type { ThemeOptions } from '@mui/material/styles';

export const themeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: '#273531',
    },
    secondary: {
      main: '#739E82',
    },
    text: {
      primary: "#D1D1D1",
      secondary: "#D1D1D1",
    }
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: 'Raleway',
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 600,
    fontWeightBold: 900,
  },
};

export const theme = createTheme(themeOptions);
>>>>>>> 19e5973 (feat: revert to MUI; start themeing)
