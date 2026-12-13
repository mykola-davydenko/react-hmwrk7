import React, { Component } from 'react';
import './TaskList.css';

class TaskList extends Component {
  tasks = [
    { id: 1, text: 'Вивчити React' },
    { id: 2, text: 'Зробити домашнє завдання' },
    { id: 3, text: 'Піти на прогулянку' },
    { id: 4, text: 'Прочитати книгу' },
  ];

  nextId = 5;
  inputRef = React.createRef();

  addTask = () => {
    const text = this.inputRef.current.value.trim();
    if (text === '') {
      return;
    }
    this.tasks.push({ id: this.nextId, text: text });
    this.nextId = this.nextId + 1;
    this.inputRef.current.value = '';
    this.forceUpdate();
  };

  deleteTask = (id) => {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.forceUpdate();
  };

  render() {
    return (
      <div className="task-list">
        <h1>Список завдань</h1>
        <div className="add-form">
          <input
            type="text"
            placeholder="Нове завдання"
            ref={this.inputRef}
          />
          <button className="add-button" onClick={this.addTask}>
            Додати
          </button>
        </div>
        <ul>
          {this.tasks.map((task) => (
            <li key={task.id}>
              <span>{task.text}</span>
              <button className="delete-button" onClick={() => this.deleteTask(task.id)}>
                Видалити
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TaskList;
