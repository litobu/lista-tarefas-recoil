import { useRecoilState } from "recoil";
import { todoFilterState } from "../atoms/todoFilterAtom";

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(todoFilterState);

  return (
    <div style={{ marginTop: "1rem" }}>
      <button onClick={() => setFilter("all")} disabled={filter === "all"}>
        Todas
      </button>
      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
        style={{ marginLeft: "4px" }}
      >
        Concluídas
      </button>
      <button
        onClick={() => setFilter("pending")}
        disabled={filter === "pending"}
        style={{ marginLeft: "4px" }}
      >
        Pendentes
      </button>
    </div>
  );
}