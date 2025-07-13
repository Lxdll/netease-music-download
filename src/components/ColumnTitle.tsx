/**
 * @author: luxudongg@gmail.com
 * description
 */

import { ColSpan } from '@/config';
import { Col, Row } from 'antd';

export default function ColumnTitle() {
  return (
    <Row className="border-b-[0.5px] py-2 pb-3 text-xs text-[#858895]">
      <Col span={ColSpan.SerialNumber} className="flex justify-center">
        #
      </Col>
      <Col span={ColSpan.SongName} className="text-xs">
        标题
      </Col>
      <Col span={ColSpan.Album} className="text-xs">
        专辑
      </Col>
      <Col span={ColSpan.isFavorite} className="text-xs">
        喜欢
      </Col>
      <Col span={ColSpan.Duration} className="flex justify-center text-xs">
        时长
      </Col>
    </Row>
  );
}
