import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AmineAziziService } from './amineazizi.service';
import { AmineAziziController } from './amineazizi.controller';
import { AmineAzizi, AmineAziziSchema } from './amineazizi.schema';
import { RankMiddleware } from './rank.middleware';
import { SalaryAlertGateway } from '../salary-alert/salary-alert.gateway';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AmineAzizi.name, schema: AmineAziziSchema }]),
  ],
  controllers: [AmineAziziController],
  providers: [AmineAziziService, SalaryAlertGateway], // Add Gateway here
})
export class AmineAziziModule {
  configure(consumer: MiddlewareConsumer) {
    // Q1: Apply Middleware only to the AddEmploye route
    consumer
      .apply(RankMiddleware)
      .forRoutes({ path: 'employees/AddEmploye', method: RequestMethod.POST });
  }
}