import axios from 'axios';
import { LoginStatusResult, SearchMusicResult } from './type';
import CryptoJS from 'crypto-js';

enum UrlEnum {
  Search = '/cloudsearch',
  LoginStatus = '/login/status',
  EmailLogin = '/login',
  GetLoginKey = '/login/qr/key',
  QrImg = '/login/qr/create',
  QrStatusCheck = '/login/qr/check',
  Logout = '/logout',
}

export const api = axios.create({
  baseURL: 'https://netease-cloud-music-brxsrgfut-lxdlls-projects.vercel.app',
  withCredentials: true,
});

export const searchMusic = (
  keyword: string
): Promise<{ data: SearchMusicResult }> => {
  return api.get(`${UrlEnum.Search}?keywords=${keyword}`);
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
