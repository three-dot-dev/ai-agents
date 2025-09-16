import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// import * as fs from 'fs';
// import axios from 'axios';
import * as TelegramBot from 'node-telegram-bot-api';
import 'dotenv/config';
import { keyboardMarkup } from './utils/keyboard-markup';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

async function main() {
  //
  const app = await NestFactory.create(AppModule);
  //
  bot.on('message', async (message) => {
    //
    const chatId = message.chat.id;
    console.log({ chatId })
    //
    if (message.text === '/start') {
      const path =
        'https://res.cloudinary.com/drmwcjsgc/video/upload/v1757780379/ravenra-vidio_fskunt.mp4';

      await bot.sendVideo(message.chat.id, path, {
        caption: keyboardMarkup.caption,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: keyboardMarkup.start,
        },
      });

      return;
    }else{
      await bot.sendMessage(chatId, 'No job to execute!')
    }
  })

  //
  await app.listen(process.env.PORT ?? 5001);
  console.log(`ravenra builder is running on: ${await app.getUrl()}`);
}

main();
