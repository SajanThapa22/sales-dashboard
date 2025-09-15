import { ApiProperty } from '@nestjs/swagger';

export class RevenueDto {
  @ApiProperty({ example: ['Mon', 'Tue', 'Wed'] })
  days: string[];

  @ApiProperty({ example: [12000, 15000, 18000] })
  online: number[];

  @ApiProperty({ example: [5000, 7000, 6000] })
  offline: number[];

  @ApiProperty({ example: [0, 5000, 10000, 15000, 20000] })
  yTicks: number[];
}
