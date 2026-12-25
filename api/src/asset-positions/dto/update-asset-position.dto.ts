import { PartialType } from "@nestjs/mapped-types"

import { CreateAssetPositionDTO } from "./create-asset-position.dto"

export class UpdateAssetPositionDTO extends PartialType(
  CreateAssetPositionDTO,
) {}
