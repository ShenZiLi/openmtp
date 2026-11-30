import { mixins } from '../../../styles/js';

export const styles = (theme) => {
  return {
    root: {
      width: `100%`,
    },

    rootBreadcrumbs: {
      width: `100%`,
    },

    breadcrumb: {
      padding: '7px 12px',
      backgroundColor: theme.palette.background.paper,
      display: 'flex',
      alignItems: 'center',
      ...mixins({ theme }).resetUl,
    },

    breadcrumbLi: {
      display: 'inline-block',
      padding: '0 2px',
      overflow: 'hidden',
      fontSize: 13,
      maxWidth: 104,
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
    },

    breadcrumbLiA: {
      cursor: `pointer`,
      color: theme.palette.secondary.main,
      textDecoration: 'none',
      [`&.bold`]: {
        fontWeight: `bold`,
      },
    },
    breadcrumbSeperator: {
      fontSize: 18,
    },
  };
};
