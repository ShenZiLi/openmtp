import { tableCellFileExplorerTableRowsRender } from './FileExplorerTableBodyListRender';

export const styles = (theme) => ({
  emptyTableRowWrapper: {},
  tableCell: tableCellFileExplorerTableRowsRender,
  noMtpHint: {
    display: `flex`,
    alignItems: `center`,
    justifyContent: `center`,
    width: `100%`,
    height: `100%`,
    minHeight: `calc(100vh - 200px)`,
    fontSize: 14,
    fontWeight: 500,
    color: theme.palette.text.secondary,
  },
});
