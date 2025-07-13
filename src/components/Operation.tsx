/**
 * @author: luxudongg@gmail.com
 * 操作区
 */

import { Outlet } from 'react-router-dom';
import SearchMusicResult from './SearchMusicResult';
import Side from './Side';
import Header from './Header';

export default function Operation() {
  return (
    <div className="h-full w-full overflow-scroll">
      <Header />
      <Outlet />
    </div>
  );
}
