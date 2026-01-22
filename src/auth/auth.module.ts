import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from "src/user/user.module";
import { PrismaModule } from "src/prisma/prisma.module";
import { AuthGuard } from "src/guards/auth.guard";

@Module({
  imports: [JwtModule.register({
    secret: "+[c!}hg)#V3(kn[gHDbY%e7'de(Wpl6A"
  }),
    UserModule,
    PrismaModule
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard],
  exports: [],
})

export class AuthModule {

}