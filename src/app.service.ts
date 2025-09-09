import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
  return '<h1>Bienvenido a la API de la Academia</h1>';
  }
}
