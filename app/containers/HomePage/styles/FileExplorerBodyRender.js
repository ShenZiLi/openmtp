import { mixins } from '../../../styles/js';

export const styles = (theme) => ({
  root: {
    display: 'flex',
    flex: '1 1 auto',
    flexDirection: 'column',
    minHeight: 0,
    width: '100%',
    overflow: 'hidden',
    borderRadius: '18px !important',
    border: `1px solid ${theme.palette.glass.border}`,
    boxShadow: `inset 0 1px 0 ${theme.palette.glass.highlight}, 0 8px 24px rgba(15, 31, 62, .12)`,
    backgroundColor: theme.palette.background.paper,
    ...mixins({ theme }).noselect,
    '&:focus-within': {
      borderColor: theme.palette.secondary.main,
    },
  },
  tableWrapper: {
    flex: '1 1 auto',
    minHeight: 0,
    overflow: 'auto',
    overscrollBehavior: 'contain',
    '&:focus': {
      outline: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: -2,
    },
    '&.onHoverDropZone': {
      backgroundColor: theme.palette.fileDrop,
      boxShadow: `inset 0 0 0 2px ${theme.palette.secondary.main}`,
    },
  },
});
