/**
 * @author: luxudongg@gmail.com
 * description
 */

import { SongItemType } from '@/type';
import { Col, Row, Table, Image } from 'antd';

interface SongItemProps {
  serialNumber: number;
  song: SongItemType;
}

export default function SongItem(props: SongItemProps) {
  const { song, serialNumber } = props;

  const {
    al: { name: albumName, picUrl, id: albumId },
    ar: artists,
    name: songName,
    dt,
  } = song;
  const artistsName = artists.map((i) => i.name).join('、');

  function formatDuration(ms: number) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n: number) => String(n).padStart(2, '0');

    return hours > 0
      ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
      : `${pad(minutes)}:${pad(seconds)}`;
  }

  return (
    <Row className="mt-4" align="middle">
      {/* 编号 */}
      <Col span={3} className="flex justify-center">
        {serialNumber}
      </Col>

      {/* 歌手、歌曲名称 */}
      <Col span={9}>
        <div className="flex">
          <Image
            key={albumId}
            className="rounded-md"
            src={picUrl}
            width={50}
            height={50}
          />
          <div className="ml-4 flex flex-col">
            <div className="font-[Figtree] text-base font-normal text-white">
              {songName}
            </div>
            <div>{artistsName}</div>
          </div>
        </div>
      </Col>

      {/* 专辑名称 */}
      <Col span={9} className="text-base">
        {albumName}
      </Col>

      {/* 时长 */}
      <Col span={3} className="flex justify-center">
        {formatDuration(dt)}
      </Col>
    </Row>
  );
}
