import { http } from "./http";

export function createResourceApi(collection) {
    return {
        list: (query = {}) => {
            const qs = new URLSearchParams(query).toString();
            return http(`/${collection}${qs ? `?${qs}` : ""}`);

        },
        create: (item) => http(`/${collection}`, {method: "POST", body: item}),
        update: (id, changes) =>
            http(`/${collection}/${id}`, { method: "PATCH", body: changes }),
        remove: (id) => http(`/${collection}/${id}`, { method: "DELETE"}),
    };
}