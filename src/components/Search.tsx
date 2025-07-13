/**
 * @author: luxudongg@gmail.com
 * description
 */
import { useGlobalStore } from '@/store';
import { Input, message } from 'antd';
import { debounce } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { getSongDownloadUrl, searchMusic } from '@/api';
import { constructIdUrlMap, fillSongUrl, formatSongs } from '@/utils';

export default function Search() {
  const { keyword, setKeyword, setSearchResult, setLoading } = useGlobalStore();

  const [currentKeyword, setCurrentKeyword] = useState<string>('');

  // useEffect(() => {
  //   const defaultKeyword = '1';
  //   setKeyword(defaultKeyword);
  //   debounceOnKeywordChange(defaultKeyword);
  // }, []);

  const fetchMusicUrl = async (idList: number[]) => {
    const promises = idList.map((id) => getSongDownloadUrl(id));
    const urls = await Promise.all(promises);

    return urls;
  };

  const onKeywordChange = async (newKeyword: string) => {
    if (newKeyword === keyword) return;

    try {
      setLoading(true);
      setKeyword(newKeyword);

      const result = await searchMusic(newKeyword);
      const songs = await fillSongUrl(result.data?.result?.songs || []);

      setSearchResult({
        hasMore: result.data?.result?.hasMore || false,
        songs,
        songCount: result.data?.result?.songCount || 0,
      });
    } catch (error) {
      message.error('搜索失败，请稍后再试！');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    const key = e.key;

    if (key === 'Enter') {
      onKeywordChange(currentKeyword);
    }
  };

  return (
    <Input
      style={{ width: 200 }}
      // className="mt-10"
      value={currentKeyword}
      placeholder="输入要搜索的网易云歌曲"
      onKeyDown={handleKeyDown}
      onChange={(e) => {
        const newVal = e.target.value;
        setCurrentKeyword(newVal);

        // debounceOnKeywordChange(newVal);
      }}
    />
  );
}
