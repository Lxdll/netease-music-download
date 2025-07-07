/**
 * @author: luxudongg@gmail.com
 * 用户信息
 */

import { UserInfo } from '@/type';
import { Avatar, Dropdown, MenuProps, Space } from 'antd';
import LogoutModal, { LogoutHandle } from './LogoutModal';
import { useRef } from 'react';

interface UserProps {
  userInfo: UserInfo | null;
}

export default function User(props: UserProps) {
  const { userInfo } = props;

  const logoutRef = useRef<LogoutHandle>(null);
  if (!userInfo) return null;

  const { avatarImgId, avatarUrl, nickname } = userInfo;

  const items: MenuProps['items'] = [
    {
      key: 'logout',
      label: '退出登录',
      onClick: () => logoutRef.current?.open(),
    },
  ];

  return (
    <>
      <Dropdown menu={{ items }} trigger={['click']}>
        <Space align="center" className="cursor-pointer">
          <Avatar
            key={avatarImgId}
            src={<img src={avatarUrl} alt="avatar" />}
          />
          <span className="text-xs">{nickname}</span>
        </Space>
      </Dropdown>

      <LogoutModal ref={logoutRef} />
    </>
  );
}
