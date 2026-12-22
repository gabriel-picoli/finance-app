import { Injectable, UnauthorizedException } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"
import { PassportStrategy } from "@nestjs/passport"
import { Request } from "express"
import { Strategy } from "passport-jwt"

interface JwtPayload {
  sub: string
  email: string
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      jwtFromRequest: (req: Request) => {
        return req?.cookies?.access_token ?? null
      },
      ignoreExpiration: false,
      secretOrKey: configService.get<string>("JWT_SECRET") ?? "",
    })
  }

  // o retorno de validate vira req.user em todas as rotas protegidas
  async validate(payload: JwtPayload) {
    if (!payload?.sub) {
      throw new UnauthorizedException()
    }

    return { userId: payload.sub, email: payload.email }
  }
}
