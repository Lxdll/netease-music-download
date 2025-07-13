/**
 * @author: luxudongg@gmail.com
 * description
 */
import { CaretRightOutlined } from '@ant-design/icons';
import { Image } from 'antd';
import PlayIcon from '@/assets/play.svg?react';

interface AvatarProps {
  src: string;
  showPlayIcon: boolean;
}

export default function Avatar(props: AvatarProps) {
  const { src, showPlayIcon } = props;

  return (
    <div className="relative">
      <Image className="rounded-md" src={src} width={40} height={40}></Image>
      {/* <CaretRightOutlined
        size={100}
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-white"
      /> */}
      {showPlayIcon && (
        <PlayIcon className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white" />
      )}
    </div>
  );
}
