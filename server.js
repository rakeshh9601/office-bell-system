const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

// Trainee-der initial status (By default Absent)
let trainees = {
    "Rakesh": "Absent",
    "Shiltu": "Absent"
};

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Keu list chaile pathano hobe (Sir ba Admin)
    socket.on('get_trainees', () => {
        socket.emit('update_trainee_list', trainees);
    });

    // Admin jokhon status update korbe
    socket.on('set_status', (data) => {
        trainees[data.name] = data.status;
        // Sobar kache notun list pathano hobe jate real-time update hoy
        io.emit('update_trainee_list', trainees);
    });

    // Call er signal
    socket.on('call_trainee', (data) => {
        io.emit('receive_call', data);
    });
});

// Ekdom nicher part tuku change hobe
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});