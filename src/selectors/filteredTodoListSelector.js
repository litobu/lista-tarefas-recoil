import { selector } from "recoil";
import { todoListState } from "../atoms/todoListAtom";
import { todoFilterState } from "../atoms/todoFilterAtom";

export const filteredTodoListState = selector({
  key: "filteredTodoListState",
  get: ({ get }) => {
    const list = get(todoListState);
    const filter = get(todoFilterState);

    switch (filter) {
      case "completed":
        return list.filter((item) => item.completed);
      case "pending":
        return list.filter((item) => !item.completed);
      default:
        return list;
    }
  },
});