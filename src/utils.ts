import { LoginStatusResult, UserInfo } from './type';

export const formatUserInfo = (
  loginStatusResult: LoginStatusResult
): UserInfo | null => {
  const userInfo = loginStatusResult?.data?.data?.profile || null;

  return userInfo
    ? {
        avatarImgId: userInfo.avatarImgId,
        avatarUrl: userInfo.avatarUrl || '',
        nickname: userInfo.nickname || '',
        signature: userInfo.signature || '',
        userName: userInfo.userName || '',
      }
    : null;
};
