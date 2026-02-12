import { Component } from 'react';

class LifecycleComponent extends Component {
  constructor() {
    super();
    this.state = { count: 1, tasks: [] };

    this.increment = this.increment.bind(this);
  }

  increment() {
    this.setState(prevState => ({ count: prevState.count + 1 }));
  }

  async getTasks() {
    const options = {
      headers: {
        'Content-Type': 'application/json',
        authorization: `Bearer ${import.meta.env.VITE_TOKEN}`,
      },
    };

    try {
      const response = await fetch(
        'https://todo-redev.herokuapp.com/api/todos',
        options,
      );

      const data = await response.json();
      console.log(data);
      this.setState({ tasks: data });
    } catch (error) {
      console.log(error);
    }
  }

  componentDidMount() {
    this.getTasks();
  }

  componentDidUpdate(prevProps, prevState) {
    console.log(
      'Компонент был обновлён. Предыдущий count: ' + prevState.count,
      'Текущий count: ' + this.state.count,
    );
  }

  componentWillUnmount() {
    console.log('Компонент был размонтирован');
  }

  shouldComponentUpdate(nextProps, nextState) {
    if (nextState.count % 2 === 0) {
      return true;
    } else {
      return false;
    }
  }

  render() {
    return (
      <>
        <h2>{this.state.count}</h2>
        <button onClick={this.increment}>
          Увеличить значение счётчика на 1
        </button>
        <ul>
          {this.state.tasks.map(({ id, title, isCompleted }) => (
            <li key={id}>
              {title}
              <input type="checkbox" checked={isCompleted} />
            </li>
          ))}
        </ul>
      </>
    );
  }
}

export default LifecycleComponent;
