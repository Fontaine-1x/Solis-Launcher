import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { isApiReachable } from "@/api/endpoints";

const REQUEST_TIMEOUT = 5_000;
const RETRY_INTERVAL = 15_000;

export const useServiceStatus = () => {
  const queries = useQueryClient();
  const wasOffline = useRef(false);

  const { data, dataUpdatedAt, isFetching, refetch } = useQuery({
    queryKey: ["service-status"],
    queryFn: async () => (await isApiReachable(REQUEST_TIMEOUT)) || isApiReachable(REQUEST_TIMEOUT),
    refetchInterval: ({ state }) => (state.data === false ? RETRY_INTERVAL : false),
    refetchOnWindowFocus: false,
  });
  const offline = data === false;

  useEffect(() => {
    if (wasOffline.current && data) queries.invalidateQueries();
    wasOffline.current = offline;
  }, [data, offline, queries]);

  return {
    offline,
    checking: isFetching,
    nextCheck: dataUpdatedAt + RETRY_INTERVAL,
    retry: () => refetch(),
  };
};
