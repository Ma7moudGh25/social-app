import { useQuery, type UseQueryResult } from "@tanstack/react-query";

export function useQueryFetch<T>(queryKey: string, queryFn: () => Promise<T>): UseQueryResult<T, Error>
{
return useQuery({
    queryKey: [queryKey],
    queryFn: queryFn
  });
}
