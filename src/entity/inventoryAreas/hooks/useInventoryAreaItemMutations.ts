import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateInventoryAreaItemDto,
    InventoryAreaCount,
    InventoryAreaItem,
    InventoryItem,
    InventoryItemSize,
    UpdateInventoryAreaItemDto,
} from "../../entityTypes";
import { inventoryAreaItemDtoConverter } from "../dto-converters/inventoryAreaItem.DtoConverter";
import type { InventoryAreaItemRenderContext } from "../property-render/InventoryAreaItem.render";

export type InventoryAreaItemEditContext = Pick<
    InventoryAreaItemRenderContext,
    "setCountedItem" | "setAmount" | "setCountedItemSize"
>;

export type InventoryAreaItemCreateContext = Pick<
    InventoryAreaItemRenderContext,
    | "setParentInventoryCount"
    | "setCountedItem"
    | "setAmount"
    | "setCountedItemSize"
>;

// Context factory functions
const createInventoryAreaItemEditContext = (
    editInstance: Partial<InventoryAreaItem> | null,
    setEditInstance: (instance: Partial<InventoryAreaItem> | null) => void
): InventoryAreaItemEditContext => ({
    setCountedItem: (countedItem: InventoryItem) => {
        setEditInstance({ ...editInstance, countedItem });
    },
    setAmount: (amount: number) => {
        setEditInstance({ ...editInstance, amount });
    },
    setCountedItemSize: (countedItemSize: InventoryItemSize) => {
        setEditInstance({ ...editInstance, countedItemSize });
    },
});

const createInventoryAreaItemCreateContext = (
    createInstance: Partial<InventoryAreaItem>,
    setCreateInstance: (instance: Partial<InventoryAreaItem>) => void
): InventoryAreaItemCreateContext => ({
    setParentInventoryCount: (parentInventoryCount: InventoryAreaCount) => {
        setCreateInstance({ ...createInstance, parentInventoryCount });
    },
    setCountedItem: (countedItem: InventoryItem) => {
        setCreateInstance({ ...createInstance, countedItem });
    },
    setAmount: (amount: number) => {
        setCreateInstance({ ...createInstance, amount });
    },
    setCountedItemSize: (countedItemSize: InventoryItemSize) => {
        setCreateInstance({ ...createInstance, countedItemSize });
    },
});

// Entity-specific mutations hook
export function useInventoryAreaItemMutations() {
    return useEntityMutations<
        InventoryAreaItem,
        CreateInventoryAreaItemDto,
        UpdateInventoryAreaItemDto,
        InventoryAreaItemEditContext,
        InventoryAreaItemCreateContext
    >({
        endpoint: "/inventory-area-items",
        dtoConverter: inventoryAreaItemDtoConverter,
        createEditContext: createInventoryAreaItemEditContext,
        createCreateContext: createInventoryAreaItemCreateContext,
    });
}
