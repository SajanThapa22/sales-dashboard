import { ApiProperty } from '@nestjs/swagger';

export class TargetRealityDto {
  @ApiProperty({ example: ['Jan', 'Feb', 'Mar'] })
  months: string[];

  @ApiProperty({ example: [1200, 1500, 1000] })
  reality: number[];

  @ApiProperty({ example: [1000, 1600, 1400] })
  target: number[];
}
