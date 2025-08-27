import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateInventoryAreaCountDto,
    InventoryArea,
    InventoryAreaCount,
    UpdateInventoryAreaCountDto,
} from "../../entityTypes";
import { inventoryAreaCountDtoConverter } from "../dto-converters/inventoryAreaCount.DtoConverter";
import type { InventoryAreaCountRenderContext } from "../property-render/InventoryAreaCount.render";

export type InventoryAreaCountEditContext = Pick<
    InventoryAreaCountRenderContext,
    "setInventoryArea"
>;

export type InventoryAreaCountCreateContext = Pick<
    InventoryAreaCountRenderContext,
    "setInventoryArea"
>;

// Context factory functions
const createInventoryAreaCountEditContext = (
    editInstance: Partial<InventoryAreaCount> | null,
    setEditInstance: (instance: Partial<InventoryAreaCount> | null) => void
): InventoryAreaCountEditContext => ({
    setInventoryArea: (inventoryArea: InventoryArea) => {
        setEditInstance({ ...editInstance, inventoryArea });
    },
});

const createInventoryAreaCountCreateContext = (
    createInstance: Partial<InventoryAreaCount>,
    setCreateInstance: (instance: Partial<InventoryAreaCount>) => void
): InventoryAreaCountCreateContext => ({
    setInventoryArea: (inventoryArea: InventoryArea) => {
        setCreateInstance({ ...createInstance, inventoryArea });
    },
});

// Entity-specific mutations hook
export function useInventoryAreaCountMutations() {
    return useEntityMutations<
        InventoryAreaCount,
        CreateInventoryAreaCountDto,
        UpdateInventoryAreaCountDto,
        InventoryAreaCountEditContext,
        InventoryAreaCountCreateContext
    >({
        endpoint: "/inventory-area-counts",
        dtoConverter: inventoryAreaCountDtoConverter,
        createEditContext: createInventoryAreaCountEditContext,
        createCreateContext: createInventoryAreaCountCreateContext,
    });
}
