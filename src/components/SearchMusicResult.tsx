/**
 * @author: luxudongg@gmail.com
 * description
 */

import { useGlobalStore } from '@/store';
import { Empty, Image, Table, TableProps, Typography } from 'antd';
import { isEmpty } from 'lodash';
import SongItem from './SongItem';
import { SongItemType } from '@/type';
import ColumnTitle from './ColumnTitle';

interface SearchMusicResultProps {}

type Item = {
  name: string;
};

export default function SearchMusicResult(props: SearchMusicResultProps) {
  const { searchResult } = useGlobalStore();

  if (searchResult?.code !== 200 || isEmpty(searchResult.result))
    // return (
    //   <Empty
    //     // className="h-full"
    //     description={<Typography.Text>暂无更多搜索歌曲</Typography.Text>}
    //   ></Empty>
    // );
    return null;

  const { hasMore, songs, songCount } = searchResult.result;

  const columns: TableProps<SongItemType>['columns'] = [
    {
      width: 5,
      title: '#',
      align: 'center',
      dataIndex: 'index',
      // className: 'bg-black',
    },
    {
      width: 100,
      title: 'Title',
      dataIndex: 'name',
      render: (songName, item) => {
        const {
          al: { name: albumName, picUrl, id: albumId },
          ar: artists,
        } = item;
        const artistsName = artists.map((i) => i.name).join('、');

        return (
          <div className="flex">
            <Image key={albumId} src={picUrl} width={50} height={50} />
            <div className="flex flex-col">
              <div>{songName}</div>
              <div>{artistsName}</div>
            </div>
          </div>
        );
      },
    },
    {
      width: 100,
      title: 'Album',
      dataIndex: 'al',
      render: (al) => {
        const { name } = al;

        return name;
      },
    },
    {
      width: 100,
      title: 'duration',
      dataIndex: 'duration',
    },
  ];

  const dataSource: TableProps<SongItemType>['dataSource'] = songs.map(
    (song, index) => {
      return {
        index: index + 1,
        ...song,
      };
    }
  );

  return (
    <div className="p-2 text-[#B3B3B3]">
      <ColumnTitle />
      {songs.map((song, index) => (
        <SongItem key={song.id} song={song} serialNumber={index + 1} />
      ))}
    </div>
  );
  // return (
  //   <Table
  //     // style={{ backgroundColor: 'black' }}
  //     // rowClassName="bg-black text-white"
  //     // className="bg-black text-white"
  //     dataSource={dataSource}
  //     columns={columns}
  //     // rootClassName="bg-black"
  //     // title={() => {
  //     //   return <div className="bg-black"></div>;
  //     // }}
  //     // rootClassName="bg-black"
  //   />
  // );
}
