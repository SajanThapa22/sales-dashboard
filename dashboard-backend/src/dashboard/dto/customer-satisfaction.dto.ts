import { ApiProperty } from '@nestjs/swagger';

export class CustomerSatisfactionDto {
  @ApiProperty({ example: 3004 })
  lastMonth: number;

  @ApiProperty({ example: 4504 })
  thisMonth: number;
}
