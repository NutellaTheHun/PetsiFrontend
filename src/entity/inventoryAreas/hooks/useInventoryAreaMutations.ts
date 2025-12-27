import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateInventoryAreaDto,
    InventoryArea,
    UpdateInventoryAreaDto,
} from "../../entityTypes";
import { inventoryAreaDtoConverter } from "../dto-converters/inventoryArea.DtoConverter";
import type { InventoryAreaRenderContext } from "../property-render/InventoryArea.render";

export type InventoryAreaEditContext = Pick<
    InventoryAreaRenderContext,
    "setAreaName"
>;

export type InventoryAreaCreateContext = Pick<
    InventoryAreaRenderContext,
    "setAreaName"
>;

// Context factory functions
const createInventoryAreaEditContext = (
    editInstance: Partial<InventoryArea> | null,
    setEditInstance: (instance: Partial<InventoryArea> | null) => void
): InventoryAreaEditContext => ({
    setAreaName: (name: string) => {
        setEditInstance({ ...editInstance, areaName: name });
    },
});

const createInventoryAreaCreateContext = (
    createInstance: Partial<InventoryArea>,
    setCreateInstance: (instance: Partial<InventoryArea>) => void
): InventoryAreaCreateContext => ({
    setAreaName: (name: string) => {
        setCreateInstance({ ...createInstance, areaName: name });
    },
});

// Entity-specific mutations hook
export function useInventoryAreaMutations() {
    return useEntityMutations<
        InventoryArea,
        CreateInventoryAreaDto,
        UpdateInventoryAreaDto,
        InventoryAreaEditContext,
        InventoryAreaCreateContext
    >({
        endpoint: "/inventory-areas",
        dtoConverter: inventoryAreaDtoConverter,
        createEditContext: createInventoryAreaEditContext,
        createCreateContext: createInventoryAreaCreateContext,
    });
}
