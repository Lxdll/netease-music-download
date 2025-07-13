/**
 * @author: luxudongg@gmail.com
 * description
 */

import { useGlobalStore } from '@/store';
import { Button, List } from 'antd';
import { isEmpty } from 'lodash';
import SongItem from './SongItem';
import ColumnTitle from './ColumnTitle';

export default function SearchMusicResult() {
  const { searchResult } = useGlobalStore();
  console.log(
    '%c [ searchResult ]',
    'font-size:13px; background:pink; color:#bf2c9f;',
    searchResult
  );

  if (!searchResult || isEmpty(searchResult.songs)) return null;

  const { hasMore, songs, songCount } = searchResult;

  const loadMore = <Button>loadMore</Button>;

  return (
    <div className="w-full overflow-scroll rounded-2xl bg-white text-[#B3B3B3] shadow-2xl">
      <ColumnTitle />

      <List
        // loading={initLoading}
        size="small"
        className="w-full"
        itemLayout="horizontal"
        loadMore={loadMore}
        dataSource={songs}
        renderItem={(song, index) => (
          <SongItem
            key={song.id}
            song={song}
            cls={index % 2 === 0 ? 'bg-[#fbfbfb]' : 'bg-white'}
          />
        )}
      />
    </div>
  );
}
