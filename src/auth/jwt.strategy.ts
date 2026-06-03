import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from '@nestjs/config'; // Importe o ConfigService
import { UserService } from "src/user/user.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly userService: UserService,
    configService: ConfigService 
  ) {
    const secret = configService.get<string>('JWT_SECRET_KEY');

    if (!secret) {
      throw new Error('FATAL: JWT_SECRET_KEY not found in environment variables.');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret
    });
  }

  // params == JwtPayload
  async validate(payload: { sub: string }) {
    const user = await this.userService.findById(payload.sub);

    if (!user || user.forceLogout) {
       throw new UnauthorizedException('Você precisa fazer login');
    }

    return user;
  }
}