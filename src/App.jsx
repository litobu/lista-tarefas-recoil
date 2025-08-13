import { RecoilRoot } from "recoil";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import "./index.css";

export default function App() {
  return (
    <RecoilRoot>
      <div style={{ padding: "2rem", maxWidth: "500px", margin: "auto" }}>
        <h1>Gerenciador de Tarefas</h1>
        <TodoInput />
        <TodoFilters />
        <TodoList />
      </div>
    </RecoilRoot>
  );
}