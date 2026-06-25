import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

/**
 * End-to-end tests for the NestJS application.
 *
 * These tests create a real NestJS application instance and send
 * HTTP requests through its underlying HTTP server.
 */
describe('AppController (e2e)', () => {
  /**
   * NestJS application used by each test.
   */
  let app: INestApplication<App>;

  /**
   * Creates and initializes a fresh application before every test.
   */
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  /**
   * Closes the NestJS application after every test.
   *
   * This releases resources held by the application and prevents
   * Jest from remaining open after the tests finish.
   */
  afterEach(async () => {
    await app.close();
  });

  /**
   * Verifies that the health endpoint reports a successful response.
   */
  it('/health (GET)', async () => {
    await request(app.getHttpServer()).get('/health').expect(200).expect('OK');
  });
});
