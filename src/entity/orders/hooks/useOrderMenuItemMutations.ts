import { useEntityMutations } from "../../../lib/entityHookTemplates/UseEntityMutations";
import type {
    CreateOrderMenuItemDto,
    MenuItem,
    MenuItemSize,
    Order,
    OrderMenuItem,
    UpdateOrderMenuItemDto,
} from "../../entityTypes";
import { orderMenuItemDtoConverter } from "../dto-converters/orderMenuItem.DtoConverter";
import type { OrderMenuItemRenderContext } from "../property-render/OrderMenuItem.render";

export type OrderMenuItemEditContext = Pick<
    OrderMenuItemRenderContext,
    "setMenuItem" | "setSize" | "setQuantity"
>;

export type OrderMenuItemCreateContext = Pick<
    OrderMenuItemRenderContext,
    "setOrder" | "setMenuItem" | "setSize" | "setQuantity"
>;

// Context factory functions
const createOrderMenuItemEditContext = (
    editInstance: Partial<OrderMenuItem> | null,
    setEditInstance: (instance: Partial<OrderMenuItem> | null) => void
): OrderMenuItemEditContext => ({
    setMenuItem: (menuItem: MenuItem) => {
        setEditInstance({ ...editInstance, menuItem });
    },
    setSize: (size: MenuItemSize) => {
        setEditInstance({ ...editInstance, size });
    },
    setQuantity: (quantity: number) => {
        setEditInstance({ ...editInstance, quantity });
    },
});

const createOrderMenuItemCreateContext = (
    createInstance: Partial<OrderMenuItem>,
    setCreateInstance: (instance: Partial<OrderMenuItem>) => void
): OrderMenuItemCreateContext => ({
    setOrder: (order: Order) => {
        setCreateInstance({ ...createInstance, order });
    },
    setMenuItem: (menuItem: MenuItem) => {
        setCreateInstance({ ...createInstance, menuItem });
    },
    setSize: (size: MenuItemSize) => {
        setCreateInstance({ ...createInstance, size });
    },
    setQuantity: (quantity: number) => {
        setCreateInstance({ ...createInstance, quantity });
    },
});

// Entity-specific mutations hook
export function useOrderMenuItemMutations() {
    return useEntityMutations<
        OrderMenuItem,
        CreateOrderMenuItemDto,
        UpdateOrderMenuItemDto,
        OrderMenuItemEditContext,
        OrderMenuItemCreateContext
    >({
        endpoint: "/order-menu-items",
        dtoConverter: orderMenuItemDtoConverter,
        createEditContext: createOrderMenuItemEditContext,
        createCreateContext: createOrderMenuItemCreateContext,
    });
}
