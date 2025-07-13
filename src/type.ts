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
  url?: string;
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
  userId: number;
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

export interface CurrentPlayingMusic extends SongItemType {
  // url: string;
}

export interface GetSongDownloadUrlResult {
  data: {
    code: number;
    data: {
      id: number;
      url: string;
    };
  };
}

export interface PlaylistItemType {
  coverImgUrl: string;
  name: string;
  id: number;
  createTime: number;
  playCount: number;
  creator: {
    nickname: string;
    avatarUrl: string;
  };
}
