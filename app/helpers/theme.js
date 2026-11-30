import { nativeTheme } from 'electron';
import { APP_THEME_MODE_TYPE } from '../enums';
import { undefinedOrNull } from '../utils/funcs';
import { getAppThemeModeSetting } from './settings';
import { getRemoteWindow } from './remoteWindowHelpers';

const remote = getRemoteWindow();

export const getNativeTheme = () => remote?.nativeTheme ?? nativeTheme;

// [appThemeModeSettings] is optional
// if [appThemeModeSettings] is not provided then fetch the theme value from the settings
export const getAppThemeMode = (appThemeModeSettings) => {
  // compatible with both renderer and main process
  const { shouldUseDarkColors } = getNativeTheme() ?? {};

  let _appThemeModeSettings = appThemeModeSettings;

  if (undefinedOrNull(_appThemeModeSettings)) {
    _appThemeModeSettings = getAppThemeModeSetting();
  }

  switch (_appThemeModeSettings) {
    case APP_THEME_MODE_TYPE.dark:
      return _appThemeModeSettings;

    case APP_THEME_MODE_TYPE.light:
      return _appThemeModeSettings;

    default:
      if (shouldUseDarkColors) {
        return APP_THEME_MODE_TYPE.dark;
      }

      return APP_THEME_MODE_TYPE.light;
  }
};

export const getContrastingTheme = (appThemeMode) => {
  if (appThemeMode === APP_THEME_MODE_TYPE.dark) {
    return APP_THEME_MODE_TYPE.light;
  }

  return APP_THEME_MODE_TYPE.dark;
};
