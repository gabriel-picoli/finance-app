import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import * as bcrypt from "bcrypt"

import { PrismaService } from "../prisma/prisma.service"
import type { LoginDTO } from "./dto/login.dto"
import type { RegisterDTO } from "./dto/register.dto"

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDTO) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    })

    if (existing) {
      throw new ConflictException("User already exists.")
    }

    const passwordHash = await bcrypt.hash(dto.password, 10)

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        passwordHash,
      },
    })

    return this.buildToken(user.id, user.email)
  }

  async login(dto: LoginDTO) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    })

    if (!user) {
      throw new UnauthorizedException("Credenciais inválidas.")
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    )

    if (!passwordMatches) {
      throw new UnauthorizedException("Credenciais inválidas.")
    }

    return this.buildToken(user.id, user.email)
  }

  private async buildToken(userId: string, email: string) {
    const token = await this.jwtService.signAsync({
      sub: userId,
      email,
    })

    return { token }
  }
}
