/**
 * @author: luxudongg@gmail.com
 * 页面主体 Header
 */

import { Button } from 'antd';
import Search from './Search';
import { useRef } from 'react';
import QrLoginModal, { QrLoginModalHandle } from './QrLoginModal';
import { useGlobalStore } from '@/store';
import User from './User';

export default function Header() {
  const qrLoginModalRef = useRef<QrLoginModalHandle>(null);

  const { hasLogin, userInfo } = useGlobalStore();

  return (
    <>
      <div className="flex items-center justify-between bg-[#10828d] p-2 text-white">
        <div>网易云音乐下载</div>

        <Search />

        <div>
          {hasLogin ? (
            <User userInfo={userInfo} />
          ) : (
            <Button
              type="text"
              className="text-white hover:text-white"
              onClick={() => qrLoginModalRef.current?.open()}
            >
              二维码登录
            </Button>
          )}
        </div>
      </div>

      <QrLoginModal ref={qrLoginModalRef} />
    </>
  );
}
