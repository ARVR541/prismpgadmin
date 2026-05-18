import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from './../src/prisma.service.js';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let appUrl: string;
  const prismaMock = {
    $queryRaw: jest.fn().mockResolvedValue([
      {
        current_database: 'postgres',
        current_user: 'postgres',
      },
    ]),
    user: {
      findMany: jest.fn().mockResolvedValue([]),
    },
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    await app.listen(0, '127.0.0.1');
    appUrl = await app.getUrl();
  });

  it('/ (GET)', () => {
    return request(appUrl)
      .get('/')
      .expect(200)
      .expect({
        service: 'tgprojbackend',
        status: 'ok',
        database: 'configured',
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
