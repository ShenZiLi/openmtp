import { mixins } from '../../../styles/js';

/**
 * 设置弹窗样式
 * 视觉基线跟随后应用的玻璃拟态主题：玻璃外框 + 半透明卡片分组 + 主题色控件
 */
export const styles = (theme) => {
  const isDark = theme.palette.type === `dark`;

  const cardBg = isDark
    ? `rgba(255, 255, 255, 0.055)`
    : `rgba(255, 255, 255, 0.62)`;
  const cardBorder = isDark
    ? `rgba(255, 255, 255, 0.10)`
    : `rgba(84, 115, 165, 0.20)`;
  const trackBg = isDark
    ? `rgba(255, 255, 255, 0.07)`
    : `rgba(84, 115, 165, 0.10)`;
  const thumbBg = isDark ? `rgba(255, 255, 255, 0.22)` : `#ffffff`;
  const thumbBorder = isDark
    ? `rgba(255, 255, 255, 0.22)`
    : `rgba(84, 115, 165, 0.16)`;

  const { btnPositive } = mixins({ theme });

  return {
    paper: {
      display: `flex`,
      flexDirection: `column`,
      width: `100%`,
      maxHeight: `calc(100% - 80px)`,
      padding: 0,
      overflow: `hidden`,
    },

    // ---------- 头部 ----------
    head: {
      flex: `0 0 auto`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `space-between`,
      padding: `18px 14px 8px 22px`,
    },
    heading: {
      fontSize: 17,
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: `-0.02em`,
      color: theme.palette.text.primary,
    },
    // ---------- 分段控件 ----------
    segWrap: {
      flex: `0 0 auto`,
      padding: `4px 22px 14px`,
    },
    seg: {
      display: `inline-flex`,
      alignItems: `center`,
      padding: 3,
      borderRadius: 9,
      backgroundColor: trackBg,
    },
    segBtn: {
      appearance: `none`,
      border: `1px solid transparent`,
      borderRadius: 7,
      padding: `6px 22px`,
      backgroundColor: `transparent`,
      fontFamily: `inherit`,
      fontSize: 13,
      fontWeight: 500,
      lineHeight: 1.4,
      color: theme.palette.text.secondary,
      cursor: `pointer`,
      transition: theme.transitions.create(
        [`background-color`, `color`, `border-color`],
        { duration: 160 }
      ),
      '&:hover': {
        color: theme.palette.text.primary,
      },
      '&:focus-visible': {
        outline: `2px solid ${theme.palette.secondary.main}`,
        outlineOffset: `1px`,
      },
    },
    segBtnActive: {
      backgroundColor: thumbBg,
      borderColor: thumbBorder,
      color: theme.palette.text.primary,
      fontWeight: 600,
      '&:hover': {
        color: theme.palette.text.primary,
      },
    },

    // ---------- 内容区 ----------
    body: {
      flex: `1 1 auto`,
      minHeight: 0,
      overflowY: `auto`,
      overflowX: `hidden`,
      padding: `0 22px 18px`,
      '&::-webkit-scrollbar': {
        width: 9,
      },
      '&::-webkit-scrollbar-thumb': {
        borderRadius: 5,
        border: `2px solid transparent`,
        backgroundClip: `padding-box`,
        backgroundColor: isDark
          ? `rgba(255,255,255,0.18)`
          : `rgba(29, 64, 122, 0.18)`,
      },
    },

    // ---------- 分组 ----------
    groupLabel: {
      padding: `0 4px`,
      margin: `18px 0 7px`,
      fontSize: 11.5,
      fontWeight: 600,
      letterSpacing: `0.02em`,
      color: theme.palette.text.secondary,
      '&:first-child': {
        marginTop: 4,
      },
    },
    card: {
      backgroundColor: cardBg,
      border: `1px solid ${cardBorder}`,
      borderRadius: 10,
      overflow: `hidden`,
    },

    // ---------- 外观选项 ----------
    optGrid: {
      display: `grid`,
      gridTemplateColumns: `repeat(3, 1fr)`,
      gap: `10px`,
      padding: 14,
    },
    opt: {
      position: `relative`,
      display: `flex`,
      flexDirection: `column`,
      alignItems: `center`,
      gap: 8,
      padding: `10px 8px 9px`,
      borderRadius: 9,
      border: `1px solid ${cardBorder}`,
      backgroundColor: `transparent`,
      fontFamily: `inherit`,
      cursor: `pointer`,
      transition: theme.transitions.create(
        [`border-color`, `background-color`],
        { duration: 160 }
      ),
      '&:hover': {
        borderColor: isDark
          ? `rgba(255, 255, 255, 0.22)`
          : `rgba(84, 115, 165, 0.38)`,
        backgroundColor: theme.palette.action.hover,
      },
      '&:focus-visible': {
        outline: `2px solid ${theme.palette.secondary.main}`,
        outlineOffset: `2px`,
      },
    },
    optActive: {
      borderColor: theme.palette.secondary.main,
      borderWidth: 2,
      padding: `9px 7px 8px`,
      backgroundColor: isDark
        ? `rgba(166, 199, 255, 0.10)`
        : `rgba(35, 85, 181, 0.05)`,
    },
    optThumb: {
      display: `block`,
      lineHeight: 0,
    },
    optLabel: {
      fontSize: 12.5,
      fontWeight: 500,
      color: theme.palette.text.primary,
    },
    optCheck: {
      position: `absolute`,
      top: 6,
      right: 6,
      display: `none`,
      alignItems: `center`,
      justifyContent: `center`,
      width: 16,
      height: 16,
      borderRadius: `50%`,
      fontSize: 10,
      lineHeight: 1,
      color: theme.palette.secondary.contrastText,
      backgroundColor: theme.palette.secondary.main,
    },
    optCheckVisible: {
      display: `flex`,
    },

    // ---------- 行内并排控件 ----------
    mini: {
      display: `flex`,
      alignItems: `center`,
      flex: `none`,
      gap: `7px`,
    },
    miniLabel: {
      fontSize: 12.5,
      lineHeight: 1.4,
      color: theme.palette.text.secondary,
      whiteSpace: `nowrap`,
    },

    // ---------- 首次安装提示 ----------
    tip: {
      margin: `0 0 12px`,
      padding: `10px 14px`,
      borderRadius: 8,
      backgroundColor: isDark
        ? `rgba(255, 255, 255, 0.05)`
        : `rgba(84, 115, 165, 0.07)`,
      color: theme.palette.text.secondary,
      fontSize: 12,
      lineHeight: 1.7,
    },

    // ---------- 底部 ----------
    foot: {
      flex: `0 0 auto`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `flex-end`,
      height: 60,
      padding: `0 18px`,
      borderTop: `1px solid ${
        isDark ? `rgba(255,255,255,0.09)` : `rgba(84,115,165,0.16)`
      }`,
    },
    btnPrimary: {
      ...btnPositive,
      height: 32,
      minWidth: 0,
      padding: `0 20px`,
      borderRadius: 8,
      fontSize: 13,
      fontWeight: 500,
      textTransform: `none`,
      boxShadow: `none`,
      '&:hover': {
        ...btnPositive[`&:hover`],
        boxShadow: `none`,
      },
      '&:active': {
        ...btnPositive[`&:active`],
        boxShadow: `none`,
      },
    },

    a: {
      fontWeight: `bold`,
    },
  };
};
