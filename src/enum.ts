export enum QrKeyStatusEnum {
  /** 二维码 - 过期 */
  Expired = 800,
  /** 二维码 - 等待扫码 */
  NotScan = 801,
  /** 二维码 - 已扫码待确认 */
  Scanned = 802,
  /** 二维码 - 授权登录成功 */
  Success = 803,
}
