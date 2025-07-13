import axios, { AxiosProgressEvent } from 'axios';
import {
  GetSongDownloadUrlResult,
  LoginStatusResult,
  PlaylistItemType,
  SearchMusicResult,
  SongItemType,
} from './type';
import CryptoJS from 'crypto-js';
import { SoundQualityLevelEnum } from './enum';
import { generateRandomIPv4 } from './utils';

enum UrlEnum {
  Search = '/cloudsearch',
  LoginStatus = '/login/status',
  EmailLogin = '/login',
  GetLoginKey = '/login/qr/key',
  QrImg = '/login/qr/create',
  QrStatusCheck = '/login/qr/check',
  Logout = '/logout',
  GetUserPlaylist = '/user/playlist',
  GetMusicUrl = '/song/url/v1',
  SongDownload = '/song/download/url',
  GetSongInfo = '/api/song/download',
  GetPlaylistSongs = '/playlist/track/all',
  GetPlaylistDetail = '/playlist/detail',
}

export const api = axios.create({
  baseURL: 'https://netease-cloud-music-pupkwki3m-lxdlls-projects.vercel.app',
  withCredentials: true,
});

export const searchMusic = (
  keyword: string,
  limit: number = 10
): Promise<{ data: SearchMusicResult }> => {
  return api.get(
    `${UrlEnum.Search}?keywords=${keyword}&limit=${limit}&realIP=116.25.146.177`
  );
};

export const getLoginStatus = (cookie: string): Promise<LoginStatusResult> => {
  return api.post(`${UrlEnum.LoginStatus}?timestamp=${Date.now()}`, { cookie });
};

export const emailLogin = () => {
  const defaultEmail = 'luxudongg@yeah.net';
  const defaultPassword = 'luxudong58983664.';
  const md5Password = CryptoJS.MD5(defaultPassword).toString();

  return api.get(
    `${UrlEnum.EmailLogin}?email=${defaultEmail}&md5_password=${md5Password}`
  );
};

export const logout = async (): Promise<boolean> => {
  const res = await api.get(`${UrlEnum.Logout}?timestamp=${Date.now()}`);

  return res?.data?.code === 200;
};

export const generateLoginKey = async (): Promise<string | undefined> => {
  const res = await api.get(`${UrlEnum.GetLoginKey}?timestamp=${Date.now()}`);
  return res?.data?.data?.unikey || undefined;
};

export const getQrImg = async (loginKey: string) => {
  const res = await api.get(
    `${UrlEnum.QrImg}?key=${loginKey}&qrimg=true&timestamp=${Date.now()}`
  );
  return {
    // 二维码的 base64 编码
    qrImg: res?.data?.data?.qrimg || undefined,
    // 二维码的 URL 地址
    qrUrl: res?.data?.data?.qrurl || undefined,
  };
};

export const qrStatusCheck = async (
  uniKey: string
): Promise<{
  statusCode: number;
  cookie?: string;
}> => {
  const res = await api.get(
    `${UrlEnum.QrStatusCheck}?key=${uniKey}&timestamp=${Date.now()}`
  );
  const statusCode = res?.data?.code;
  const cookie = res?.data?.cookie;

  return {
    statusCode,
    cookie,
  };
};

export const getMusicUrl = (ids: number[], level: SoundQualityLevelEnum) => {
  return api.get(
    `${UrlEnum.GetMusicUrl}?id=${ids.join(',')}&level=${level}&timestamp=${Date.now()}`
  );
};

export const getUserPlaylist = async (
  uid: number,
  limit: number = 30
): Promise<{
  data: {
    code: number;
    more: boolean;
    playlist: PlaylistItemType[];
  };
}> => {
  return api.get(
    `${UrlEnum.GetUserPlaylist}?uid=${uid}&limit=${limit}&timestamp=${Date.now()}`
  );
};

export const getSongDownloadUrl = async (
  id: number
): Promise<GetSongDownloadUrlResult> => {
  return api.get(
    `${UrlEnum.SongDownload}?id=${id}&br=320000&timestamp=${Date.now()}`
  );
};

export const downloadMusic = async (
  downloadUrl: string,
  onDownloadProgress: (progressEvent: AxiosProgressEvent) => void = () => {}
) => {
  const params = new URLSearchParams();
  params.set('url', downloadUrl);
  params.set('timestamp', Date.now().toString());
  params.set('realIP', generateRandomIPv4());

  return api.get(`${UrlEnum.GetSongInfo}?${params.toString()}`, {
    responseType: 'blob',
    onDownloadProgress,
  });
};

export const getPlaylistSongs = async (
  id: number,
  limit: number = 10
): Promise<{
  data: {
    songs: SongItemType[];
  };
}> => {
  return api.get(
    `${UrlEnum.GetPlaylistSongs}?id=${id}&limit=${limit}&timestamp=${Date.now()}`
  );
};

export const getPlaylistDetail = async (id: number) => {
  return api.get(
    `${UrlEnum.GetPlaylistDetail}?id=${id}&timestamp=${Date.now()}`
  );
};
