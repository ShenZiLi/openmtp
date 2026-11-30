import { mixins } from '../../../styles/js';

export const styles = (theme) => {
  return {
    root: {
      width: `100%`,
      height: 37,
      padding: '0 84px',
      borderBottom: `1px solid ${theme.palette.glass.border}`,
      backgroundImage: 'var(--app-glass-tint)',
      textAlign: 'center',
      ...mixins({ theme }).appDragEnable,
      ...mixins({ theme }).center,
    },
    deviceInfo: {
      ...mixins({ theme }).center,
      width: `100%`,
      textAlign: 'center',
      color: theme.palette.lightText1Color,
      fontWeight: 600,
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      fontSize: '12px',
    },
    deviceModel: {
      textTransform: 'capitalize',
    },
  };
};
