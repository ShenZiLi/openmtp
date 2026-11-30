import Switch from '@material-ui/core/Switch';
import { withStyles } from '@material-ui/core/styles';

/**
 * 设置页专用开关
 * 42x25 胶囊，圆点 21px；激活色跟随主题 secondary.main，
 * 关闭态与滑块颜色随 light/dark 主题自动切换
 */
const styles = (theme) => {
  const isDark = theme.palette.type === 'dark';

  return {
    root: {
      width: 42,
      height: 25,
      padding: 0,
      overflow: `visible`,
    },
    switchBase: {
      padding: 2,
      color: theme.palette.background.paper,
      transition: theme.transitions.create([`transform`], {
        duration: 220,
        easing: `cubic-bezier(.32,.72,.28,1)`,
      }),
      '&$checked': {
        transform: `translateX(17px)`,
        color: theme.palette.background.paper,
        '& + $track': {
          backgroundColor: theme.palette.secondary.main,
          opacity: 1,
        },
      },
      '&$focusVisible $thumb': {
        color: theme.palette.secondary.main,
        border: `6px solid ${theme.palette.background.paper}`,
      },
    },
    thumb: {
      width: 21,
      height: 21,
      boxShadow: `none`,
    },
    track: {
      borderRadius: 99,
      backgroundColor: isDark
        ? `rgba(255, 255, 255, 0.20)`
        : `rgba(84, 115, 165, 0.26)`,
      opacity: 1,
      transition: theme.transitions.create([`background-color`], {
        duration: 220,
      }),
    },
    checked: {},
    focusVisible: {},
    disabled: {
      opacity: `0.45 !important`,
    },
  };
};

const SettingsSwitch = withStyles(styles, { name: `SettingsSwitch` })(Switch);

export default SettingsSwitch;
