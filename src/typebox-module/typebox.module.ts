import { Module } from "@nestjs/common";
import { TypeboxController } from "./typebox.controller";

@Module({
  controllers: [TypeboxController],
})
export class TypeboxModule {}
