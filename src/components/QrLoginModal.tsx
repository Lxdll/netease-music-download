/**
 * @author: luxudongg@gmail.com
 * 二维码扫码登录弹窗
 */

import {
  generateLoginKey,
  getLoginStatus,
  getQrImg,
  qrStatusCheck,
} from '@/api';
import { QrKeyStatusEnum } from '@/enum';
import { useGlobalStore } from '@/store';
import { formatUserInfo } from '@/utils';
import { Alert, Modal, QRCode, QRCodeProps } from 'antd';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';

import { forwardRef } from 'react';

export type QrLoginModalHandle = {
  open: () => void;
};

const QrLoginModal = forwardRef<QrLoginModalHandle>((_, ref) => {
  const [qrLoginModalVisible, setQrLoginModalVisible] =
    useState<boolean>(false);
  const [qrUrl, setQrUrl] = useState<string>('default');
  const [qrUniKey, setQrUniKey] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<QRCodeProps['status']>('loading');
  const intervalTimer = useRef<NodeJS.Timeout | undefined>();

  const { setUserInfo, setLoading: setGlobalLoading } = useGlobalStore();

  useImperativeHandle(ref, () => ({
    open: () => {
      setQrLoginModalVisible(true);
    },
  }));

  const getQr = async () => {
    if (!qrLoginModalVisible) return;

    setLoading(true);

    const qrLoginKey = await generateLoginKey();
    if (qrLoginKey) {
      setQrUniKey(qrLoginKey);

      const imgInfo = await getQrImg(qrLoginKey);
      setQrUrl(imgInfo.qrUrl);
    }

    setLoading(false);
  };

  const fetchUserInfo = async (cookie: string) => {
    if (!cookie) return;

    setGlobalLoading(true);

    const res = await getLoginStatus(cookie);
    setUserInfo(formatUserInfo(res));

    setGlobalLoading(false);
  };

  useEffect(() => {
    getQr();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qrLoginModalVisible]);

  useEffect(() => {
    if (!qrUniKey) return;

    async function checkQrStatus() {
      const statusCheckRes = await qrStatusCheck(qrUniKey);
      const statusCode = statusCheckRes.statusCode;
      const cookie = statusCheckRes.cookie;

      switch (statusCode) {
        case QrKeyStatusEnum.Expired:
          setStatus('expired');
          break;
        case QrKeyStatusEnum.NotScan:
          setStatus('active');
          break;
        case QrKeyStatusEnum.Scanned:
          setStatus('scanned');
          break;
        case QrKeyStatusEnum.Success:
          setQrLoginModalVisible(false);
          clearInterval(intervalTimer.current);

          if (cookie) {
            localStorage.setItem('cookie', cookie);

            fetchUserInfo(cookie);
          }
          break;
      }
    }

    intervalTimer.current = setInterval(checkQrStatus, 3000);
  }, [qrUniKey]);

  return (
    <Modal
      onCancel={() => {
        setQrLoginModalVisible(false);
        if (intervalTimer) {
          clearInterval(intervalTimer.current);
          intervalTimer.current = undefined;
        }
      }}
      title="二维码登录"
      open={qrLoginModalVisible}
      loading={loading}
      footer={null}
    >
      <>
        {/* 提醒 */}
        <Alert
          message={
            <span className="text-red-200">请使用网易云 App 进行扫一扫 🧹</span>
          }
          type="warning"
          showIcon
          className="my-4"
        />

        {/* 登录二维码 */}
        <div className="flex items-center justify-center">
          <QRCode status={status} value={qrUrl} onRefresh={getQr} />
        </div>
      </>
    </Modal>
  );
});

export default QrLoginModal;
