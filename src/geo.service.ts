import { Injectable } from '@nestjs/common';
import { ProcessPointsDto, GeoProcessorResponse } from './geo.dto';

type CacheEntry = { key: string; value: GeoProcessorResponse; expiresAt: number };

@Injectable()
export class GeoService {
  private readonly cacheTtlMs = Number(process.env.GEO_CACHE_TTL_MS ?? 60_000);
  private cache = new Map<string, CacheEntry>();

  private get pythonServiceBaseUrl(): string {
    return process.env.GEO_PY_URL ?? 'http://127.0.0.1:8000';
  }

  private buildCacheKey(body: ProcessPointsDto): string {
    // Stable key: points sorted then stringified
    const normalized = {
      points: [...body.points].map((p) => ({ lat: Number(p.lat), lng: Number(p.lng) })),
    };
    return JSON.stringify(normalized);
  }

  private getFromCache(key: string): GeoProcessorResponse | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return undefined;
    }
    return entry.value;
  }

  private setCache(key: string, value: GeoProcessorResponse): void {
    this.cache.set(key, { key, value, expiresAt: Date.now() + this.cacheTtlMs });
  }

  async processPoints(body: ProcessPointsDto): Promise<GeoProcessorResponse> {
    const key = this.buildCacheKey(body);
    const cached = this.getFromCache(key);
    if (cached) return cached;

    const response = await fetch(`${this.pythonServiceBaseUrl}/process`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Error(`Python service error ${response.status}: ${errorText}`);
    }

    const data = (await response.json()) as GeoProcessorResponse;
    this.setCache(key, data);
    return data;
  }
}


