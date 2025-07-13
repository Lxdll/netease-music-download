/**
 *
 * @author: luxudongg@gmail.com
 * description
 */

import { downloadMusic, getMusicUrl, getSongDownloadUrl } from '@/api';
import { ColSpan } from '@/config';
import { SoundQualityLevelEnum, soundQualityLevelOptions } from '@/enum';
import { SongItemType } from '@/type';
import { cn, formatDuration, formatSerialNumber } from '@/utils';
import {
  Col,
  Row,
  message,
  Progress,
  Spin,
  Space,
  Typography,
  Avatar,
} from 'antd';
import { useMemo, useState } from 'react';
import { useGlobalStore } from '@/store';
import Indicator from './Indicator';
import copy from 'copy-to-clipboard';
import PlayIcon from '@/assets/play.svg?react';

interface SongItemProps {
  serialNumber: number;
  song: SongItemType;
  cls?: string;
}

export default function SongItem(props: SongItemProps) {
  const { song, cls, serialNumber } = props;

  const [soundQualityLevel, setSoundQualityLevel] =
    useState<SoundQualityLevelEnum>(SoundQualityLevelEnum.STANDARD);
  const [progress, setProgress] = useState(0);
  console.log(
    '%c [ progress ]',
    'font-size:13px; background:pink; color:#bf2c9f;',
    progress
  );
  const [isHover, setIsHover] = useState(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const { setCurrentPlayingMusic, currentPlayingMusic } = useGlobalStore();

  const { Text } = Typography;

  const {
    id: songId,
    al: { name: albumName, picUrl, id: albumId },
    ar: artists,
    name: songName,
    dt,
    url: songUrl,
  } = song;
  const artistsName = artists.map((i) => i.name).join('、');
  const isPlaying = currentPlayingMusic?.id === songId;

  const download = async () => {
    if (!songUrl) {
      message.error('获取下载链接失败，请稍后再试！');
      return;
    }

    try {
      setIsDownloading(true);

      const response = await downloadMusic(songUrl, (progressEvent) => {
        if (progressEvent.total) {
          const percent = Math.floor(
            (progressEvent.loaded / progressEvent.total) * 100
          );
          setProgress(percent);
        }
      });
      console.log(
        '%c [ response ]',
        'font-size:13px; background:pink; color:#bf2c9f;',
        response
      );

      if (response.data?.type !== 'application/octet-stream') {
        message.error('下载链接无效或已失效，请稍后再试！');
        setIsDownloading(false);
        return;
      }

      const blob = response.data;
      const objectUrl = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = `${songName} - ${artistsName}.mp3`;
      a.click();

      URL.revokeObjectURL(objectUrl);

      message.success(`${songName} 下载成功！`);
    } catch (error) {
      message.error(`${songName} 下载失败！`);
    } finally {
      setIsDownloading(false);
    }
  };

  const playCurrentSong = async () => {
    if (!songUrl) {
      message.error('获取播放链接失败，请稍后再试！');
      return;
    }

    setCurrentPlayingMusic(song);
  };

  return (
    <Spin
      spinning={isDownloading}
      delay={300}
      indicator={
        <div className="flex items-center">
          <Indicator progress={progress} />
        </div>
      }
    >
      <Row
        className={cn(
          'cursor-pointer py-2',
          cls,
          'hover:rounded-xl hover:bg-white hover:shadow-sm',
          isPlaying && 'bg-[#c42926] hover:bg-[#c42926]'
        )}
        align="middle"
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        onDoubleClick={playCurrentSong}
      >
        <Col
          span={ColSpan.SerialNumber}
          className="flex justify-center text-xs text-[#999da7]"
        >
          {isHover ? <PlayIcon /> : formatSerialNumber(serialNumber)}
        </Col>

        {/* 歌手、歌曲名称 */}
        <Col span={ColSpan.SongName}>
          <div className="flex items-center">
            <Avatar key={albumId} src={picUrl} shape="square" size={40} />

            <div
              className={cn(
                'ml-4 flex flex-col font-[Figtree]',
                isPlaying && 'text-white'
              )}
            >
              <Text className="font-normal">{songName}</Text>
              <Text type="secondary">{artistsName}</Text>
            </div>
          </div>
        </Col>

        {/* 歌手名称 */}
        {/* <Col
          span={ColSpan.Artist}
          className={cn('pl-2 text-[#6e6e6e]', isPlaying && 'text-white')}
        >
          {artistsName}
        </Col> */}

        {/* 专辑名称 */}
        <Col
          span={ColSpan.Album}
          className={cn('text-[#6e6e6e]', isPlaying && 'text-white')}
        >
          {albumName}
        </Col>

        <Col span={ColSpan.isFavorite}>love</Col>

        {/* 时长 */}
        <Col
          span={ColSpan.Duration}
          className={cn(
            'flex justify-center text-[#6e6e6e]',
            isPlaying && 'text-white'
          )}
        >
          {isHover ? (
            <span
              className={cn(
                'cursor-pointer text-xs text-[#c5312d]',
                isPlaying && 'text-white'
              )}
              onClick={download}
            >
              下载
            </span>
          ) : (
            formatDuration(dt)
          )}
        </Col>

        {/* <Col>
        <Radio.Group
          value={soundQualityLevel}
          onChange={(e) => setSoundQualityLevel(e.target.value)}
        >
          {soundQualityLevelOptions.slice(0, 3).map((option) => (
            <Radio.Button key={option.value} value={option.value}>
              {option.label}
            </Radio.Button>
          ))}
        </Radio.Group>
      </Col>

      <Col span={2}>
        <Button onClick={download}>下载</Button>
      </Col> */}
      </Row>
    </Spin>
  );
}
