import { getSongDownloadUrl } from './api';
import {
  GetSongDownloadUrlResult,
  LoginStatusResult,
  SongItemType,
  UserInfo,
} from './type';

export const formatUserInfo = (
  loginStatusResult: LoginStatusResult
): UserInfo | null => {
  const userInfo = loginStatusResult?.data?.data?.profile || null;

  return userInfo
    ? {
        userId: userInfo.userId,
        avatarImgId: userInfo.avatarImgId,
        avatarUrl: userInfo.avatarUrl || '',
        nickname: userInfo.nickname || '',
        signature: userInfo.signature || '',
        userName: userInfo.userName || '',
      }
    : null;
};

export const cn = (...args: (string | undefined | boolean)[]): string => {
  return args
    .filter((arg) => arg && typeof arg === 'string')
    .join(' ')
    .trim();
};

export const constructIdUrlMap = (data: GetSongDownloadUrlResult[]) => {
  const map = new Map();

  data.forEach((item) => {
    const code = item.data?.code;
    const url = item.data?.data?.url;
    const songId = item.data?.data?.id;

    if (code === 200 && url) {
      map.set(songId, url);
    }
  });

  return map;
};

export const formatSongs = (
  songs: SongItemType[],
  idUrlMap: Map<number, string>
): SongItemType[] => {
  return songs.map((song) => {
    const url = idUrlMap.get(song.id) || '';

    return {
      ...song,
      url,
    };
  });
};

export const formatDuration = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  return hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`;
};

export const generateRandomIPv4 = () => {
  function getRandomOctet() {
    return Math.floor(Math.random() * 256); // 0 - 255
  }

  const part1 = getRandomOctet();
  const part2 = getRandomOctet();
  const part3 = getRandomOctet();
  const part4 = getRandomOctet();

  return `${part1}.${part2}.${part3}.${part4}`;
};

export const fillSongUrl = async (
  songs: SongItemType[]
): Promise<SongItemType[]> => {
  const idList = songs.map((song) => song.id);
  const promises = idList.map((id) => getSongDownloadUrl(id));

  const urlsRes = await Promise.all(promises);
  const idUrlMap = constructIdUrlMap(urlsRes);

  return formatSongs(songs, idUrlMap);
};

export const formatDate = (ms: number) => {
  const date = new Date(ms);
  const formatted = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

  return formatted;
};

export const formatSerialNumber = (number: number): string => {
  return number < 10 ? `0${number}` : `${number}`;
};
