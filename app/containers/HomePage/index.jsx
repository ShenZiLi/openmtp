import React, { PureComponent, Fragment } from 'react';
import { withStyles } from '@material-ui/core/styles';
import { connect } from 'react-redux';
import FileExplorer from './components/FileExplorer';
import ToolbarAreaPane from './components/ToolbarAreaPane';
import { styles } from './styles';
import Onboarding from '../Onboarding';
import { DEVICE_TYPE, MTP_MODE } from '../../enums';
import {
  makeMtpMode,
  makeShowLocalPane,
  makeShowLocalPaneOnLeftSide,
} from '../Settings/selectors';

class Home extends PureComponent {
  RenderLocalPane = () => {
    const { classes: styles } = this.props;

    return (
      <section className={styles.splitPane} aria-label="电脑文件">
        <ToolbarAreaPane showMenu deviceType={DEVICE_TYPE.local} />
        <FileExplorer hideColList={[]} deviceType={DEVICE_TYPE.local} />
      </section>
    );
  };

  RenderMtpPane = () => {
    const { classes: styles, mtpMode } = this.props;

    return (
      <section className={styles.splitPane} aria-label="手机文件">
        <ToolbarAreaPane showMenu={false} deviceType={DEVICE_TYPE.mtp} />
        <FileExplorer
          hideColList={mtpMode === MTP_MODE.legacy ? ['size'] : []}
          deviceType={DEVICE_TYPE.mtp}
        />
      </section>
    );
  };

  render() {
    const {
      classes: styles,
      showLocalPane,
      showLocalPaneOnLeftSide,
    } = this.props;

    const { RenderLocalPane, RenderMtpPane } = this;

    let panes = [];

    if (showLocalPane) {
      panes.push(<RenderLocalPane key={DEVICE_TYPE.local} />);
    }

    panes.push(<RenderMtpPane key={DEVICE_TYPE.mtp} />);

    if (!showLocalPaneOnLeftSide) {
      panes = panes.reverse();
    }

    return (
      <Fragment>
        <Onboarding />
        <div className={styles.root}>
          <div className={styles.grid}>{panes}</div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    showLocalPane: makeShowLocalPane(state),
    mtpMode: makeMtpMode(state),
    showLocalPaneOnLeftSide: makeShowLocalPaneOnLeftSide(state),
  };
};

export default connect(mapStateToProps, null)(withStyles(styles)(Home));
