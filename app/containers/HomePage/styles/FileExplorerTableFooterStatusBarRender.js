export const styles = (theme) => ({
  root: {
    padding: '6px 10px',
    width: '100%',
    background: theme.palette.tableHeaderFooterBgColor,
    minHeight: 30,
    borderTop: `1px solid ${theme.palette.glass.border}`,
    textAlign: 'center',
  },

  deviceTypeWrapper: {
    fontWeight: '500',
    color: theme.palette.secondary.main,
    marginLeft: 5,
    fontSize: 12,
    textTransform: 'capitalize',

    [`& span`]: {
      color: theme.palette.contrastPrimaryMainColor,
      fontWeight: '600',
      fontSize: 13,
    },
  },

  bodyWrapper: {
    fontWeight: '500',
    color: theme.palette.lightText1Color,
  },
});
