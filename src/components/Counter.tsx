import { Component } from 'react';

interface CounterProps {
}

interface CounterState {
  count: number;
}

class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = {
    count: 0
  };


  increment = (): void => {
   
    this.setState({ count: this.state.count + 1 });
  };

  
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* TypeScript verifies onClick expects MouseEvent handler */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
