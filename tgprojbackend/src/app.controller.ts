import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getStatus() {
    return this.appService.getStatus();
  }

  @Get('health/db')
  getDatabaseHealth() {
    return this.appService.getDatabaseHealth();
  }

  @Get('users')
  getUsers() {
    return this.appService.getUsers();
  }
}
