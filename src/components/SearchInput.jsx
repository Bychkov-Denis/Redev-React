import { memo } from 'react';

const SearchInput = ({ searchQuery, handleChangeInput }) => {
  console.log('render SearchInput');

  return (
    <input
      type="text"
      placeholder="Введите назвнаие задачи"
      value={searchQuery}
      onChange={handleChangeInput}
    />
  );
};

export default memo(SearchInput);
