/**
 * @author: luxudongg@gmail.com
 * description
 */

import { getUserPlaylist } from '@/api';
import { useGlobalStore } from '@/store';
import { UserInfo } from '@/type';
import { MailOutlined } from '@ant-design/icons';
import { Image, Menu, MenuItemProps, Typography } from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Netease from './Netease';

interface SideProps {}

export default function Side(props: SideProps) {
  const [current, setCurrent] = useState('sub1');

  const { userPlaylist } = useGlobalStore();
  const navigate = useNavigate();
  const { Paragraph, Text } = Typography;

  const items = [
    {
      key: 'sub1',
      label: '推荐',
      icon: <MailOutlined />,
    },
    {
      key: 'sub2',
      label: '我喜欢的音乐',
      icon: <MailOutlined />,
      onClick: () => {
        navigate('/recommend');
      },
    },
    ...(userPlaylist || []).map((p) => {
      const { coverImgUrl } = p;
      return {
        key: p.id.toString(),
        label: (
          <Paragraph className="ml-2" ellipsis={{ rows: 1 }}>
            {p.name}
          </Paragraph>
        ),
        onClick: () => {
          navigate(`/playlist/${p.id}`);
          setCurrent(p.id.toString());
        },
        icon: (
          <Image
            className="rounded-sm"
            src={coverImgUrl}
            width={30}
            height={30}
          />
        ),
      };
    }),
  ];

  const onClick = () => {};
  return (
    <div className="flex w-1/6 flex-col overflow-scroll">
      <Netease />

      <Menu
        theme="light"
        onClick={onClick}
        className="h-full"
        // style={{ width: 256 }}
        defaultOpenKeys={['sub1']}
        selectedKeys={[current]}
        mode="inline"
        items={items}
      />
    </div>
  );
}
