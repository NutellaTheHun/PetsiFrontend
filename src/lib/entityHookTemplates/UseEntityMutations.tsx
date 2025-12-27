import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { $api } from "../app-client";
import type { BaseDtoConverter } from "../dtoConverters/dtoConverter.factory";

export type EntityMutationState = "edit" | "create";

// Base types for any entity
export interface BaseEntity {
    id: number;
}

// Generic DTO types
export interface BaseCreateDto {}
export interface BaseUpdateDto {}

// Generic context types
export interface BaseEditContext {}
export interface BaseCreateContext {}

// Configuration for entity mutations
export interface EntityMutationsConfig<
    TEntity extends BaseEntity,
    TCreateDto extends BaseCreateDto,
    TUpdateDto extends BaseUpdateDto,
    TEditContext extends BaseEditContext,
    TCreateContext extends BaseCreateContext
> {
    endpoint: string;
    dtoConverter?: BaseDtoConverter<TEntity, TCreateDto, TUpdateDto>;
    // Edit context for updating existing entities
    createEditContext: (
        editInstance: Partial<TEntity> | null,
        setEditInstance: (instance: Partial<TEntity> | null) => void
    ) => TEditContext;
    // Create context for creating new entities
    createCreateContext: (
        createInstance: Partial<TEntity>,
        setCreateInstance: (instance: Partial<TEntity>) => void
    ) => TCreateContext;
}

// Return type for the generic mutations hook
export interface UseEntityMutationsReturn<
    TEntity extends BaseEntity,
    TEditContext extends BaseEditContext,
    TCreateContext extends BaseCreateContext
> {
    // Edit state and context for updating
    editContext: TEditContext;
    editInstance: Partial<TEntity> | null;
    setEditInstance: (instance: Partial<TEntity> | null) => void;
    resetEditValues: () => void;

    // Create state and context for creating
    createContext: TCreateContext;
    createInstance: Partial<TEntity>;
    setCreateInstance: (instance: Partial<TEntity>) => void;
    resetCreateValues: () => void;

    // Utility functions
    resetAll: () => void;

    // Raw mutations (for advanced use cases)
    createEntity: () => void;
    updateEntity: () => void;
    deleteEntity: (id: number) => void;
}

export function useEntityMutations<
    TEntity extends BaseEntity,
    TCreateDto extends BaseCreateDto,
    TUpdateDto extends BaseUpdateDto,
    TEditContext extends BaseEditContext,
    TCreateContext extends BaseCreateContext
>(
    config: EntityMutationsConfig<
        TEntity,
        TCreateDto,
        TUpdateDto,
        TEditContext,
        TCreateContext
    >
): UseEntityMutationsReturn<TEntity, TEditContext, TCreateContext> {
    const [editInstance, setEditInstance] = useState<Partial<TEntity> | null>(
        null
    );
    const [originalEditInstance, setOriginalEditInstance] =
        useState<Partial<TEntity> | null>(null);

    const handleSetEditInstance = (instance: Partial<TEntity> | null) => {
        setEditInstance(instance);
        setOriginalEditInstance(instance);
    };

    // set random temp id here? ex: TEMP-h987-nfd23, YES, (toNested dtoConverter factory will assign it to wrapper)
    const [createInstance, setCreateInstance] = useState<Partial<TEntity>>(
        {} as Partial<TEntity>
    );

    const queryClient = useQueryClient();

    // Create contexts using the provided factory functions
    const editContext = config.createEditContext(editInstance, setEditInstance);
    const createContext = config.createCreateContext(
        createInstance,
        setCreateInstance
    );

    // Utility functions
    const resetEditValues = () => {
        setEditInstance(null);
        setOriginalEditInstance(null);
    };
    const resetCreateValues = () => {
        setCreateInstance({} as Partial<TEntity>);
    };
    const resetAll = () => {
        setEditInstance(null);
        setOriginalEditInstance(null);
        setCreateInstance({} as Partial<TEntity>);
    };

    // Refresh function for query invalidation
    const refresh = () =>
        queryClient.invalidateQueries({
            queryKey: ["get", config.endpoint],
        });

    // Mutations with query invalidation
    const createRequest = $api.useMutation("post", config.endpoint as any, {
        onSuccess: () => {
            refresh();
            resetCreateValues();
        },
    });
    const updateRequest = $api.useMutation(
        "patch",
        `${config.endpoint}/{id}` as any,
        {
            onSuccess: () => {
                refresh();
                resetEditValues();
            },
        }
    );
    const deleteRequest = $api.useMutation(
        "delete",
        `${config.endpoint}/{id}` as any,
        {
            onSuccess: refresh,
        }
    );

    // Exposed mutators
    const createEntity = () => {
        if (!createInstance) return;

        if (config.dtoConverter) {
            const createDto = config.dtoConverter.toCreate(createInstance);

            createRequest.mutate({ body: createDto });
        }
    };

    const updateEntity = () => {
        if (!editInstance || !originalEditInstance) return;

        if (config.dtoConverter) {
            const updateDto = config.dtoConverter.toUpdate(
                originalEditInstance,
                editInstance
            );

            updateRequest.mutate({
                params: { path: { id: editInstance.id } },
                body: updateDto,
            });
        }
    };

    const deleteEntity = (id: number) => {
        deleteRequest.mutate({ params: { path: { id } } });
    };

    return {
        editContext,
        editInstance,
        setEditInstance: handleSetEditInstance,
        resetEditValues,
        createContext,
        createInstance,
        setCreateInstance,
        resetCreateValues,
        resetAll,
        createEntity,
        updateEntity,
        deleteEntity,
    };
}
