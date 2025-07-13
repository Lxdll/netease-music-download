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

export enum SoundQualityLevelEnum {
  /** 标准 */
  STANDARD = 'standard',
  /** 较高 */
  HIGHER = 'higher',
  /** 极高 */
  EX_HIGH = 'exhigh',
  /** 无损 */
  LOSSLESS = 'lossless',
  /** Hi-Res */
  HI_RES = 'hires',
  /** 高清环绕声 */
  JY_EFFECT = 'jyeffect',
  /** 沉浸环绕声 */
  SKY = 'sky',
  /** 超清母带 */
  JY_MASTER = 'jymaster',
}

export const soundQualityLevelOptions = [
  {
    label: '标准',
    value: SoundQualityLevelEnum.STANDARD,
  },
  {
    label: '较高',
    value: SoundQualityLevelEnum.HIGHER,
  },
  {
    label: '极高',
    value: SoundQualityLevelEnum.EX_HIGH,
  },
  {
    label: '无损',
    value: SoundQualityLevelEnum.LOSSLESS,
  },
  {
    label: 'Hi-Res',
    value: SoundQualityLevelEnum.HI_RES,
  },
  {
    label: '高清环绕声',
    value: SoundQualityLevelEnum.JY_EFFECT,
  },
  {
    label: '沉浸环绕声',
    value: SoundQualityLevelEnum.SKY,
  },
  {
    label: '超清母带',
    value: SoundQualityLevelEnum.JY_MASTER,
  },
];
