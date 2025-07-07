export type SearchMusicResult = {
  code?: number;
  result?: {
    hasMore: boolean;
    songCount: number;
    songs: SongItemType[];
  };
};
export type SongItemType = {
  id: number;
  name: string;
  dt: number;
  al: {
    id: number;
    name: string;
    picUrl: string;
  };
  ar: ArtistItemType[];
};
export type ArtistItemType = {
  id: number;
  name: string;
};

export type UserInfo = {
  avatarImgId: number;
  avatarUrl: string;
  nickname: string;
  signature: string;
  userName: string;
};
export type LoginStatusResult = {
  data: {
    data: {
      profile: UserInfo;
    };
  };
};
