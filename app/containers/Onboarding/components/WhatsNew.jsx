import React, { PureComponent } from 'react';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import SystemUpdate from '@material-ui/icons/SystemUpdate';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import { styles } from '../styles/WhatsNew';
import { APP_NAME, APP_VERSION } from '../../../constants/meta';
import { isKalamModeSupported } from '../../../helpers/binaries';
import { MTP_MODE } from '../../../enums';

class WhatsNew extends PureComponent {
  render() {
    const isKalamModeDisabled = !isKalamModeSupported();
    const { classes: styles, hideTitle } = this.props;

    return (
      <div className={styles.root}>
        {hideTitle ? null : (
          <Typography
            variant="body1"
            className={styles.title}
            color="secondary"
          >
            新版功能： {APP_NAME}-{APP_VERSION}?
          </Typography>
        )}

        <List>
          <ListItem>
            <ListItemIcon>
              <CheckCircleIcon htmlColor="#4caf50" />
            </ListItemIcon>
            <ListItemText
              primary="支持 macOS 27 Golden Gate"
              secondary="修复在 macOS 27 Golden Gate 上启动时崩溃的问题"
            />
          </ListItem>

          {isKalamModeDisabled && (
            <ListItem>
              <ListItemIcon>
                <SystemUpdate htmlColor="#fa4d0a" />
              </ListItemIcon>
              <ListItemText
                primary={`macOS 10.13（High Sierra）及更早版本不支持 ${MTP_MODE.kalam} 内核。`}
                secondary={`这些系统可在旧版 OpenMTP 中使用 ${MTP_MODE.legacy} 模式。`}
              />
            </ListItem>
          )}
        </List>
      </div>
    );
  }
}

export default withStyles(styles)(WhatsNew);
