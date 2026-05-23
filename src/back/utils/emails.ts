const nodemailer = require('nodemailer');

interface iOptions {
    email: string;
    subject: string;
    message: string;
    html?: string;
}

export const sendEmail = async (options:iOptions) => {
    
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USERNAME,
            pass: process.env.EMAIL_PASSWORD 
        }
    });

    const emailOptions = {
        from: 'Konstantin Kim <constant60003@gmail.com>',
        to: options.email,
        subject: options.subject,
        text: options.message,
    }

    await transporter.sendMail(emailOptions);

};