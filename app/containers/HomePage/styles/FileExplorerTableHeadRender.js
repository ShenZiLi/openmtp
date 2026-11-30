export const styles = (theme) => ({
  tableHeadCell: {
    borderBottom: `1px solid ${theme.palette.glass.border}`,
    fontWeight: 600,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.tableHeaderFooterBgColor,
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
});
