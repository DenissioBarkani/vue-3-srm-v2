import { useQuery } from "@tanstack/vue-query";
import { DB } from "~/lib/appwrite";
import { COLLECTION_DEALS, DB_ID } from "~~/app.constants";
import { KANBAN_DATA } from "./kanban.data";
import type { ICard, IColumn } from "./kanban.types";
import type { IDeal } from "~/types/deals.types";

export function useKanbanQuery() {
    return useQuery({
        queryKey: ["deals"],
        queryFn: () => DB.listDocuments(DB_ID, COLLECTION_DEALS),
        select(data) {
            const newBoord: IColumn[] = KANBAN_DATA.map(column => ({
                ...column,
                items: [],
            }));
            const deals = data.documents as unknown as IDeal[];
            console.log(deals);

            for (const deal of deals) {
                const column = newBoord.find((col) => col.id == deal.status);
                if (column) {
                    column.items.push({
                        $createdAt: deal.$createdAt,
                        id: deal.$id,
                        name: deal.name,
                        price: deal.price,
                        companyName: 'Тест name',
                        // deal.customer.name - разобраться с бд
                        status: column.name,
                    });
                }
            }
            return newBoord
            // deals.forEach
        },
    });
}
