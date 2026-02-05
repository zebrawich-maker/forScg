import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import { Service } from "../types/Service";
import { ourServiceService } from "../services/ourServiceService";

export default function useServices() {
  return useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: ourServiceService.getAll
  });
}
