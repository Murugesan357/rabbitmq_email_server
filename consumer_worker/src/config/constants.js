import dotenv from 'dotenv';
dotenv.config();

export const RABBITMQ_URL = process.env.RABBITMQ_URL;
export const EMAIL_EXCHANGE = process.env.EMAIL_EXCHANGE;
export const EMAIL_QUEUE = process.env.EMAIL_QUEUE;
export const EMAIL_ROUTING_KEY = process.env.EMAIL_ROUTING_KEY;

// Dead Letter Exchange & Queue Names
export const DLX_NAME = `${EMAIL_EXCHANGE}_dlx`;  // e.g. "email_exchange_dlx"
export const DLQ_NAME = `${EMAIL_QUEUE}_dlq`;

export const EMAIL_TEMPLATES = {
    offers: `
        <!DOCTYPE html>
        <html>
        <head>
        <meta charset="UTF-8" />
        <title>Special Offer</title>
        <style>
            body {font-family: Arial, sans-serif; background-color: #f5f5f5; margin: 0; padding: 0;}
            .container {max-width: 600px; background: #fff; margin: 30px auto; border-radius: 10px; overflow: hidden;}
            .header {background-color: #ff6b6b; color: white; padding: 20px; text-align: center;}
            .content {padding: 25px; text-align: center;}
            .btn {background-color: #ff6b6b; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; display: inline-block;}
            .footer {background-color: #f0f0f0; color: #888; font-size: 13px; text-align: center; padding: 15px;}
        </style>
        </head>
        <body>
        <div class="container">
            <div class="header">
            <h1>🎉 Big Savings Inside!</h1>
            </div>
            <div class="content">
            <p>Enjoy <strong>30% OFF</strong> on your favorite products — limited time only!</p>
            <a href="#" class="btn">Shop Now</a>
            <p style="margin-top:20px;">Hurry! Offer ends soon.</p>
            </div>
            <div class="footer">
            <p>You received this email because you subscribed to our offers.</p>
            </div>
        </div>
        </body>
        </html>
    `,
    newLaunch: `<!DOCTYPE html>
        <html>
        <head>
        <meta charset="UTF-8">
        <title>New Launch</title>
        <style>
            body {margin:0; font-family:'Segoe UI',sans-serif; background:#f7f7f7;}
            .container {max-width:600px; margin:30px auto; background:#fff; border-radius:10px; overflow:hidden;}
            .banner {background:#1e88e5; color:#fff; text-align:center; padding:30px 20px;}
            .content {padding:25px; text-align:center;}
            .btn {background:#1e88e5; color:white; padding:12px 30px; border-radius:6px; text-decoration:none;}
            .footer {text-align:center; color:#888; font-size:13px; background:#f1f1f1; padding:15px;}
        </style>
        </head>
        <body>
        <div class="container">
            <div class="banner">
            <h1>🚀 Introducing Our Latest Product</h1>
            <p>Experience innovation like never before.</p>
            </div>
            <div class="content">
            <img src="https://via.placeholder.com/500x200" alt="Product Image" style="width:100%; border-radius:8px;">
            <p style="margin:20px 0;">We’re thrilled to unveil our new product line designed to make your life easier, smarter, and more connected.</p>
            <a href="#" class="btn">Learn More</a>
            </div>
            <div class="footer">
            <p>Stay tuned for more exciting updates!</p>
            </div>
        </div>
        </body>
        </html>
    `,
    announcement: `<!DOCTYPE html>
        <html>
        <head>
        <meta charset="UTF-8">
        <title>Important Update</title>
        <style>
            body {margin:0; font-family:Arial, sans-serif; background:#eef2f7;}
            .container {max-width:600px; margin:30px auto; background:#fff; border-radius:8px; overflow:hidden;}
            .header {background:#34495e; color:#fff; text-align:center; padding:25px;}
            .content {padding:25px;}
            .btn {background:#34495e; color:#fff; padding:10px 25px; text-decoration:none; border-radius:4px; display:inline-block;}
            .footer {text-align:center; color:#777; font-size:13px; background:#f3f3f3; padding:15px;}
        </style>
        </head>
        <body>
        <div class="container">
            <div class="header">
            <h2>📢 We’ve Made Some Exciting Updates!</h2>
            </div>
            <div class="content">
            <p>Hello there,</p>
            <p>We’ve improved our platform with new features and performance upgrades to serve you better.</p>
            <ul style="color:#444; line-height:1.6;">
                <li>⚡ Faster load times</li>
                <li>🔒 Enhanced security</li>
                <li>💡 New intuitive dashboard</li>
            </ul>
            <p style="text-align:center;">
                <a href="#" class="btn">Check it Out</a>
            </p>
            </div>
            <div class="footer">
            <p>Thanks for being a valued user of our service.</p>
            </div>
        </div>
        </body>
        </html>
        `
}
