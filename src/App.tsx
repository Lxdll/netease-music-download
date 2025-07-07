import { useEffect } from 'react';
import Header from './components/Header';
import Operation from './components/Operation';
import { useGlobalStore } from './store';
import { getLoginStatus } from './api';
import { formatUserInfo } from './utils';
import { Spin } from 'antd';

function App() {
  const { setUserInfo, loading } = useGlobalStore();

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
    })();
  }, []);

  return (
    <Spin spinning={loading}>
      <div className="flex h-screen flex-col bg-black">
        <Header />
        <Operation />
      </div>
    </Spin>
  );
}

export default App;
