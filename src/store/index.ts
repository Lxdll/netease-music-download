import {
  CurrentPlayingMusic,
  PlaylistItemType,
  SearchMusicResult,
  UserInfo,
} from '@/type';
import { create } from 'zustand';

type State = {
  keyword: string;
  searchResult: SearchMusicResult['result'] | null;
  userInfo: UserInfo | null;
  hasLogin: boolean;
  loading: boolean;
  currentPlayingMusic: CurrentPlayingMusic | null;
  userPlaylist: PlaylistItemType[] | null;
};
type Action = {
  setKeyword: (keyword: string) => void;
  setSearchResult: (
    newSearchResult: SearchMusicResult['result'] | null
  ) => void;
  setUserInfo: (newUserInfo: UserInfo | null) => void;
  setLoading: (loading: boolean) => void;
  setCurrentPlayingMusic: (
    newCurrentPlayingMusic: CurrentPlayingMusic | null
  ) => void;
  setUserPlaylist: (newUserPlaylist: PlaylistItemType[] | null) => void;
};
export const useGlobalStore = create<State & Action>((set) => ({
  keyword: '',
  searchResult: null,
  userInfo: null,
  hasLogin: false,
  loading: false,
  currentPlayingMusic: null,
  userPlaylist: [],

  setKeyword: (newKeyword) => {
    set({
      keyword: newKeyword,
    });
  },
  setSearchResult(newSearchResult) {
    set({ searchResult: newSearchResult });
  },
  setUserInfo(newUserInfo) {
    set({ userInfo: newUserInfo, hasLogin: !!newUserInfo });
  },
  setLoading(newLoading) {
    set({ loading: newLoading });
  },
  setCurrentPlayingMusic(newCurrentPlayingMusic) {
    set({ currentPlayingMusic: newCurrentPlayingMusic });
  },
  setUserPlaylist(newUserPlaylist) {
    set({ userPlaylist: newUserPlaylist || [] });
  },
}));
