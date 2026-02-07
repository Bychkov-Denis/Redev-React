import './App.css';
import ArrayProp from './components/ArrayProp';
import BooleanProp from './components/BooleanProp';
import FunctionProp from './components/FunctionProp';
import NumberProp from './components/NumberProp';
import ObjectProp from './components/ObjectProp';
import StringProp from './components/StringProp';

function App() {
  return (
    <>
      <StringProp name="Alex" />
      <NumberProp age="30" />
      <BooleanProp isMan={true} />
      <ObjectProp address={{ city: 'Minsk', street: 'Lenina', house: '34' }} />
      <ArrayProp hobbies={['programming, gym, reading']} />
      <FunctionProp getMessage={() => 'I love programming'} />
    </>
  );
}

export default App;
