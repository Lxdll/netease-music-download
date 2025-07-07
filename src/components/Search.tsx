/**
 * @author: luxudongg@gmail.com
 * description
 */
import { useGlobalStore } from '@/store';
import { Button, Input } from 'antd';
import { debounce, throttle } from 'lodash';
import { ChangeEvent, useCallback, useMemo } from 'react';
import axios from 'axios';
import { searchMusic } from '@/api';

interface SearchProps {}

export default function Search(props: SearchProps) {
  const { keyword, setKeyword, setSearchResult } = useGlobalStore();

  const debounceOnKeywordChange = useMemo(
    () =>
      debounce(async (newKeyword: string) => {
        if (!newKeyword) return;

        const result = await searchMusic(newKeyword);
        console.log(
          '%c [ searchMusicResults ]',
          'font-size:13px; background:pink; color:#bf2c9f;',
          result
        );

        setSearchResult(result.data);
      }, 200),
    []
  );

  return (
    <Input
      style={{ width: 200 }}
      // className="mt-10"
      value={keyword}
      placeholder="输入要搜索的网易云歌曲"
      onChange={(e) => {
        const newVal = e.target.value;
        setKeyword(newVal);

        debounceOnKeywordChange(newVal);
      }}
    />
  );
}
