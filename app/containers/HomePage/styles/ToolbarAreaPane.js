import { mixins } from '../../../styles/js';
import { getGlassSurface } from '../../App/styles';

export const styles = (theme) => ({
  root: {
    position: 'relative',
    minWidth: 0,
    padding: '10px 0 8px',
    ...mixins({ theme }).appDragEnable,
  },
  appBar: {
    background: 'transparent !important',
    color: theme.palette.text.primary,
  },
  toolbar: {
    minHeight: '0 !important',
    gap: '6px',
    alignItems: 'center',
    '& button': {
      width: 40,
      height: 40,
      padding: 0,
      color: theme.palette.text.primary,
      transition:
        'transform var(--app-motion-fast) cubic-bezier(.2,.8,.2,1), background-color var(--app-motion-fast) ease',
      '&:hover': { backgroundColor: theme.palette.glass.control },
      '&:active': { transform: 'scale(.93)' },
      '@media (prefers-reduced-motion: reduce)': {
        '&:active': { transform: 'none' },
      },
    },
  },
  toolbarInnerWrapper: {
    ...getGlassSurface(theme.palette),
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    padding: '3px 5px',
    borderRadius: 27,
  },
  navBtns: {
    display: 'flex',
  },
  noAppDrag: {
    ...mixins({ theme }).appDragDisable,
  },
  navBtnIcons: {
    height: 17,
    width: '17px !important',
    ...mixins({ theme }).noDrag,
    ...mixins({ theme }).noselect,
  },
  navBtnImages: { height: 21, width: 21 },
  imageBtn: {
    backgroundColor: theme.palette.glass.control,
  },
  disabledNavBtns: {
    opacity: 0.42,
  },
  invertedNavBtns: {
    backgroundColor: theme.palette.action.selected,
  },
  focussedFileExplorer: {
    alignSelf: 'center',
    width: 30,
    height: 3,
    marginTop: -3,
    marginBottom: 4,
    borderRadius: 3,
    backgroundColor: theme.palette.secondary.main,
    pointerEvents: 'none',
  },
  loading: {
    position: 'absolute',
    bottom: 1,
    left: 12,
    right: 12,
    height: '2px !important',
    borderRadius: 3,
    pointerEvents: 'none',
    '@media (prefers-reduced-motion: reduce)': {
      '& .MuiLinearProgress-bar': { animation: 'none', width: '100%' },
    },
  },
});
