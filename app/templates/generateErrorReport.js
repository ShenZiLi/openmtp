import { APP_NAME, APP_VERSION, AUTHOR_EMAIL } from '../constants/meta';

const subject = `${APP_NAME} 错误日志 | 版本：${APP_VERSION}`;
const body = subject;

export const mailTo = `mailto:${AUTHOR_EMAIL}?Subject=${encodeURIComponent(
  subject
)}&Body=${encodeURIComponent(body)}`;

export const mailToInstructions = (zippedLogFileBaseName) =>
  `${encodeURIComponent(
    `\r\n\r\n请将桌面上的错误报告「${zippedLogFileBaseName}」附在邮件中。`
  )}`;

export const reportGenerateError = `无法生成错误报告，请重试。`;

export const REPORT_BUGS_PAGE_TITLE = `报告问题`;
