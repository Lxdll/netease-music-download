/**
 * @author: luxudongg@gmail.com
 * Indicator component to display progress
 */

import { Progress } from 'antd';

interface IndicatorProps {
  progress: number;
}

export default function Indicator({ progress }: IndicatorProps) {
  return (
    <Progress
      type="circle"
      size={20}
      percent={progress}
      // trailColor="red"
      // strokeColor="green"
    />
  );
}
