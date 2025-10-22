import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  
const app = await NestFactory.createMicroservice<MicroserviceOptions>(
  AppModule,
  {
    transport: Transport.RMQ,
    options: {
      urls: [
        "amqps://yssmohlb:jZjn4AS7PlXkBFMdFEt-53ju9cx4mGQt@beaver.rmq.cloudamqp.com/yssmohlb",
      ],
      queue: "products_queue",
      queueOptions: {
        durable: false,
      },
    },
  }
);
app.listen()

}
bootstrap();
