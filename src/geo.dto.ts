import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsNumber, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PointDto {
  @ApiProperty({ example: 40.7128, description: 'Latitude in decimal degrees' })
  @IsNumber()
  lat: number;

  @ApiProperty({ example: -74.006, description: 'Longitude in decimal degrees' })
  @IsNumber()
  lng: number;
}

export class ProcessPointsDto {
  @ApiProperty({
    type: [PointDto],
    description: 'Array of coordinate points to process',
    example: [
      { lat: 40.7128, lng: -74.006 },
      { lat: 34.0522, lng: -118.2437 },
    ],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PointDto)
  points: PointDto[];
}

export type GeoProcessorResponse = {
  centroid: { lat: number; lng: number };
  bounds: { north: number; south: number; east: number; west: number };
};

export class CentroidDto {
  @ApiProperty({ example: 37.3825 })
  lat: number;

  @ApiProperty({ example: -96.1248 })
  lng: number;
}

export class BoundsDto {
  @ApiProperty({ example: 40.7128 })
  north: number;

  @ApiProperty({ example: 34.0522 })
  south: number;

  @ApiProperty({ example: -74.006 })
  east: number;

  @ApiProperty({ example: -118.2437 })
  west: number;
}

export class GeoProcessorResponseDto implements GeoProcessorResponse {
  @ApiProperty({ type: CentroidDto })
  centroid: CentroidDto;

  @ApiProperty({ type: BoundsDto })
  bounds: BoundsDto;
}


