import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateTemplateDto,
    Template,
    UpdateTemplateDto,
} from "../../entityTypes";
import { templateDtoConverter } from "../dto-converters/template.DtoConverter";
import type { TemplateRenderContext } from "../property-render/Template.render";

export type TemplateEditContext = Pick<
    TemplateRenderContext,
    "setTemplateName" | "setIsPie"
>;

export type TemplateCreateContext = Pick<
    TemplateRenderContext,
    "setTemplateName" | "setIsPie"
>;

// Context factory functions
const createTemplateEditContext = (
    editInstance: Partial<Template> | null,
    setEditInstance: (instance: Partial<Template> | null) => void
): TemplateEditContext => ({
    setTemplateName: (name: string) => {
        setEditInstance({ ...editInstance, templateName: name });
    },
    setIsPie: (isPie: boolean) => {
        setEditInstance({ ...editInstance, isPie });
    },
});

const createTemplateCreateContext = (
    createInstance: Partial<Template>,
    setCreateInstance: (instance: Partial<Template>) => void
): TemplateCreateContext => ({
    setTemplateName: (name: string) => {
        setCreateInstance({ ...createInstance, templateName: name });
    },
    setIsPie: (isPie: boolean) => {
        setCreateInstance({ ...createInstance, isPie });
    },
});

// Entity-specific mutations hook
export function useTemplateMutations() {
    return useEntityMutations<
        Template,
        CreateTemplateDto,
        UpdateTemplateDto,
        TemplateEditContext,
        TemplateCreateContext
    >({
        endpoint: "/templates",
        dtoConverter: templateDtoConverter,
        createEditContext: createTemplateEditContext,
        createCreateContext: createTemplateCreateContext,
    });
}
