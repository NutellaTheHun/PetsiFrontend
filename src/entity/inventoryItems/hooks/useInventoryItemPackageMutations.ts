import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateInventoryItemPackageDto,
    InventoryItemPackage,
    UpdateInventoryItemPackageDto,
} from "../../entityTypes";
import { inventoryItemPackageDtoConverter } from "../dto-converters/inventoryItemPackage.DtoConverter";
import type { InventoryItemPackageRenderContext } from "../property-render/InventoryItemPackage.render";

export type InventoryItemPackageEditContext = Pick<
    InventoryItemPackageRenderContext,
    "setPackageName"
>;

export type InventoryItemPackageCreateContext = Pick<
    InventoryItemPackageRenderContext,
    "setPackageName"
>;

// Context factory functions
const createInventoryItemPackageEditContext = (
    editInstance: Partial<InventoryItemPackage> | null,
    setEditInstance: (instance: Partial<InventoryItemPackage> | null) => void
): InventoryItemPackageEditContext => ({
    setPackageName: (name: string) => {
        setEditInstance({ ...editInstance, packageName: name });
    },
});

const createInventoryItemPackageCreateContext = (
    createInstance: Partial<InventoryItemPackage>,
    setCreateInstance: (instance: Partial<InventoryItemPackage>) => void
): InventoryItemPackageCreateContext => ({
    setPackageName: (name: string) => {
        setCreateInstance({ ...createInstance, packageName: name });
    },
});

// Entity-specific mutations hook
export function useInventoryItemPackageMutations() {
    return useEntityMutations<
        InventoryItemPackage,
        CreateInventoryItemPackageDto,
        UpdateInventoryItemPackageDto,
        InventoryItemPackageEditContext,
        InventoryItemPackageCreateContext
    >({
        endpoint: "/inventory-item-packages",
        dtoConverter: inventoryItemPackageDtoConverter,
        createEditContext: createInventoryItemPackageEditContext,
        createCreateContext: createInventoryItemPackageCreateContext,
    });
}
