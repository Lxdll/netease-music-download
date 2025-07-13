/**
 * @author: luxudongg@gmail.com
 * logo text at left top.
 */

import { Tag } from 'antd';
import NeteaseCloudMusicLogo from '@/assets/netease-cloud-music-logo.svg?react';
import { GithubOutlined } from '@ant-design/icons';
import { GITHUB } from '@/config';

export default function Netease() {
  return (
    <div className="sticky top-0 z-50 flex items-center bg-white p-2">
      <NeteaseCloudMusicLogo width={25} height={25} />
      <span className="ml-2 font-medium">网易云音乐</span>
      <Tag
        className="ml-1 cursor-pointer"
        bordered={false}
        icon={<GithubOutlined />}
        onClick={() => window.open(GITHUB, '_blank')}
      >
        @Lxdll
      </Tag>
    </div>
  );
}
