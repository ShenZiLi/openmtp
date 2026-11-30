import React, { PureComponent } from 'react';
import electronIs from 'electron-is';
import classNames from 'classnames';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import SettingsRow from './SettingsRow';
import SettingsSwitch from './SettingsSwitch';
import ThemeThumb from './ThemeThumb';
import { DEVICES_LABEL, MTP_MODE_LABELS } from '../../../constants';
import {
  DEVICE_TYPE,
  FILE_EXPLORER_VIEW_TYPE,
  APP_THEME_MODE_TYPE,
  MTP_MODE,
  FILE_TRANSFER_DIRECTION,
} from '../../../enums';
import { isPrereleaseVersion } from '../../../utils/funcs';
import { isKalamModeSupported } from '../../../helpers/binaries';

const isMas = electronIs.mas();

// 标签页定义，[isMasHidePosition] 对应的项在 MAS 构建中隐藏
const TAB_DEFS = [
  { key: `general`, label: `通用` },
  { key: `files`, label: `文件管理` },
  { key: `updates`, label: `更新` },
];

// 外观模式选项
const THEME_OPTIONS = [
  { value: APP_THEME_MODE_TYPE.light, label: `浅色` },
  { value: APP_THEME_MODE_TYPE.dark, label: `深色` },
  { value: APP_THEME_MODE_TYPE.auto, label: `跟随系统` },
];

export default class SettingsDialog extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      tabIndex: 0,
    };

    this.isMasHidePosition = 1;
  }

  _handleTabChange = (index) => {
    this.setState({
      tabIndex: index,
    });
  };

  _handleCloseClick = () => {
    const { onDialogBoxCloseBtnClick } = this.props;

    onDialogBoxCloseBtnClick({
      confirm: false,
    });
  };

  // MAS 构建下隐藏指定位置的标签页
  _getVisibleTabs = () => {
    return TAB_DEFS.filter((_, position) => {
      return !(isMas && this.isMasHidePosition === position);
    });
  };

  _renderTabs = () => {
    const { styles } = this.props;
    const { tabIndex } = this.state;
    const visibleTabs = this._getVisibleTabs();

    return (
      <div className={styles.segWrap}>
        <div className={styles.seg} role="tablist" aria-label="设置分类">
          {visibleTabs.map((tab, index) => {
            const isActive = index === tabIndex;

            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={classNames(styles.segBtn, {
                  [styles.segBtnActive]: isActive,
                })}
                onClick={() => this._handleTabChange(index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  _renderThemeOptions = () => {
    const { styles, appThemeMode, onAppThemeModeChange } = this.props;

    return (
      <div className={styles.card}>
        <div className={styles.optGrid} role="radiogroup" aria-label="外观">
          {THEME_OPTIONS.map((option) => {
            const isActive = appThemeMode === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isActive}
                className={classNames(styles.opt, {
                  [styles.optActive]: isActive,
                })}
                onClick={(event) => onAppThemeModeChange(event, option.value)}
              >
                <span className={styles.optThumb}>
                  <ThemeThumb mode={option.value} />
                </span>
                <span className={styles.optLabel}>{option.label}</span>
                <span
                  className={classNames(styles.optCheck, {
                    [styles.optCheckVisible]: isActive,
                  })}
                  aria-hidden="true"
                >
                  ✓
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  _renderRadioRow = ({ value, label, currentValue, badge, onSelect }) => {
    return (
      <SettingsRow
        key={value}
        radio
        active={currentValue === value}
        badge={badge}
        title={label}
        onClick={() => onSelect(value)}
      />
    );
  };

  _renderGeneralTab = () => {
    const {
      styles,
      mtpMode,
      enableUsbHotplug,
      onMtpModeChange,
      onEnableUsbHotplug,
    } = this.props;

    const showMtpModeSelection = isKalamModeSupported();

    return (
      <React.Fragment>
        <div className={styles.groupLabel}>外观</div>
        {this._renderThemeOptions()}

        <div className={styles.groupLabel}>连接</div>
        <div className={styles.card}>
          {showMtpModeSelection ? (
            <React.Fragment>
              {this._renderRadioRow({
                value: MTP_MODE.kalam,
                label: MTP_MODE_LABELS[MTP_MODE.kalam],
                badge: `推荐`,
                currentValue: mtpMode,
                onSelect: (value) =>
                  onMtpModeChange(null, value, DEVICE_TYPE.mtp),
              })}
              {this._renderRadioRow({
                value: MTP_MODE.legacy,
                label: MTP_MODE_LABELS[MTP_MODE.legacy],
                currentValue: mtpMode,
                onSelect: (value) =>
                  onMtpModeChange(null, value, DEVICE_TYPE.mtp),
              })}
            </React.Fragment>
          ) : null}

          <SettingsRow
            title="自动检测设备"
            description="连接 USB 时自动识别手机，无需手动刷新"
            control={
              <SettingsSwitch
                checked={enableUsbHotplug}
                onChange={(event) =>
                  onEnableUsbHotplug(event, !enableUsbHotplug)
                }
                inputProps={{ 'aria-label': `自动检测设备` }}
              />
            }
          />
        </div>
      </React.Fragment>
    );
  };

  _renderFilesTab = () => {
    const {
      styles,
      freshInstall,
      hideHiddenFiles,
      fileExplorerListingType,
      showDirectoriesFirst,
      enableStatusBar,
      showLocalPane,
      showLocalPaneOnLeftSide,
      filesPreprocessingBeforeTransfer,
      onHiddenFilesChange,
      onFileExplorerListingType,
      onShowDirectoriesFirstChange,
      onStatusBarChange,
      onShowLocalPaneChange,
      onShowLocalPaneOnLeftSideChange,
      onFilesPreprocessingBeforeTransferChange,
    } = this.props;

    const hideHiddenFilesLocal = hideHiddenFiles[DEVICE_TYPE.local];
    const hideHiddenFilesMtp = hideHiddenFiles[DEVICE_TYPE.mtp];

    const listingTypeLocalGrid =
      fileExplorerListingType[DEVICE_TYPE.local] ===
      FILE_EXPLORER_VIEW_TYPE.grid;
    const listingTypeMtpGrid =
      fileExplorerListingType[DEVICE_TYPE.mtp] === FILE_EXPLORER_VIEW_TYPE.grid;

    const progressOnDownload =
      filesPreprocessingBeforeTransfer[FILE_TRANSFER_DIRECTION.download];
    const progressOnUpload =
      filesPreprocessingBeforeTransfer[FILE_TRANSFER_DIRECTION.upload];

    return (
      <React.Fragment>
        <div className={styles.groupLabel}>浏览与显示</div>
        <div className={styles.card}>
          <SettingsRow
            title="显示隐藏文件"
            control={
              <React.Fragment>
                <span className={styles.mini}>
                  <span className={styles.miniLabel}>
                    {DEVICES_LABEL[DEVICE_TYPE.local]}
                  </span>
                  <SettingsSwitch
                    checked={!hideHiddenFilesLocal}
                    onChange={(event) =>
                      onHiddenFilesChange(
                        event,
                        !hideHiddenFilesLocal,
                        DEVICE_TYPE.local
                      )
                    }
                    inputProps={{ 'aria-label': `电脑显示隐藏文件` }}
                  />
                </span>
                <span className={styles.mini}>
                  <span className={styles.miniLabel}>
                    {DEVICES_LABEL[DEVICE_TYPE.mtp]}
                  </span>
                  <SettingsSwitch
                    checked={!hideHiddenFilesMtp}
                    onChange={(event) =>
                      onHiddenFilesChange(
                        event,
                        !hideHiddenFilesMtp,
                        DEVICE_TYPE.mtp
                      )
                    }
                    inputProps={{ 'aria-label': `手机显示隐藏文件` }}
                  />
                </span>
              </React.Fragment>
            }
          />

          <SettingsRow
            title="使用网格视图"
            control={
              <React.Fragment>
                <span className={styles.mini}>
                  <span className={styles.miniLabel}>
                    {DEVICES_LABEL[DEVICE_TYPE.local]}
                  </span>
                  <SettingsSwitch
                    checked={listingTypeLocalGrid}
                    onChange={(event) =>
                      onFileExplorerListingType(
                        event,
                        listingTypeLocalGrid
                          ? FILE_EXPLORER_VIEW_TYPE.list
                          : FILE_EXPLORER_VIEW_TYPE.grid,
                        DEVICE_TYPE.local
                      )
                    }
                    inputProps={{ 'aria-label': `电脑使用网格视图` }}
                  />
                </span>
                <span className={styles.mini}>
                  <span className={styles.miniLabel}>
                    {DEVICES_LABEL[DEVICE_TYPE.mtp]}
                  </span>
                  <SettingsSwitch
                    checked={listingTypeMtpGrid}
                    onChange={(event) =>
                      onFileExplorerListingType(
                        event,
                        listingTypeMtpGrid
                          ? FILE_EXPLORER_VIEW_TYPE.list
                          : FILE_EXPLORER_VIEW_TYPE.grid,
                        DEVICE_TYPE.mtp
                      )
                    }
                    inputProps={{ 'aria-label': `手机使用网格视图` }}
                  />
                </span>
              </React.Fragment>
            }
          />

          <SettingsRow
            title="文件夹排在前面"
            control={
              <SettingsSwitch
                checked={showDirectoriesFirst}
                onChange={(event) =>
                  onShowDirectoriesFirstChange(event, !showDirectoriesFirst)
                }
                inputProps={{ 'aria-label': `文件夹排在前面` }}
              />
            }
          />
        </div>

        <div className={styles.groupLabel}>传输</div>
        <div className={styles.card}>
          <SettingsRow
            title="显示传输总进度"
            description="需先扫描待复制文件，文件较多时可能要几秒到几分钟"
            control={
              <React.Fragment>
                <span className={styles.mini}>
                  <span className={styles.miniLabel}>
                    {DEVICES_LABEL[DEVICE_TYPE.local]}
                  </span>
                  <SettingsSwitch
                    checked={progressOnDownload}
                    onChange={(event) =>
                      onFilesPreprocessingBeforeTransferChange(
                        event,
                        !progressOnDownload,
                        FILE_TRANSFER_DIRECTION.download
                      )
                    }
                    inputProps={{ 'aria-label': `传到电脑时显示总进度` }}
                  />
                </span>
                <span className={styles.mini}>
                  <span className={styles.miniLabel}>
                    {DEVICES_LABEL[DEVICE_TYPE.mtp]}
                  </span>
                  <SettingsSwitch
                    checked={progressOnUpload}
                    onChange={(event) =>
                      onFilesPreprocessingBeforeTransferChange(
                        event,
                        !progressOnUpload,
                        FILE_TRANSFER_DIRECTION.upload
                      )
                    }
                    inputProps={{ 'aria-label': `传到手机时显示总进度` }}
                  />
                </span>
              </React.Fragment>
            }
          />
        </div>

        {freshInstall ? (
          <div className={styles.tip}>
            ● 使用右侧开关启用或关闭选项。
            <br />● 向下滚动查看更多设置。
          </div>
        ) : null}

        <div className={styles.groupLabel}>界面布局</div>
        <div className={styles.card}>
          <SettingsRow
            title="显示状态栏"
            control={
              <SettingsSwitch
                checked={enableStatusBar}
                onChange={(event) => onStatusBarChange(event, !enableStatusBar)}
                inputProps={{ 'aria-label': `显示状态栏` }}
              />
            }
          />

          <SettingsRow
            title="显示本地磁盘面板"
            description="可从访达拖入文件到手机面板"
            control={
              <SettingsSwitch
                checked={showLocalPane}
                onChange={(event) =>
                  onShowLocalPaneChange(event, !showLocalPane)
                }
                inputProps={{ 'aria-label': `显示本地磁盘面板` }}
              />
            }
          />

          <SettingsRow
            title="在左侧显示本地磁盘面板"
            description={showLocalPane ? null : `请先开启「显示本地磁盘面板」`}
            disabled={!showLocalPane}
            control={
              <SettingsSwitch
                checked={showLocalPaneOnLeftSide}
                disabled={!showLocalPane}
                onChange={(event) =>
                  onShowLocalPaneOnLeftSideChange(
                    event,
                    !showLocalPaneOnLeftSide
                  )
                }
                inputProps={{ 'aria-label': `在左侧显示本地磁盘面板` }}
              />
            }
          />
        </div>
      </React.Fragment>
    );
  };

  _renderUpdatesTab = () => {
    const {
      styles,
      enableAutoUpdateCheck,
      enableBackgroundAutoUpdate,
      enablePrereleaseUpdates,
      onAutoUpdateCheckChange,
      onEnableBackgroundAutoUpdateChange,
      onPrereleaseUpdatesChange,
    } = this.props;

    const prereleaseLocked = isPrereleaseVersion();

    return (
      <React.Fragment>
        <div className={styles.groupLabel}>更新</div>
        <div className={styles.card}>
          <SettingsRow
            title="自动检查更新"
            control={
              <SettingsSwitch
                checked={enableAutoUpdateCheck}
                onChange={(event) =>
                  onAutoUpdateCheckChange(event, !enableAutoUpdateCheck)
                }
                inputProps={{ 'aria-label': `自动检查更新` }}
              />
            }
          />

          <SettingsRow
            title="自动下载可用更新"
            badge="推荐"
            description={
              enableAutoUpdateCheck
                ? `下载完成后在下次启动时安装`
                : `请先开启「自动检查更新」`
            }
            disabled={!enableAutoUpdateCheck}
            control={
              <SettingsSwitch
                checked={enableBackgroundAutoUpdate}
                disabled={!enableAutoUpdateCheck}
                onChange={(event) =>
                  onEnableBackgroundAutoUpdateChange(
                    event,
                    !enableBackgroundAutoUpdate
                  )
                }
                inputProps={{ 'aria-label': `自动下载可用更新` }}
              />
            }
          />

          <SettingsRow
            title="测试版更新渠道"
            description={
              prereleaseLocked
                ? `当前已是测试版，无法切换`
                : `可提前体验新功能，但可能遇到崩溃`
            }
            disabled={prereleaseLocked}
            control={
              <SettingsSwitch
                checked={enablePrereleaseUpdates}
                disabled={prereleaseLocked}
                onChange={(event) =>
                  onPrereleaseUpdatesChange(event, !enablePrereleaseUpdates)
                }
                inputProps={{ 'aria-label': `测试版更新渠道` }}
              />
            }
          />
        </div>
      </React.Fragment>
    );
  };

  _renderActivePanel = () => {
    const { tabIndex } = this.state;
    const visibleTabs = this._getVisibleTabs();
    const safeIndex = Math.min(tabIndex, visibleTabs.length - 1);
    const activeKey = visibleTabs[safeIndex].key;

    switch (activeKey) {
      case `files`:
        return this._renderFilesTab();

      case `updates`:
        return this._renderUpdatesTab();

      default:
        return this._renderGeneralTab();
    }
  };

  render() {
    const { open, styles } = this.props;

    return (
      <Dialog
        open={open}
        fullWidth
        maxWidth="sm"
        aria-labelledby="settings-dialogbox-heading"
        disableEscapeKeyDown={false}
        PaperProps={{ className: styles.paper }}
        onEscapeKeyDown={this._handleCloseClick}
      >
        <div className={styles.head}>
          <div id="settings-dialogbox-heading" className={styles.heading}>
            {`设置`}
          </div>
        </div>

        {this._renderTabs()}

        <div className={styles.body}>{this._renderActivePanel()}</div>

        <div className={styles.foot}>
          <Button
            className={styles.btnPrimary}
            variant="contained"
            onClick={this._handleCloseClick}
          >
            {`完成`}
          </Button>
        </div>
      </Dialog>
    );
  }
}
