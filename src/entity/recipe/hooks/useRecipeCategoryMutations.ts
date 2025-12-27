import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateRecipeCategoryDto,
    RecipeCategory,
    UpdateRecipeCategoryDto,
} from "../../entityTypes";
import { recipeCategoryDtoConverter } from "../dto-converters/recipeCategory.DtoConverter";
import type { RecipeCategoryRenderContext } from "../property-render/RecipeCategory.render";

export type RecipeCategoryEditContext = Pick<
    RecipeCategoryRenderContext,
    "setCategoryName"
>;

export type RecipeCategoryCreateContext = Pick<
    RecipeCategoryRenderContext,
    "setCategoryName"
>;

// Context factory functions
const createRecipeCategoryEditContext = (
    editInstance: Partial<RecipeCategory> | null,
    setEditInstance: (instance: Partial<RecipeCategory> | null) => void
): RecipeCategoryEditContext => ({
    setCategoryName: (name: string) => {
        setEditInstance({ ...editInstance, categoryName: name });
    },
});

const createRecipeCategoryCreateContext = (
    createInstance: Partial<RecipeCategory>,
    setCreateInstance: (instance: Partial<RecipeCategory>) => void
): RecipeCategoryCreateContext => ({
    setCategoryName: (name: string) => {
        setCreateInstance({ ...createInstance, categoryName: name });
    },
});

// Entity-specific mutations hook
export function useRecipeCategoryMutations() {
    return useEntityMutations<
        RecipeCategory,
        CreateRecipeCategoryDto,
        UpdateRecipeCategoryDto,
        RecipeCategoryEditContext,
        RecipeCategoryCreateContext
    >({
        endpoint: "/recipe-categories",
        dtoConverter: recipeCategoryDtoConverter,
        createEditContext: createRecipeCategoryEditContext,
        createCreateContext: createRecipeCategoryCreateContext,
    });
}
