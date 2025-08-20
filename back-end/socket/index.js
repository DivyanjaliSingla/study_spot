const Message = require('../models/Message');

function setupSocket(io) {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join_room', (roomId, userId) => {
      socket.join(roomId);
      io.to(roomId).emit('user_joined', userId);
    });

    socket.on('leave_room', (roomId, userId) => {
      socket.leave(roomId);
      io.to(roomId).emit('user_left', userId);
    });

    socket.on('send_message', async ({ roomId, message, userId }) => {
      const newMessage = new Message({ content: message, sender: userId, room: roomId });
      await newMessage.save();
      io.to(roomId).emit('receive_message', { message: newMessage.content, userId });
    });

    socket.on('video_stream', (roomId, videoStream) => {
      io.to(roomId).emit('receive_video_stream', videoStream);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
}

module.exports = setupSocket;
