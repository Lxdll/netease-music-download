/**
 * @author: luxudongg@gmail.com
 * description
 */

import { Col, Row } from 'antd';

export default function ColumnTitle() {
  return (
    <Row className="border-b border-[#ccc] py-4 text-base font-bold">
      <Col span={3} className="flex justify-center">
        #
      </Col>
      <Col span={9}>Title</Col>
      <Col span={9}>Album</Col>
      <Col span={3} className="flex justify-center">
        Duration
      </Col>
    </Row>
  );
}
