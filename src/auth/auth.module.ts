import { InternalServerErrorException, Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { UserModule } from "src/user/user.module";
import { CommonModule } from "src/common/common.module";
import { JwtModule } from "@nestjs/jwt";
import { JwtStrategy } from "./jwt.strategy";

@Module({
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy],
    imports: [
      UserModule,
      CommonModule,
      
      JwtModule.registerAsync({
        useFactory: () => {
          const secret = process.env.JWT_SECRET_KEY
          const ttl = process.env.JWT_TTL

          if (!secret) throw new InternalServerErrorException('JWT_SECRET not found in .env')
          if (!ttl) throw new InternalServerErrorException('JWT_TTL not found in .env')

          return {
            secret: secret,
            signOptions: {expiresIn: (ttl || '1d') as any}
          }
        }
      })
    ]
})
export class AuthModule {}