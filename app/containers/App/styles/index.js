import { variables, mixins } from '../../../styles/js';
import { commonThemes } from '../../../styles/js/mixins';

// Styles for App/index.jsx component
export const styles = (theme) => {
  return {
    root: {},
    noProfileError: {
      textAlign: `center`,
      ...mixins({ theme }).center,
      ...mixins({ theme }).absoluteCenter,
    },
  };
};

export const getColorPalette = () => {
  const lightPrimaryColor = '#f9fbff';
  const lightSecondaryColor = '#2355b5';

  const darkPrimaryColor = '#192335';
  const darkSecondaryColor = '#a6c7ff';

  const snackbarError = '#b4233e';

  return {
    get light() {
      return {
        primary: {
          main: lightPrimaryColor,
          contrastText: '#000',
        },
        secondary: {
          main: lightSecondaryColor,
          light: '#194695',
          contrastText: '#fff',
        },
        background: {
          default: '#e4edfc',
          paper: lightPrimaryColor,
        },
        text: { primary: '#18243a', secondary: '#465775' },
        action: {
          hover: 'rgba(39, 91, 178, .09)',
          selected: 'rgba(39, 91, 178, .16)',
        },
        glass: {
          canvas:
            'radial-gradient(ellipse at 12% 0%, #fff 0%, transparent 55%), radial-gradient(ellipse at 92% 12%, #b4ccfa 0%, transparent 55%), linear-gradient(145deg, #e6f1ff, #d9e6fa 55%, #eee8fd)',
          tint: 'linear-gradient(155deg, rgba(255,255,255,.85), rgba(223,236,255,.62))',
          solid: '#edf4ff',
          border: 'rgba(84,115,165,.28)',
          highlight: 'rgba(255,255,255,.98)',
          shadow:
            '0 12px 36px rgba(29,64,122,.17), 0 2px 5px rgba(29,64,122,.12)',
          control: 'rgba(255,255,255,.52)',
        },
        snackbar: {
          error: snackbarError,
        },
        btnTextColor: '#fff',
        fileColor: '#000',
        tableHeaderFooterBgColor: `#eef4ff`,
        lightText1Color: '#465775',
        fileExplorerThinLineDividerColor: `rgba(0, 0, 0, 0.12)`,
        fileDrop: `rgba(72, 139, 255, 0.19)`,
        disabledBgColor: `#f3f3f3`,
        nativeSystemColor: `#ececec`,
        contrastPrimaryMainColor: darkPrimaryColor,
      };
    },
    get dark() {
      return {
        primary: {
          main: darkPrimaryColor,
          contrastText: '#fff',
        },
        secondary: {
          main: darkSecondaryColor,
          light: '#c0d7ff',
          contrastText: '#101827',
        },
        background: {
          default: '#101827',
          paper: darkPrimaryColor,
        },
        text: {
          primary: '#eff5ff',
          secondary: '#b8c7df',
          disabled: 'rgba(255, 255, 255, 0.4)',
        },
        snackbar: {
          error: '#ff9bad',
        },
        action: {
          active: 'rgba(255, 255, 255, 0.65)',
          hover: 'rgba(151, 192, 255, .12)',
          selected: 'rgba(151, 192, 255, .23)',
          disabled: 'rgba(255, 255, 255, 0.3)',
          disabledBackground: 'rgba(255, 255, 255, 0.12)',
        },
        glass: {
          canvas:
            'radial-gradient(ellipse at 14% 0%, #364e78 0%, transparent 55%), radial-gradient(ellipse at 92% 12%, #273f69 0%, transparent 51%), linear-gradient(145deg, #131e32, #101827 65%, #24243e)',
          tint: 'linear-gradient(155deg, rgba(55,75,108,.86), rgba(31,44,68,.77))',
          solid: '#263751',
          border: 'rgba(166,199,255,.31)',
          highlight: 'rgba(223,237,255,.36)',
          shadow: '0 14px 38px rgba(0,0,0,.43), 0 2px 6px rgba(0,0,0,.24)',
          control: 'rgba(196,217,255,.11)',
        },
        divider: `rgba(255, 255, 255, 0.12)`,
        btnTextColor: '#101827',
        fileColor: '#d5d5d5',
        tableHeaderFooterBgColor: `#24324a`,
        lightText1Color: '#b8c7df',
        fileExplorerThinLineDividerColor: `rgba(255, 255, 255, .12)`,
        fileDrop: `rgba(72, 139, 255, 0.19)`,
        disabledBgColor: `rgba(255, 255, 255, 0.15)`,
        nativeSystemColor: `#323232`,
        contrastPrimaryMainColor: lightPrimaryColor,
      };
    },
  };
};

export const getCurrentThemePalette = (appThemeMode) => {
  return getColorPalette()[appThemeMode];
};

export const getGlassSurface = (palette) => ({
  backgroundColor: palette.glass.solid,
  border: `1px solid ${palette.glass.border}`,
  boxShadow: `inset 0 1px 0 ${palette.glass.highlight}, ${palette.glass.shadow}`,
  '@supports (backdrop-filter: blur(1px))': {
    backgroundImage: 'var(--app-glass-tint)',
    backdropFilter: 'var(--app-glass-blur)',
    backgroundColor: 'var(--app-glass-base, transparent)',
  },
  '@media (prefers-reduced-transparency: reduce)': {
    backgroundColor: palette.glass.solid,
  },
});

export const materialUiTheme = ({ ...args }) => {
  const { appThemeMode, reduceTransparency } = args;

  const palette = getCurrentThemePalette(appThemeMode);
  const glassSurface = getGlassSurface(palette);

  return {
    palette: {
      ...palette,
      type: appThemeMode,
    },
    typography: {
      useNextVariants: true,
      fontSize: variables().sizes.regularFontSize,
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"PingFang SC"',
        'Roboto',
        '"Segoe UI"',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
    },

    transitions: {
      duration: { enteringScreen: 200, leavingScreen: 150 },
    },
    overrides: {
      MuiButtonBase: {
        root: {
          '&.Mui-focusVisible': {
            outline: `2px solid ${palette.secondary.main}`,
            outlineOffset: -2,
          },
        },
      },
      MuiDialog: {
        '@keyframes glassEnter': {
          from: { opacity: 0, transform: 'translateY(7px) scale(.98)' },
          to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
        paper: {
          ...glassSurface,
          borderRadius: 25,
          maxHeight: 'calc(100% - 48px)',
          animation: '$glassEnter 200ms cubic-bezier(.2,.8,.2,1) both',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        },
      },
      MuiDialogTitle: {
        root: { padding: '22px 24px 14px' },
      },
      MuiPopover: {
        paper: { ...glassSurface, borderRadius: 16 },
      },
      MuiDrawer: {
        paper: { ...glassSurface, color: palette.text.primary },
      },
      MuiTooltip: {
        tooltip: {
          borderRadius: 8,
          backgroundColor: palette.glass.solid,
          color: palette.text.primary,
          border: `1px solid ${palette.glass.border}`,
          fontSize: 12,
        },
      },
      MuiSnackbarContent: {
        root: {
          ...glassSurface,
          borderRadius: 14,
          color: palette.text.primary,
        },
      },
      MuiCssBaseline: {
        '@global': {
          body: {
            backgroundColor: palette.background.default,
            backgroundImage: palette.glass.canvas,
            backgroundAttachment: 'fixed',
          },
          '@media (prefers-reduced-motion: reduce)': {
            '.MuiDialog-container, .MuiDrawer-paper, .MuiBackdrop-root, .MuiPopover-paper, .MuiSnackbar-root':
              {
                transitionDuration: '0ms !important',
                animationDuration: '0ms !important',
              },
          },
          html: {
            colorScheme: appThemeMode,
            '--app-bg-color': palette.background.default,
            '--app-glass-tint': palette.glass.tint,
            '--app-glass-blur': 'blur(22px) saturate(143%)',
            '--app-motion-fast': '120ms',
            '@media (prefers-reduced-motion: reduce)': {
              '--app-motion-fast': '0ms',
            },
            '@media (prefers-reduced-transparency: reduce)': {
              '--app-glass-tint': 'none',
              '--app-glass-blur': 'none',
            },
            ...(reduceTransparency && {
              '--app-glass-base': palette.glass.solid,
              '--app-glass-tint': 'none',
              '--app-glass-blur': 'none',
            }),
            '--app-secondary-main-color': palette.secondary.main,
            '--app-native-system-color': palette.nativeSystemColor,
            '--app-scrollbar-thumb': palette.text.secondary,
            ...commonThemes.noselect,
          },
        },
      },
    },
  };
};
