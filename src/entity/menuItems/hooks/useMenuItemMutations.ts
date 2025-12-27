import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateMenuItemDto,
    MenuItem,
    MenuItemCategory,
    MenuItemSize,
    UpdateMenuItemDto,
} from "../../entityTypes";
import { menuItemDtoConverter } from "../dto-converters/menuItem.DtoConverter";
import type { MenuItemRenderContext } from "../property-render/MenuItem.render";

export type MenuItemEditContext = Pick<
    MenuItemRenderContext,
    | "setItemName"
    | "setCategory"
    | "setVeganOption"
    | "setTakeNBakeOption"
    | "setVeganTakeNBakeOption"
    | "setValidSizes"
    | "setIsPOTM"
    | "setIsParbake"
>;

export type MenuItemCreateContext = Pick<
    MenuItemRenderContext,
    | "setItemName"
    | "setCategory"
    | "setVeganOption"
    | "setTakeNBakeOption"
    | "setVeganTakeNBakeOption"
    | "setValidSizes"
    | "setIsPOTM"
    | "setIsParbake"
>;

// Context factory functions
const createMenuItemEditContext = (
    editInstance: Partial<MenuItem> | null,
    setEditInstance: (instance: Partial<MenuItem> | null) => void
): MenuItemEditContext => ({
    setItemName: (name: string) => {
        setEditInstance({ ...editInstance, itemName: name });
    },
    setCategory: (category: MenuItemCategory | null) => {
        setEditInstance({ ...editInstance, category });
    },
    setVeganOption: (veganOption: MenuItem | null) => {
        setEditInstance({
            ...editInstance,
            veganOption: veganOption,
        });
    },
    setTakeNBakeOption: (takeNBakeOption: MenuItem | null) => {
        setEditInstance({
            ...editInstance,
            takeNBakeOption: takeNBakeOption,
        });
    },
    setVeganTakeNBakeOption: (veganTakeNBakeOption: MenuItem | null) => {
        setEditInstance({
            ...editInstance,
            veganTakeNBakeOption: veganTakeNBakeOption,
        });
    },
    setValidSizes: (sizes: MenuItemSize[]) => {
        setEditInstance({
            ...editInstance,
            validSizes: sizes,
        });
    },
    setIsPOTM: (isPOTM: boolean) => {
        setEditInstance({ ...editInstance, isPOTM });
    },
    setIsParbake: (isParbake: boolean) => {
        setEditInstance({ ...editInstance, isParbake });
    },
});

const createMenuItemCreateContext = (
    createInstance: Partial<MenuItem>,
    setCreateInstance: (instance: Partial<MenuItem>) => void
): MenuItemCreateContext => ({
    setItemName: (name: string) => {
        setCreateInstance({ ...createInstance, itemName: name });
    },
    setCategory: (category: MenuItemCategory | null) => {
        setCreateInstance({ ...createInstance, category });
    },
    setVeganOption: (veganOption: MenuItem | null) => {
        setCreateInstance({
            ...createInstance,
            veganOption: veganOption,
        });
    },
    setTakeNBakeOption: (takeNBakeOption: MenuItem | null) => {
        setCreateInstance({
            ...createInstance,
            takeNBakeOption: takeNBakeOption,
        });
    },
    setVeganTakeNBakeOption: (veganTakeNBakeOption: MenuItem | null) => {
        setCreateInstance({
            ...createInstance,
            veganTakeNBakeOption: veganTakeNBakeOption,
        });
    },
    setValidSizes: (sizes: MenuItemSize[]) => {
        setCreateInstance({
            ...createInstance,
            validSizes: sizes,
        });
    },
    setIsPOTM: (isPOTM: boolean) => {
        setCreateInstance({ ...createInstance, isPOTM });
    },
    setIsParbake: (isParbake: boolean) => {
        setCreateInstance({ ...createInstance, isParbake });
    },
});

// Entity-specific mutations hook
export function useMenuItemMutations() {
    return useEntityMutations<
        MenuItem,
        CreateMenuItemDto,
        UpdateMenuItemDto,
        MenuItemEditContext,
        MenuItemCreateContext
    >({
        endpoint: "/menu-items",
        dtoConverter: menuItemDtoConverter,
        createEditContext: createMenuItemEditContext,
        createCreateContext: createMenuItemCreateContext,
    });
}
