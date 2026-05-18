import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getStatus() {
    return {
      service: 'tgprojbackend',
      status: 'ok',
      database: 'configured',
    };
  }

  async getDatabaseHealth() {
    const rows = await this.prisma.$queryRaw<Array<{
      current_database: string;
      current_user: string;
    }>>`SELECT current_database(), current_user`;

    const [row] = rows;

    return {
      status: 'ok',
      database: row?.current_database ?? null,
      user: row?.current_user ?? null,
    };
  }

  getUsers() {
    return this.prisma.user.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }
}
