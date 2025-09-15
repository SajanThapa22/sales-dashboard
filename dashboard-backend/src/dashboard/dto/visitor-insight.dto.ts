import { ApiProperty } from '@nestjs/swagger';

export class VisitorInsightDto {
  @ApiProperty({ example: ['Jan', 'Feb', 'Mar'] })
  months: string[];

  @ApiProperty({
    example: { loyal: [100, 120], newCustomers: [50, 60], unique: [75, 90] },
  })
  series: {
    loyal: number[];
    newCustomers: number[];
    unique: number[];
  };
}
