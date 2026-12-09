import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Products API')
    .setDescription('Lab 5 - Keycloak Auth')
    .setVersion('1.0')
    .addBearerAuth()
    .addOAuth2({
      type: 'oauth2',
      flows: {
        clientCredentials: {
          tokenUrl: 'http://localhost:8080/realms/Demo-Realm/protocol/openid-connect/token',
          scopes: { openid: 'openid', profile: 'profile' },
        },
        authorizationCode: {
          authorizationUrl: 'http://localhost:8080/realms/Demo-Realm/protocol/openid-connect/auth',
          tokenUrl: 'http://localhost:8080/realms/Demo-Realm/protocol/openid-connect/token',
          scopes: { openid: 'openid', profile: 'profile', email: 'email' },
        },
      },
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      oauth: {
        clientId: 'products-app',
        clientSecret: 'QmgDJ9xkiUKy4SkHwStRjQfJHxxBlWv7',
        usePkceWithAuthorizationCodeGrant: true,
      },
    },
  });

  await app.listen(3000);
}
bootstrap();