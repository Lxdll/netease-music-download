import { SearchMusicResult, UserInfo } from '@/type';
import { create } from 'zustand';

type State = {
  keyword: string;
  searchResult: SearchMusicResult | null;

  userInfo: UserInfo | null;
  hasLogin: boolean;

  loading: boolean;
};
type Action = {
  setKeyword: (keyword: string) => void;
  setSearchResult: (newSearchResult: SearchMusicResult | null) => void;
  setUserInfo: (newUserInfo: UserInfo | null) => void;
  setLoading: (loading: boolean) => void;
};
export const useGlobalStore = create<State & Action>((set) => ({
  keyword: '',
  searchResult: null,
  userInfo: null,
  hasLogin: false,
  loading: false,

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
}));
