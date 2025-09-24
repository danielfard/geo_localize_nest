import { Body, Controller, HttpException, HttpStatus, Post } from '@nestjs/common';
import { ApiBadGatewayResponse, ApiBadRequestResponse, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { GeoService } from './geo.service';
import { ProcessPointsDto, GeoProcessorResponse, GeoProcessorResponseDto } from './geo.dto';

@ApiTags('geo')
@Controller('geo')
export class GeoController {
  constructor(private readonly geoService: GeoService) {}

  @Post('process')
  @ApiBody({ type: ProcessPointsDto })
  @ApiOkResponse({ description: 'Computed centroid and bounds', type: GeoProcessorResponseDto })
  @ApiBadRequestResponse({ description: 'Validation failed: points must be a non-empty array of numeric lat/lng' })
  @ApiBadGatewayResponse({ description: 'Upstream Python service error' })
  async process(@Body() body: ProcessPointsDto): Promise<GeoProcessorResponse> {
    try {
      return await this.geoService.processPoints(body);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upstream error';
      throw new HttpException({ message }, HttpStatus.BAD_GATEWAY);
    }
  }
}


