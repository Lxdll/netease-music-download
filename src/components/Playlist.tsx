/**
 * @author: luxudongg@gmail.com
 * description
 */

import { getPlaylistDetail, getPlaylistSongs } from '@/api';
import { SongItemType } from '@/type';
import { fillSongUrl, formatDate } from '@/utils';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SongItem from './SongItem';
import { useGlobalStore } from '@/store';
import { Avatar, Image, Space, Typography } from 'antd';
import ColumnTitle from './ColumnTitle';

interface PlaylistProps {}

export default function Playlist(props: PlaylistProps) {
  const [songs, setSongs] = useState<SongItemType[]>([]);
  const { playlistId } = useParams<{ playlistId: string }>();
  const { userPlaylist } = useGlobalStore();

  const { Text } = Typography;

  const currentPlaylist = userPlaylist?.find((i) => +i.id === +playlistId!);
  const { coverImgUrl, name, id, createTime, creator } = currentPlaylist || {};

  const fetchPlaylist = async () => {
    const result = await getPlaylistSongs(+playlistId!);
    console.log(
      '%c [ result ]',
      'font-size:13px; background:pink; color:#bf2c9f;',
      result
    );

    const songs = await fillSongUrl(result.data?.songs || []);

    setSongs(songs);
  };

  // const fetchPlaylistDetail = async () => {
  //   const detail = await getPlaylistDetail(+playlistId!);
  //   console.log(
  //     '%c [ detail ]',
  //     'font-size:13px; background:pink; color:#bf2c9f;',
  //     detail
  //   );
  // };

  useEffect(() => {
    if (!playlistId) return;

    // fetchPlaylistDetail();
    fetchPlaylist();
  }, [playlistId]);

  return (
    <div className="p-10">
      <div className="flex">
        <Image
          src={coverImgUrl}
          width={200}
          height={200}
          className="rounded-xl"
          preview={false}
        />

        <div className="ml-8 flex flex-col">
          <span className="text-2xl font-bold">{name}</span>

          <Space className="mt-4 flex items-center">
            <Avatar src={creator?.avatarUrl} size={25} />
            <Text className="text-xs text-[#7b8194]">{creator?.nickname}</Text>
            <Text className="text-xs" type="secondary">
              {formatDate(createTime || 0)} 创建
            </Text>
          </Space>
        </div>
      </div>

      <div className="mt-8">
        <ColumnTitle />
        {songs.map((song, index) => (
          <SongItem song={song} serialNumber={index + 1} />
        ))}
      </div>
    </div>
  );
}
