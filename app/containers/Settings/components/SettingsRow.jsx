import React, { PureComponent } from 'react';
import classNames from 'classnames';
import { withStyles } from '@material-ui/core/styles';

/**
 * 设置项行
 * 左：标题 + 可选说明；右：控件（开关 / 单选点 / 自定义节点）
 * 传入 onClick 时整行可点击（单选行），并渲染左侧圆点
 */
class SettingsRow extends PureComponent {
  render() {
    const {
      classes,
      title,
      description,
      control,
      badge,
      radio,
      disabled,
      active,
      onClick,
    } = this.props;

    const isClickable = typeof onClick === `function`;
    const Tag = isClickable ? `button` : `div`;

    return (
      <Tag
        type={isClickable ? `button` : undefined}
        onClick={isClickable ? onClick : undefined}
        disabled={isClickable && disabled ? true : undefined}
        className={classNames(classes.root, {
          [classes.withDesc]: Boolean(description),
          [classes.disabled]: Boolean(disabled),
          [classes.active]: Boolean(active),
          [classes.clickable]: isClickable,
        })}
      >
        {radio ? <span className={classes.dot} aria-hidden="true" /> : null}

        <div className={classes.text}>
          <span className={classes.title}>{title}</span>
          {description ? (
            <span className={classes.desc}>{description}</span>
          ) : null}
        </div>

        {badge ? <span className={classes.badge}>{badge}</span> : null}

        {control ? <div className={classes.control}>{control}</div> : null}
      </Tag>
    );
  }
}

const styles = (theme) => {
  const isDark = theme.palette.type === 'dark';

  return {
    root: {
      display: `flex`,
      alignItems: `center`,
      gap: `16px`,
      width: `100%`,
      minHeight: 52,
      padding: `0 16px`,
      border: `none`,
      borderTop: `1px solid ${
        isDark ? `rgba(255,255,255,0.075)` : `rgba(84,115,165,0.14)`
      }`,
      backgroundColor: `transparent`,
      fontFamily: `inherit`,
      textAlign: `left`,
      color: `inherit`,
      '&:first-child': {
        borderTop: `none`,
      },
    },
    clickable: {
      cursor: `pointer`,
      transition: theme.transitions.create([`background-color`], {
        duration: 140,
      }),
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      },
      '&:focus': {
        outline: `none`,
      },
      '&:focus-visible': {
        outline: `2px solid ${theme.palette.secondary.main}`,
        outlineOffset: -2,
      },
    },
    withDesc: {
      minHeight: 62,
    },
    text: {
      flex: 1,
      minWidth: 0,
      display: `flex`,
      flexDirection: `column`,
      gap: `3px`,
    },
    title: {
      fontSize: 14,
      fontWeight: 500,
      lineHeight: 1.35,
      letterSpacing: `-0.008em`,
      color: theme.palette.text.primary,
      transition: theme.transitions.create([`color`], { duration: 140 }),
    },
    desc: {
      fontSize: 12,
      lineHeight: 1.5,
      color: theme.palette.text.secondary,
    },
    control: {
      flex: `none`,
      display: `flex`,
      alignItems: `center`,
      gap: `18px`,
    },
    badge: {
      flex: `none`,
      fontSize: 11,
      fontWeight: 600,
      lineHeight: 1.6,
      padding: `2px 7px`,
      borderRadius: 5,
      color: theme.palette.secondary.main,
      backgroundColor: isDark
        ? `rgba(166, 199, 255, 0.14)`
        : `rgba(35, 85, 181, 0.09)`,
    },
    dot: {
      flex: `none`,
      position: `relative`,
      width: 18,
      height: 18,
      boxSizing: `border-box`,
      borderRadius: `50%`,
      border: `1.5px solid ${
        isDark ? `rgba(255,255,255,0.34)` : `rgba(84,115,165,0.45)`
      }`,
      transition: theme.transitions.create([`border-color`], {
        duration: 160,
      }),
      '&::after': {
        content: `""`,
        position: `absolute`,
        top: 3,
        left: 3,
        width: 9,
        height: 9,
        borderRadius: `50%`,
        backgroundColor: theme.palette.secondary.main,
        transform: `scale(0)`,
        transition: theme.transitions.create([`transform`], {
          duration: 180,
          easing: `cubic-bezier(.32,.72,.28,1)`,
        }),
      },
    },
    active: {
      '& $dot': {
        borderColor: theme.palette.secondary.main,
        '&::after': {
          transform: `scale(1)`,
        },
      },
    },
    disabled: {
      '& $title': {
        opacity: 0.55,
      },
      '& $desc': {
        opacity: 0.55,
      },
    },
  };
};

export default withStyles(styles, { name: `SettingsRow` })(SettingsRow);
