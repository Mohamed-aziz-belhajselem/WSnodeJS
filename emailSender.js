

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "2pac24089@gmail.com",
    pass: "your_app_password",
  },
});

const mailOptions = {
  from: "2pac24089@gmail.com",
  to: "2pac24089@gmail.com",
  subject: "Test Email",
  text: "Hello from Node.js!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log("Email sent: " + info.response);
  }
});

