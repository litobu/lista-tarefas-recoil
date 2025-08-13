import { useRecoilState } from "recoil";
import { todoListState } from "../atoms/todoListAtom";

export default function TodoItem({ item }) {
  const [todoList, setTodoList] = useRecoilState(todoListState);

  const toggleComplete = () => {
    setTodoList(
      todoList.map((t) =>
        t.id === item.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const removeItem = () => {
    setTodoList(todoList.filter((t) => t.id !== item.id));
  };

  return (
    <li>
      <span
        style={{
          textDecoration: item.completed ? "line-through" : "none",
          marginRight: "8px",
        }}
      >
        {item.text}
      </span>
      <button onClick={toggleComplete}>
        {item.completed ? "Desmarcar" : "Concluir"}
      </button>
      <button onClick={removeItem} style={{ marginLeft: "4px" }}>
        Remover
      </button>
    </li>
  );
}