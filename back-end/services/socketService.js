
let activeUsers = [];

const handleSocketConnection = (socket, io) => {
  socket.on('join_room', (roomId, userId) => {
    socket.join(roomId);
    activeUsers.push({ roomId, userId, socketId: socket.id });
    console.log(`User ${userId} joined room ${roomId}`);

    io.to(roomId).emit('user_joined', userId);
  });

  socket.on('send_message', (roomId, message, userId) => {
    io.to(roomId).emit('receive_message', { message, userId });
  });

  socket.on('leave_room', (roomId, userId) => {
    socket.leave(roomId);
    activeUsers = activeUsers.filter(user => user.socketId !== socket.id);
    console.log(`User ${userId} left room ${roomId}`);
    io.to(roomId).emit('user_left', userId);
  });

  socket.on('video_stream', (roomId, videoStream) => {
    io.to(roomId).emit('receive_video_stream', videoStream);
  });
};

module.exports = { handleSocketConnection };
