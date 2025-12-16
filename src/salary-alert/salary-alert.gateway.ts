import { WebSocketGateway, WebSocketServer, OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AmineAzizi, AmineAziziDocument } from '../amineazizi/amineazizi.schema';

@WebSocketGateway({ cors: true })
export class SalaryAlertGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  constructor(
    @InjectModel(AmineAzizi.name) private amineModel: Model<AmineAziziDocument>
  ) {}

  // This runs automatically when a user opens localhost:3000
  async handleConnection(client: Socket) {
    const count = await this.amineModel.countDocuments({ Salary: { $gt: 4000 } });
    
    if (count > 0) {
      // Emit only to the specific user who just connected
      client.emit('alert', { 
        message: `${count} employee(s) have a salary that exceed 4000dt` 
      });
    }
  }

  // This runs when the Service calls it (after Add/Update)
  sendHighSalaryAlert(count: number) {
    this.server.emit('alert', { 
      message: `${count} employee(s) have a salary that exceed 4000dt` 
    });
  }
}