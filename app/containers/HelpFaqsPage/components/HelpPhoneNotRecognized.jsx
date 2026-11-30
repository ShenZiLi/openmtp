import React, { PureComponent } from 'react';
import { withStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import DeleteIcon from '@material-ui/icons/Delete';
import CloseIcon from '@material-ui/icons/Close';
import FiberManualRecordIcon from '@material-ui/icons/FiberManualRecord';
import ToggleOffIcon from '@material-ui/icons/ToggleOff';
import CheckIcon from '@material-ui/icons/Check';
import ListAltIcon from '@material-ui/icons/ListAlt';
import SettingsIcon from '@material-ui/icons/Settings';
import ThumbUpIcon from '@material-ui/icons/ThumbUp';
import FolderSpecialIcon from '@material-ui/icons/FolderSpecial';
import CachedIcon from '@material-ui/icons/Cached';
import UsbIcon from '@material-ui/icons/Usb';
import TouchAppIcon from '@material-ui/icons/TouchApp';
import RadioButtonCheckedIcon from '@material-ui/icons/RadioButtonChecked';
import LockOpenIcon from '@material-ui/icons/Lock';
import Accordion from '@material-ui/core/Accordion';
import AccordionSummary from '@material-ui/core/AccordionSummary';
import AccordionDetails from '@material-ui/core/AccordionDetails';
import Typography from '@material-ui/core/Typography';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import PowerIcon from '@material-ui/icons/Power';
import ReplayIcon from '@material-ui/icons/Replay';
import SystemUpdate from '@material-ui/icons/SystemUpdate';
import { styles } from '../styles/HelpPhoneNotRecognized';
import { openExternalUrl } from '../../../utils/url';
import {
  APP_GITHUB_ISSUES_URL,
  APP_NAME,
  APP_VERSION,
  AUTHOR_EMAIL,
} from '../../../constants/meta';
import { analyticsService } from '../../../services/analytics';
import { EVENT_TYPE } from '../../../enums/events';
import { DELETE_KEIS_SMARTSWITCH_URL, DEVICES_LABEL } from '../../../constants';
import { DEVICE_TYPE, MTP_MODE } from '../../../enums';
import {
  localErrorDictionary,
  mtpErrors,
} from '../../../helpers/processBufferOutput';
import { MTP_ERROR } from '../../../enums/mtpError';
import { imgsrc } from '../../../utils/imgsrc';
import { helpPhoneNotConnecting } from '../../../templates/fileExplorer';
import { isKalamModeSupported } from '../../../helpers/binaries';

const hotplugSettingText = `在「设置 → 通用」中确认已启用「自动检测设备（USB 热插拔）」`;
const deviceLabel = DEVICES_LABEL[DEVICE_TYPE.mtp];

class HelpPhoneNotRecognized extends PureComponent {
  _handleGithubThreadTap = (events) => {
    openExternalUrl(`${APP_GITHUB_ISSUES_URL}8`, events);

    analyticsService.sendEvent(
      EVENT_TYPE.MTP_HELP_PHONE_NOT_CONNECTED_GITHUB_THREAD_TAP,
      {}
    );
  };

  RenderFileTransfer = () => {
    const { classes: styles } = this.props;

    return (
      <>
        <ListItem>
          <ListItemIcon>
            <TouchAppIcon />
          </ListItemIcon>
          <ListItemText
            primary="在设备上点按「正在通过 USB 为此设备充电」通知"
            secondary={
              <img
                src={imgsrc(`help/usb-notification-charging-via-usb.png`)}
                alt="Use USB for"
                className={styles.imagePlaceholder}
              />
            }
          />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <RadioButtonCheckedIcon />
          </ListItemIcon>
          <ListItemText
            primary="在「USB 用途」中选择「文件传输」"
            secondary={
              <img
                src={imgsrc(`help/transfer-media-permission.png`)}
                alt="Allow access to the device data"
                className={styles.imagePlaceholder}
              />
            }
          />
        </ListItem>
      </>
    );
  };

  RenderRefreshButtonIsStuck = () => {
    const { classes: styles } = this.props;

    const { RenderFileTransfer } = this;

    return (
      <>
        <ListItem>
          <ListItemIcon>
            <LockOpenIcon />
          </ListItemIcon>
          <ListItemText primary="解锁 Android 设备" />
        </ListItem>

        <ListItem>
          <ListItemIcon>
            <UsbIcon />
          </ListItemIcon>
          <ListItemText
            primary={`断开${deviceLabel}，然后重新连接`}
            secondary={`如果仍无法检测到${deviceLabel}，请按下列步骤操作`}
          />
        </ListItem>

        <ListItem>
          <ListItemIcon>
            <TouchAppIcon />
          </ListItemIcon>
          <ListItemText
            primary="在设备上点按「正在传输媒体文件」通知"
            secondary={
              <img
                src={imgsrc(`help/usb-notification-transferring-media.png`)}
                alt="Transferring media files"
                className={styles.imagePlaceholder}
              />
            }
          />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <RadioButtonCheckedIcon />
          </ListItemIcon>
          <ListItemText
            primary="在「USB 用途」中选择「充电」"
            secondary={
              <img
                src={imgsrc(`help/charge-only-permission.png`)}
                alt="Charging"
                className={styles.imagePlaceholder}
              />
            }
          />
        </ListItem>

        <RenderFileTransfer />

        <ListItem>
          <ListItemIcon>
            <FiberManualRecordIcon />
          </ListItemIcon>
          <ListItemText
            primary="设备应会自动连接"
            secondary={hotplugSettingText}
          />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <CachedIcon />
          </ListItemIcon>
          <ListItemText
            primary={`如果${deviceLabel}没有自动连接，请点击应用中的「刷新」`}
            secondary={hotplugSettingText}
          />
        </ListItem>

        <ListItem>
          <ListItemIcon>
            <TouchAppIcon />
          </ListItemIcon>
          <ListItemText
            primary={`如果出现「允许访问设备数据」弹窗，请点按「允许」`}
            secondary={
              <img
                src={imgsrc(`help/allow-data-access.png`)}
                alt="Allow access to the device data"
                className={styles.imagePlaceholder}
              />
            }
          />
        </ListItem>
      </>
    );
  };

  RenderBasicConnection = ({
    showUnplugPhone = true,
    showUnlockPhone = true,
  }) => {
    const { RenderFileTransfer } = this;

    return (
      <>
        {showUnlockPhone && (
          <ListItem>
            <ListItemIcon>
              <LockOpenIcon />
            </ListItemIcon>
            <ListItemText primary="解锁 Android 设备" />
          </ListItem>
        )}

        {showUnplugPhone && (
          <ListItem>
            <ListItemIcon>
              <UsbIcon />
            </ListItemIcon>
            <ListItemText primary={`断开${deviceLabel}，然后重新连接`} />
          </ListItem>
        )}

        <RenderFileTransfer />

        <ListItem>
          <ListItemIcon>
            <FiberManualRecordIcon />
          </ListItemIcon>
          <ListItemText
            primary="设备应会自动连接"
            secondary={hotplugSettingText}
          />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <CachedIcon />
          </ListItemIcon>
          <ListItemText
            primary={`如果${deviceLabel}没有自动连接，请点击应用中的「刷新」`}
            secondary={hotplugSettingText}
          />
        </ListItem>
      </>
    );
  };

  render() {
    const { classes: styles, showPhoneNotRecognizedNote } = this.props;
    const { RenderBasicConnection, RenderRefreshButtonIsStuck } = this;
    const isKalamModeDisabled = !isKalamModeSupported();

    return (
      <div className={styles.root}>
        <Paper elevation={0}>
          {showPhoneNotRecognizedNote && (
            <>
              <Typography component="p" variant="body2" paragraph>
                如果部分手机（尤其是三星设备）无法连接，可以先按下方步骤排查。问题仍未解决时，请通过{' '}
                <a
                  href={`mailto:${AUTHOR_EMAIL}?Subject=${encodeURIComponent(
                    helpPhoneNotConnecting
                  )}&Body=${APP_NAME} - ${APP_VERSION}`}
                >
                  {AUTHOR_EMAIL}
                </a>{' '}
                联系作者，或查看{' '}
                <a onClick={this._handleGithubThreadTap}>GitHub 上的相关问题</a>
                。
              </Typography>
              <Typography component="p" variant="h6" paragraph>
                常见问题
              </Typography>
            </>
          )}

          {isKalamModeDisabled && (
            <Accordion className={styles.expansionRoot}>
              {/* <----- Kalam Mode is disabled -----> */}

              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography className={styles.heading}>
                  {`更新 macOS 以改善使用体验`}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List component="div" disablePadding>
                  <ListItem>
                    <ListItemIcon>
                      <SystemUpdate />
                    </ListItemIcon>
                    <ListItemText
                      primary={`macOS 10.13（High Sierra）及更早版本的用户可在旧版 OpenMTP 中使用 ${MTP_MODE.legacy} 模式。这些系统不支持 ${MTP_MODE.kalam} 内核。`}
                    />
                  </ListItem>

                  <ListItem>
                    <ListItemIcon>
                      <SystemUpdate />
                    </ListItemIcon>
                    <ListItemText
                      primary={`${MTP_MODE.kalam} 内核的更新面向最近三个 macOS 版本，包含设备支持、问题修复及稳定性改进。`}
                    />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
          )}

          <Accordion className={styles.expansionRoot}>
            {/* <----- my device is not connecting -----> */}

            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`${deviceLabel}无法连接`}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <CloseIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`退出 Google Drive、Android File Transfer、Dropbox、OneDrive、预览（macOS Ventura 或更新版本）及其他可能正在访问 USB 的应用`}
                    secondary={
                      <span>
                        {`如果每次连接 Android 设备时 Google 的 Android File Transfer 都会弹出，请卸载它。新版 Google Drive 和 Dropbox 也可能干扰 ${APP_NAME}，彻底退出这些应用后再试。`}
                        <a
                          onClick={(events) => {
                            openExternalUrl(
                              'https://github.com/ganeshrvel/openmtp/issues/276',
                              events
                            );
                          }}
                        >
                          了解更多…
                        </a>
                      </span>
                    }
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <ToggleOffIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果设备频繁断开，请关闭「USB 热插拔」`}
                    secondary={`设置 → 通用`}
                  />
                </ListItem>

                <RenderBasicConnection />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- Google Drive is interfering with OpenMTP-----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`我的${DEVICES_LABEL[DEVICE_TYPE.local]}上安装了 Google Drive`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <DeleteIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`新版 Google Drive 可能干扰 ${APP_NAME}。退出 Google Drive 后再试。`}
                    secondary={
                      <img
                        src={imgsrc(`help/google-drive-not-connecting.png`)}
                        alt="Files and Folders"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>

                <RenderBasicConnection />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- Dropbox is interfering with OpenMTP-----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`我的${DEVICES_LABEL[DEVICE_TYPE.local]}上安装了 Dropbox`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <DeleteIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`新版 Dropbox 可能干扰 ${APP_NAME}。退出 Dropbox 后再试。`}
                  />
                </ListItem>

                <RenderBasicConnection />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- The app goes blank while trying to connect a Samsung device -----> */}

          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`连接三星设备时应用出现空白页面`}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <DeleteIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="如果安装了 Samsung Smart Switch，请卸载它"
                    secondary={
                      <a
                        onClick={(events) => {
                          openExternalUrl(DELETE_KEIS_SMARTSWITCH_URL, events);
                        }}
                      >
                        如何从 Mac 上卸载 Samsung Smart Switch 及其驱动
                      </a>
                    }
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <ReplayIcon />
                  </ListItemIcon>
                  <ListItemText primary={`重启 ${APP_NAME}`} />
                </ListItem>

                <RenderBasicConnection />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- i keep seeing setting up device -----> */}

          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`反复出现「${mtpErrors[[MTP_ERROR.ErrorDeviceSetup]]}」`}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List component="div" disablePadding>
                <RenderBasicConnection />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- i keep seeing allow storage access -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`反复出现「${
                  mtpErrors[[MTP_ERROR.ErrorAllowStorageAccess]]
                }」`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <LockOpenIcon />
                  </ListItemIcon>
                  <ListItemText primary="解锁 Android 设备" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TouchAppIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果出现「允许访问设备数据」弹窗，请点按「允许」`}
                    secondary={
                      <img
                        src={imgsrc(`help/allow-data-access.png`)}
                        alt="Allow access to the device data"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <FiberManualRecordIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果没有出现「允许访问设备数据」弹窗，请重新连接${deviceLabel}`}
                    secondary={`如果仍无法检测到${deviceLabel}，请按下列步骤操作`}
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <FiberManualRecordIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果反复出现「允许访问设备数据」弹窗，请重新连接${deviceLabel}后再试`}
                  />
                </ListItem>
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- Allow access to the device data" multiple times -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`反复出现「允许访问设备数据」弹窗`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <RenderRefreshButtonIsStuck />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- refresh button is stuck -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`刷新按钮一直转动`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <RenderRefreshButtonIsStuck />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- i keep seeing multiple devices error -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`反复出现「${mtpErrors[[MTP_ERROR.ErrorMultipleDevice]]}」`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <FiberManualRecordIcon />
                  </ListItemIcon>
                  <ListItemText primary="拔下所有 MTP 设备" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <UsbIcon />
                  </ListItemIcon>
                  <ListItemText primary="重新连接 MTP 设备" />
                </ListItem>

                <RenderBasicConnection showUnplugPhone={false} />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- phone gets disconnected every time screen goes to sleep -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`显示器休眠时${deviceLabel}会断开连接`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <FiberManualRecordIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`极少数情况下，显示器休眠时${deviceLabel}可能断开，导致正在进行的文件传输中断。`}
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <LockOpenIcon />
                  </ListItemIcon>
                  <ListItemText primary="解锁 Android 设备" />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <RadioButtonCheckedIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`打开${deviceLabel}上的「设置 → 显示 → 休眠」，将时间设为 30 分钟或可选的最长时间`}
                    secondary={
                      <img
                        src={imgsrc(`help/sleep-setting.jpg`)}
                        alt="Sleep settings"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>

                <RenderBasicConnection showUnlockPhone={false} />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- i keep seeing quit android file transfer error -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`反复收到退出 Android File Transfer 后刷新的提示`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <DeleteIcon />
                  </ListItemIcon>
                  <ListItemText primary="退出并卸载 Google 的 Android File Transfer" />
                </ListItem>

                <RenderBasicConnection showUnplugPhone={false} />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- my phone is still not detected -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`手机仍然无法连接`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <DeleteIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="如果安装了 Samsung Smart Switch，请卸载它"
                    secondary={
                      <a
                        onClick={(events) => {
                          openExternalUrl(DELETE_KEIS_SMARTSWITCH_URL, events);
                        }}
                      >
                        如何从 Mac 上卸载 Samsung Smart Switch 及其驱动
                      </a>
                    }
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <PowerIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="尝试切换 MTP 模式"
                    secondary={`设置 → 通用 → MTP 模式`}
                  />
                </ListItem>

                <RenderBasicConnection />
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- Operation not permitted error -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`在本地磁盘面板打开文件夹时，反复出现「${localErrorDictionary.noPerm}」`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <FolderSpecialIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`macOS 要求你授权应用访问文稿、桌面、下载、废纸篓、iCloud 云盘、第三方云存储文件夹、可移动介质和外接磁盘。`}
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <ThumbUpIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果打开文件夹时出现 ${APP_NAME} 请求访问文件的提示，请点击「确定」`}
                    secondary={
                      <img
                        src={imgsrc(`help/macos-directory-access.jpg`)}
                        alt="Directory access permission prompt"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <FiberManualRecordIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果仍然提示「${localErrorDictionary.noPerm}」，请在「系统设置 → 隐私与安全性」中授予文件夹访问权限`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <SettingsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`打开 macOS 的「系统设置 → 隐私与安全性」`}
                    secondary={`如果系统要求授权，请验证身份`}
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <ListAltIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`选择「文件与文件夹」，找到 ${APP_NAME}`}
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <CheckIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`打开要授权 ${APP_NAME} 访问的文件夹开关`}
                    secondary={
                      <img
                        src={imgsrc(
                          `help/privacy-restricted-folder-access.png`
                        )}
                        alt="Files and Folders"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>
              </List>
            </AccordionDetails>
          </Accordion>

          {/* <----- Full disk access -----> */}
          <Accordion className={styles.expansionRoot}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography className={styles.heading}>
                {`仍然无法在本地磁盘面板访问某些文件夹`}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <List component="div" disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <FolderSpecialIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`macOS 要求你授权应用访问文稿、桌面、下载、废纸篓、iCloud 云盘、第三方云存储文件夹、可移动介质和外接磁盘。`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <FiberManualRecordIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果仍然提示「${localErrorDictionary.noPerm}」，可在「系统设置 → 隐私与安全性」中授予完全磁盘访问权限`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <SettingsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`打开 macOS 的「系统设置 → 隐私与安全性」`}
                    secondary={`如果系统要求授权，请验证身份`}
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <ListAltIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`选择「完全磁盘访问权限」，找到 ${APP_NAME}`}
                    secondary={
                      <img
                        src={imgsrc(`help/full-disk-access.png`)}
                        alt="Files and Folders"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <CheckIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={`如果列表中没有 ${APP_NAME}，点击「+」，然后从「应用程序」文件夹中选择 ${APP_NAME}`}
                    secondary={
                      <img
                        src={imgsrc(`help/full-disk-access-file-picker.jpeg`)}
                        alt="Files and Folders"
                        className={styles.imagePlaceholder}
                      />
                    }
                  />
                </ListItem>
              </List>
            </AccordionDetails>
          </Accordion>
        </Paper>
      </div>
    );
  }
}

export default withStyles(styles)(HelpPhoneNotRecognized);
