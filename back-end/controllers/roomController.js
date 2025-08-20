
const createRoom = (req, res) => {
    const { roomName } = req.body;
    
    res.status(201).json({ message: 'Room created', roomName });
  };
  
  const getRooms = (req, res) => {
    
    res.status(200).json({ rooms: [] }); 
  };
  
  module.exports = { createRoom, getRooms };
  