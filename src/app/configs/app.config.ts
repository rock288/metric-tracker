import { registerAs } from '@nestjs/config';

export default registerAs(
  'app',
  (): Record<string, any> => ({
    globalPrefix: process.env.APP_GLOBAL_PREFIX,

    http: {
      port: Number.parseInt(process.env.HTTP_PORT),
    },
    database: {
      mongoUri: process.env.MONGO_URI,
    },
  }),
);
