type TCreateDto<T, C> = (entity: Partial<T>) => C;

type TUpdateDto<T, U> = (entity: Partial<T>, editEntity: Partial<T>) => U;

type NestedDtoResult<C, U> =
    | { mode: "create"; createDto: C }
    | { mode: "update"; id: number; updateDto: U };

export interface BaseDtoConverter<T, C, U> {
    toCreate: (entity: Partial<T>) => C;
    toCreateMany: (entities: Partial<T>[]) => C[];
    toUpdate: (entity: Partial<T>, editEntity: Partial<T>) => U;
}

export interface DtoConverter<T, C, U> extends BaseDtoConverter<T, C, U> {}

export interface NestedDtoConverter<T, C, U> extends BaseDtoConverter<T, C, U> {
    toNested: (
        entity: Partial<T>,
        editEntity: Partial<T>
    ) => NestedDtoResult<C, U>;
    toNestedMany: (
        originalEntities: Partial<T>[],
        editEntities: Partial<T>[]
    ) => NestedDtoResult<C, U>[];
}

export function createDtoConverter<T extends { id: number }, C, U>(
    toCreateDtoFn: TCreateDto<T, C>,
    toUpdateDtoFn: TUpdateDto<T, U>
): DtoConverter<T, C, U> {
    return {
        toCreate: toCreateDtoFn,
        toCreateMany: (entities: Partial<T>[]) => {
            const results: C[] = [];
            for (const entity of entities) {
                results.push(toCreateDtoFn(entity));
            }
            return results;
        },
        toUpdate: toUpdateDtoFn,
    };
}

export function createNestedDtoConverter<T extends { id: number }, C, U>(
    toCreateDtoFn: TCreateDto<T, C>,
    toUpdateDtoFn: TUpdateDto<T, U>
): NestedDtoConverter<T, C, U> {
    return {
        toCreate: toCreateDtoFn,

        toCreateMany: (entities: Partial<T>[]) => {
            const results: C[] = [];
            for (const entity of entities) {
                results.push(toCreateDtoFn(entity));
            }
            return results;
        },

        toUpdate: toUpdateDtoFn,

        // generate createId here? createId: entity.createId
        toNested: (entity, editEntity) => {
            if (entity.id && editEntity) {
                return {
                    mode: "update",
                    id: entity.id,
                    updateDto: toUpdateDtoFn(entity, editEntity),
                };
            } else {
                return {
                    mode: "create",
                    createDto: toCreateDtoFn(entity),
                };
            }
        },

        // generate createId here?
        toNestedMany: (originalEntities, editEntities) => {
            const results: NestedDtoResult<C, U>[] = [];
            const originalMap = new Map(originalEntities.map((e) => [e.id, e]));

            for (const editEntity of editEntities) {
                if (editEntity.id === undefined) {
                    results.push({
                        mode: "create",
                        createDto: toCreateDtoFn(editEntity),
                    });
                } else {
                    const originalEntity = originalMap.get(editEntity.id);
                    if (!originalEntity) {
                        throw new Error(
                            "id of edited instance not found in original array"
                        );
                    }
                    results.push({
                        mode: "update",
                        id: editEntity.id,
                        updateDto: toUpdateDtoFn(originalEntity, editEntity),
                    });
                }
            }
            return results;
        },
    };
}
