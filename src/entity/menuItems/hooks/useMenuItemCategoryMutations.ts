import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateMenuItemCategoryDto,
    MenuItemCategory,
    UpdateMenuItemCategoryDto,
} from "../../entityTypes";
import { menuItemCategoryDtoConverter } from "../dto-converters/menuItemCategory.DtoConverter";
import type { MenuItemCategoryRenderContext } from "../property-render/MenuItemCategory.render";

export type MenuItemCategoryEditContext = Pick<
    MenuItemCategoryRenderContext,
    "setCategoryName"
>;

export type MenuItemCategoryCreateContext = Pick<
    MenuItemCategoryRenderContext,
    "setCategoryName"
>;

// Context factory functions
const createMenuItemCategoryEditContext = (
    editInstance: Partial<MenuItemCategory> | null,
    setEditInstance: (instance: Partial<MenuItemCategory> | null) => void
): MenuItemCategoryEditContext => ({
    setCategoryName: (name: string) => {
        setEditInstance({ ...editInstance, categoryName: name });
    },
});

const createMenuItemCategoryCreateContext = (
    createInstance: Partial<MenuItemCategory>,
    setCreateInstance: (instance: Partial<MenuItemCategory>) => void
): MenuItemCategoryCreateContext => ({
    setCategoryName: (name: string) => {
        setCreateInstance({ ...createInstance, categoryName: name });
    },
});

// Entity-specific mutations hook
export function useMenuItemCategoryMutations() {
    return useEntityMutations<
        MenuItemCategory,
        CreateMenuItemCategoryDto,
        UpdateMenuItemCategoryDto,
        MenuItemCategoryEditContext,
        MenuItemCategoryCreateContext
    >({
        endpoint: "/menu-item-categories",
        dtoConverter: menuItemCategoryDtoConverter,
        createEditContext: createMenuItemCategoryEditContext,
        createCreateContext: createMenuItemCategoryCreateContext,
    });
}
