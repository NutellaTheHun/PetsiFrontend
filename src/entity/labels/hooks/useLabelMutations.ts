import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateLabelDto,
    Label,
    LabelType,
    MenuItem,
    UpdateLabelDto,
} from "../../entityTypes";
import { labelDtoConverter } from "../dto-converters/label.DtoConverter";
import type { LabelRenderContext } from "../property-render/Label.render";

export type LabelEditContext = Pick<
    LabelRenderContext,
    "setMenuItem" | "setImageUrl" | "setLabelType"
>;

export type LabelCreateContext = Pick<
    LabelRenderContext,
    "setMenuItem" | "setImageUrl" | "setLabelType"
>;

// Context factory functions
const createLabelEditContext = (
    editInstance: Partial<Label> | null,
    setEditInstance: (instance: Partial<Label> | null) => void
): LabelEditContext => ({
    setMenuItem: (menuItem: MenuItem) => {
        setEditInstance({ ...editInstance, menuItem });
    },
    setImageUrl: (url: string) => {
        setEditInstance({ ...editInstance, imageUrl: url });
    },
    setLabelType: (labelType: LabelType) => {
        setEditInstance({ ...editInstance, labelType });
    },
});

const createLabelCreateContext = (
    createInstance: Partial<Label>,
    setCreateInstance: (instance: Partial<Label>) => void
): LabelCreateContext => ({
    setMenuItem: (menuItem: MenuItem) => {
        setCreateInstance({
            ...createInstance,
            menuItem,
        });
    },
    setImageUrl: (url: string) => {
        setCreateInstance({ ...createInstance, imageUrl: url });
    },
    setLabelType: (labelType: LabelType) => {
        setCreateInstance({
            ...createInstance,
            labelType,
        });
    },
});

// Entity-specific mutations hook
export function useLabelMutations() {
    return useEntityMutations<
        Label,
        CreateLabelDto,
        UpdateLabelDto,
        LabelEditContext,
        LabelCreateContext
    >({
        endpoint: "/labels",
        dtoConverter: labelDtoConverter,
        createEditContext: createLabelEditContext,
        createCreateContext: createLabelCreateContext,
    });
}
