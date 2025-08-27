import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateOrderContainerItemDto,
    MenuItem,
    MenuItemSize,
    OrderContainerItem,
    OrderMenuItem,
    UpdateOrderContainerItemDto,
} from "../../entityTypes";
import { orderContainerItemDtoConverter } from "../dto-converters/orderContainerItem.DtoConverter";
import type { OrderContainerItemRenderContext } from "../property-render/OrderContainerItem.render";

export type OrderContainerItemEditContext = Pick<
    OrderContainerItemRenderContext,
    "setContainedItem" | "setContainedItemSize" | "setQuantity"
>;

export type OrderContainerItemCreateContext = Pick<
    OrderContainerItemRenderContext,
    | "setContainedItem"
    | "setContainedItemSize"
    | "setQuantity"
    | "setParentOrderItem"
>;

// Context factory functions
const createOrderContainerItemEditContext = (
    editInstance: Partial<OrderContainerItem> | null,
    setEditInstance: (instance: Partial<OrderContainerItem> | null) => void
): OrderContainerItemEditContext => ({
    setContainedItem: (containedItem: MenuItem) => {
        setEditInstance({ ...editInstance, containedItem });
    },
    setContainedItemSize: (containedItemSize: MenuItemSize) => {
        setEditInstance({ ...editInstance, containedItemSize });
    },
    setQuantity: (quantity: number) => {
        setEditInstance({ ...editInstance, quantity });
    },
});

const createOrderContainerItemCreateContext = (
    createInstance: Partial<OrderContainerItem>,
    setCreateInstance: (instance: Partial<OrderContainerItem>) => void
): OrderContainerItemCreateContext => ({
    setParentOrderItem: (parentOrderItem: OrderMenuItem) => {
        setCreateInstance({ ...createInstance, parentOrderItem });
    },
    setContainedItem: (containedItem: MenuItem) => {
        setCreateInstance({ ...createInstance, containedItem });
    },
    setContainedItemSize: (containedItemSize: MenuItemSize) => {
        setCreateInstance({ ...createInstance, containedItemSize });
    },
    setQuantity: (quantity: number) => {
        setCreateInstance({ ...createInstance, quantity });
    },
});

// Entity-specific mutations hook
export function useOrderContainerItemMutations() {
    return useEntityMutations<
        OrderContainerItem,
        CreateOrderContainerItemDto,
        UpdateOrderContainerItemDto,
        OrderContainerItemEditContext,
        OrderContainerItemCreateContext
    >({
        endpoint: "/order-container-items",
        dtoConverter: orderContainerItemDtoConverter,
        createEditContext: createOrderContainerItemEditContext,
        createCreateContext: createOrderContainerItemCreateContext,
    });
}
