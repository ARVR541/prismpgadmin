import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let appController: AppController;
  let appService: {
    getStatus: jest.Mock;
  };

  beforeEach(async () => {
    appService = {
      getStatus: jest.fn().mockReturnValue({
        service: 'tgprojbackend',
        status: 'ok',
        database: 'configured',
      }),
    };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: appService,
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return API status payload', () => {
      expect(appController.getStatus()).toEqual({
        service: 'tgprojbackend',
        status: 'ok',
        database: 'configured',
      });
    });
  });
});
