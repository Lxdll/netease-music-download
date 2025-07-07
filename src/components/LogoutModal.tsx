/**
 * @author: luxudongg@gmail.com
 * 退出登录确认框
 */

import { Modal } from 'antd';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { logout as logoutAPI } from '@/api';
import { useGlobalStore } from '@/store';

export type LogoutHandle = {
  open: () => void;
};

const LogoutModal = forwardRef<LogoutHandle>((_, ref) => {
  const [visible, setVisible] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const { setUserInfo } = useGlobalStore();

  useImperativeHandle(ref, () => ({
    open: () => {
      setVisible(true);
    },
  }));

  const logout = async () => {
    setLoading(true);

    const isLogoutSuccess = await logoutAPI();
    if (isLogoutSuccess) {
      localStorage.removeItem('cookie');
      setUserInfo(null);
      setVisible(false);
    }

    setLoading(false);
  };

  return (
    <Modal
      title="退出登录"
      open={visible}
      okText="确认退出"
      cancelText="取消"
      onOk={logout}
      onCancel={() => setVisible(false)}
      maskClosable={false}
      loading={loading}
    >
      是否确认退出登录？
    </Modal>
  );
});

export default LogoutModal;
