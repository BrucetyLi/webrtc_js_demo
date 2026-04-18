const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

console.log('信令服务器已启动，监听端口 8080');

// 存储已连接的客户端
const clients = new Set();

wss.on('connection', ws => {
  clients.add(ws);
  console.log(`新客户端已连接。当前连接数: ${clients.size}`);

  ws.on('message', message => {
    // 收到消息后，将其广播给所有其他客户端
    clients.forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        // console.log(message);
        client.send(message);
      }
    });
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log(`客户端已断开连接。当前连接数: ${clients.size}`);
  });

  ws.on('error', error => {
    console.error('WebSocket 错误:', error);
  });
});