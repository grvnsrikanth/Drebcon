const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Enable CORS
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail', // Use your email service
  auth: {
    user: 'your-email@gmail.com', // Your email address
    pass: 'your-email-password' // Your email password or app-specific password
  }
});

// Endpoint to receive form data
app.post('/send-email', (req, res) => {
  const { name, email, phone, message } = req.body;

  // Set up email data
  const mailOptions = {
    from: email, // Sender address
    to: 'contact@aaapplications.com', // List of recipients
    subject: `New message from ${name}`, // Subject line
    text: `You have a new message from ${name} (${phone}):
    
    Email: ${email}
    
    Message: ${message}`
  };

  // Send mail
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.status(500).send('Error sending email');
    }
    console.log('Email sent: ' + info.response);
    res.status(200).send('Form data received and email sent successfully');
  });
});

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to the server!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
