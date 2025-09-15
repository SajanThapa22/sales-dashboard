import { ApiProperty } from '@nestjs/swagger';
export class MetricDto {
  @ApiProperty() key: string;
  @ApiProperty() label: string;
  @ApiProperty() value: string;
  @ApiProperty() change_percent: number;
  @ApiProperty() change_from?: string;
}
