import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHome(): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Salary Alert System</title>
        <!-- Import Socket.io Client Library -->
        <script src="https://cdn.socket.io/4.3.2/socket.io.min.js"></script>
        <script>
          const socket = io('http://localhost:3000');

          socket.on('connect', () => {
            console.log('Connected to server!');
          });

          // Listen for the 'alert' event we defined in the Gateway
          socket.on('alert', (data) => {
            alert(data.message); // Show popup
            document.getElementById('messages').innerHTML += '<p style="color:red; font-weight:bold;">' + data.message + '</p>';
          });
        </script>
      </head>
      <body>
        <h1>Exam Dashboard</h1>
        <p>Waiting for high salary alerts...</p>
        <div id="messages"></div>
      </body>
      </html>
    `;
  }
}