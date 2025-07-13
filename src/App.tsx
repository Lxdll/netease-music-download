import { useEffect } from 'react';
import Header from './components/Header';
import Operation from './components/Operation';
import { useGlobalStore } from './store';
import { downloadMusic, getLoginStatus, getUserPlaylist } from './api';
import { formatUserInfo } from './utils';
import { Button, Spin } from 'antd';
import { UserInfo } from './type';
import Player from './components/Player';
import Side from './components/Side';

function App() {
  const { setUserInfo, loading, setUserPlaylist } = useGlobalStore();

  const getPlaylist = async (userInfo: UserInfo | null) => {
    if (!userInfo || !userInfo.userId) return;

    const res = await getUserPlaylist(userInfo.userId);
    console.log(
      '%c [ userPlaylist ]',
      'font-size:13px; background:pink; color:#bf2c9f;',
      res
    );

    const playlist = res.data?.playlist || [];
    setUserPlaylist(playlist);
  };

  useEffect(() => {
    (async () => {
      const cookie = localStorage.getItem('cookie') || '';
      const res = await getLoginStatus(cookie);
      console.log(
        '%c [ loginStatus ]',
        'font-size:13px; background:pink; color:#bf2c9f;',
        res
      );
      const userInfo = formatUserInfo(res);
      setUserInfo(userInfo);

      getPlaylist(userInfo);
    })();
  }, []);

  return (
    <Spin spinning={loading}>
      <div className="flex h-screen flex-col">
        {/* <Header />
        <Operation /> */}
        <div className="flex flex-1 overflow-hidden">
          <Side />
          <Operation />
        </div>

        <Player />
      </div>
    </Spin>
  );
}

export default App;
