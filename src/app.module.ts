import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AmineAziziModule } from './amineazizi/amineazizi.module';
// We will import the AmineAziziModule later after creating it

@Module({
  imports: [
    // Connection string to local MongoDB and database "entrepriseA"
    MongooseModule.forRoot('mongodb://localhost:27017/entrepriseA'),
    AmineAziziModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}