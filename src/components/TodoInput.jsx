import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { todoListState } from "../atoms/todoListAtom";

export default function TodoInput() {
  const [text, setText] = useState("");
  const setTodoList = useSetRecoilState(todoListState);

  const addTodo = () => {
    if (!text.trim()) return;
    setTodoList((oldList) => [
      ...oldList,
      { id: Date.now(), text, completed: false },
    ]);
    setText("");
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <input
        type="text"
        value={text}
        placeholder="Digite uma tarefa..."
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTodo}>Adicionar</button>
    </div>
  );
}