import styles from './form.module.css';
import { useState } from 'react';
import expressiveImg from './assets/licensed-image.jpg';
import interactiveImg from './assets/Screenshot 2025-12-16 091726.png';

export default function Todo() {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState([]); // { id, text, completed }

  function submitHandler(e) {
    e.preventDefault();

    const trimmed = todo.trim();
    if (!trimmed) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: trimmed,
        completed: false,
      },
    ]);
    setTodo('');
  }

  function handleDelete(idToDelete) {
    setTodos(todos.filter((item) => item.id !== idToDelete));
  }

  function handleToggleCompleted(idToToggle) {
    setTodos(
      todos.map((item) =>
        item.id === idToToggle ? { ...item, completed: !item.completed } : item
      )
    );
  }

  const totalTodos = todos.length;
  const completedTodos = todos.filter((item) => item.completed).length;
  const incompleteTodos = todos.filter((item) => !item.completed);
  const completedList = todos.filter((item) => item.completed);
  const sortedTodos = [...incompleteTodos, ...completedList];

  return (
    <div>
      <div className={styles.layoutRow}>
        <div className={styles.sidePanel}>
          <img
            src={expressiveImg}
            alt="Expressive illustration for your todo mood"
            className={styles.sideImage}
          />
        </div>

        <div className={styles.centerPanel}>
          <form onSubmit={submitHandler} className={styles.todoform}>
            <div className={styles.inputContainer}>
              <input
                type="text"
                placeholder="Enter ToDo Item"
                className={styles.modernInput}
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
              />
              <button className={styles.modernButton}>Add</button>
            </div>
          </form>

          {todos.length > 0 && (
            <div className={styles.todoList}>
              <div className={styles.todoItems}>
                {sortedTodos.map((item) => (
                  <div className={styles.todoItem} key={item.id}>
                    <span
                      className={`${styles.todoItemText} ${
                        item.completed ? styles.todoItemTextCompleted : ''
                      }`}
                      onClick={() => handleToggleCompleted(item.id)}
                    >
                      {item.text}
                    </span>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className={styles.deleteButton}
                    >
                      ✖
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={styles.sidePanel}>
          <img
            src={interactiveImg}
            alt="Interactive inspiration image"
            className={styles.sideImage}
          />
        </div>
      </div>

      <div className={styles.todoFooter}>
        <span>
          Total todos: <strong>{totalTodos}</strong>
        </span>
        <span>
          Completed todos: <strong>{completedTodos}</strong>
        </span>
      </div>
    </div>
  );
}