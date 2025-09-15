import { ApiProperty } from '@nestjs/swagger';

export class TopProductDto {
  @ApiProperty({ example: 'Home decor range' })
  name: string;

  @ApiProperty({ example: 45 })
  percentage: number;

  @ApiProperty({ example: 30 })
  sales: number;
}
