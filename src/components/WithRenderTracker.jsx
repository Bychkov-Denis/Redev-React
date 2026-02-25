import { useEffect, useRef } from 'react';

const WithRenderTracker = WrappedComponent => {
  const ComponentWithTracker = props => {
    const renderCount = useRef(0);

    useEffect(() => {
      renderCount.current += 1;
      console.log(
        `Компонент ${WrappedComponent.type.name} перерендерился ${renderCount.current} раз(а)`,
      );
    });

    return <WrappedComponent {...props} />;
  };

  return ComponentWithTracker;
};

export default WithRenderTracker;
