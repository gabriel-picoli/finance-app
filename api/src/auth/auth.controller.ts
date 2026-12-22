import { Body, Controller, Post, Res } from "@nestjs/common"
import type { Response } from "express"
import { AuthService } from "./auth.service"
import { LoginDTO } from "./dto/login.dto"
import { RegisterDTO } from "./dto/register.dto"

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register(
    @Body() dto: RegisterDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token } = await this.authService.register(dto)

    this.setCookie(res, token)

    return { message: "Success" }
  }

  @Post("login")
  async login(
    @Body() dto: LoginDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token } = await this.authService.login(dto)

    this.setCookie(res, token)

    return { message: "Success" }
  }

  private setCookie(res: Response, token: string) {
    res.cookie("access_token", token, {
      httpOnly: true,
      secure: false, // true em prod
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
    })
  }
}
