import { useCallback, useMemo, useState } from 'react';
import './App.css';
import CounterButton from './components/CounterButton';
import ItemList from './components/ItemList';
import SearchInput from './components/SearchInput';
import WithRenderTracker from './components/WithRenderTracker';

const CounterButtonWithTracker = WithRenderTracker(CounterButton);
const SearchInputWithTracker = WithRenderTracker(SearchInput);
const ItemListWithTracker = WithRenderTracker(ItemList);

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [count, setCount] = useState(1);
  const [tasks, setTasks] = useState([
    { id: crypto.randomUUID(), title: 'Купить хлеб' },
    { id: crypto.randomUUID(), title: 'Купить молоко' },
    { id: crypto.randomUUID(), title: 'Позвонить родителям' },
    { id: crypto.randomUUID(), title: 'Сделать зарядку' },
    { id: crypto.randomUUID(), title: 'Заплатить за интернет' },
    { id: crypto.randomUUID(), title: 'Выгулять собаку' },
    { id: crypto.randomUUID(), title: 'Прочитать книгу' },
    { id: crypto.randomUUID(), title: 'Написать отчет' },
    { id: crypto.randomUUID(), title: 'Купить подарок другу' },
    { id: crypto.randomUUID(), title: 'Записаться к врачу' },
    { id: crypto.randomUUID(), title: 'Убраться в комнате' },
    { id: crypto.randomUUID(), title: 'Полить цветы' },
    { id: crypto.randomUUID(), title: 'Помыть посуду' },
    { id: crypto.randomUUID(), title: 'Приготовить ужин' },
    { id: crypto.randomUUID(), title: 'Проверить почту' },
    { id: crypto.randomUUID(), title: 'Поздравить коллегу' },
    { id: crypto.randomUUID(), title: 'Купить корм для кота' },
    { id: crypto.randomUUID(), title: 'Выбросить мусор' },
    { id: crypto.randomUUID(), title: 'Заправить машину' },
    { id: crypto.randomUUID(), title: 'Погладить белье' },
    { id: crypto.randomUUID(), title: 'Посмотреть вебинар' },
    { id: crypto.randomUUID(), title: 'Написать пост в блог' },
    { id: crypto.randomUUID(), title: 'Купить лекарства' },
    { id: crypto.randomUUID(), title: 'Сходить в спортзал' },
    { id: crypto.randomUUID(), title: 'Записаться на стрижку' },
    { id: crypto.randomUUID(), title: 'Оплатить коммуналку' },
    { id: crypto.randomUUID(), title: 'Подготовить презентацию' },
    { id: crypto.randomUUID(), title: 'Купить продукты на неделю' },
    { id: crypto.randomUUID(), title: 'Сделать домашнее задание' },
    { id: crypto.randomUUID(), title: 'Пересмотреть заметки' },
    { id: crypto.randomUUID(), title: 'Организовать встречу' },
    { id: crypto.randomUUID(), title: 'Купить канцтовары' },
    { id: crypto.randomUUID(), title: 'Сменить постельное белье' },
    { id: crypto.randomUUID(), title: 'Пройти курс' },
    { id: crypto.randomUUID(), title: 'Позвонить в банк' },
    { id: crypto.randomUUID(), title: 'Купить билеты в кино' },
    { id: crypto.randomUUID(), title: 'Сделать уборку' },
    { id: crypto.randomUUID(), title: 'Прочитать статью' },
    { id: crypto.randomUUID(), title: 'Ответить на сообщения' },
    { id: crypto.randomUUID(), title: 'Заняться йогой' },
    { id: crypto.randomUUID(), title: 'Купить новую книгу' },
    { id: crypto.randomUUID(), title: 'Помочь соседу' },
    { id: crypto.randomUUID(), title: 'Выключить свет' },
    { id: crypto.randomUUID(), title: 'Зарядить телефон' },
    { id: crypto.randomUUID(), title: 'Планировать бюджет' },
    { id: crypto.randomUUID(), title: 'Сходить в душ' },
    { id: crypto.randomUUID(), title: 'Написать план' },
    { id: crypto.randomUUID(), title: 'Учить английский' },
    { id: crypto.randomUUID(), title: 'Купить батарейки' },
    { id: crypto.randomUUID(), title: 'Проверить сроки' },
    { id: crypto.randomUUID(), title: 'Сделать ремонт' },
    { id: crypto.randomUUID(), title: 'Купить подарок' },
    { id: crypto.randomUUID(), title: 'Позвонить другу' },
    { id: crypto.randomUUID(), title: 'Починить кран' },
    { id: crypto.randomUUID(), title: 'Купить лампочку' },
    { id: crypto.randomUUID(), title: 'Пройти медосмотр' },
    { id: crypto.randomUUID(), title: 'Помыть окна' },
    { id: crypto.randomUUID(), title: 'Пропылесосить' },
    { id: crypto.randomUUID(), title: 'Вытереть пыль' },
    { id: crypto.randomUUID(), title: 'Перебрать гардероб' },
    { id: crypto.randomUUID(), title: 'Купить обувь' },
    { id: crypto.randomUUID(), title: 'Заняться спортом' },
    { id: crypto.randomUUID(), title: 'Сходить в магазин' },
    { id: crypto.randomUUID(), title: 'Покормить кота' },
    { id: crypto.randomUUID(), title: 'Полить огород' },
    { id: crypto.randomUUID(), title: 'Посадить цветы' },
    { id: crypto.randomUUID(), title: 'Купить удобрения' },
    { id: crypto.randomUUID(), title: 'Прочитать письмо' },
    { id: crypto.randomUUID(), title: 'Отправить посылку' },
    { id: crypto.randomUUID(), title: 'Забрать заказ' },
    { id: crypto.randomUUID(), title: 'Оплатить доставку' },
    { id: crypto.randomUUID(), title: 'Проверить документы' },
    { id: crypto.randomUUID(), title: 'Сделать фото' },
    { id: crypto.randomUUID(), title: 'Распечатать документы' },
    { id: crypto.randomUUID(), title: 'Купить бумагу' },
    { id: crypto.randomUUID(), title: 'Заточить карандаши' },
    { id: crypto.randomUUID(), title: 'Помыть машину' },
    { id: crypto.randomUUID(), title: 'Проверить масло' },
    { id: crypto.randomUUID(), title: 'Накачать шины' },
    { id: crypto.randomUUID(), title: 'Купить запчасти' },
    { id: crypto.randomUUID(), title: 'Сделать ТО' },
    { id: crypto.randomUUID(), title: 'Записаться на сервис' },
    { id: crypto.randomUUID(), title: 'Помыть холодильник' },
    { id: crypto.randomUUID(), title: 'Разобрать балкон' },
    { id: crypto.randomUUID(), title: 'Выбросить старое' },
    { id: crypto.randomUUID(), title: 'Купить вешалки' },
    { id: crypto.randomUUID(), title: 'Организовать шкаф' },
    { id: crypto.randomUUID(), title: 'Подписать документы' },
    { id: crypto.randomUUID(), title: 'Отправить отчет' },
    { id: crypto.randomUUID(), title: 'Провести встречу' },
    { id: crypto.randomUUID(), title: 'Сделать звонок' },
    { id: crypto.randomUUID(), title: 'Написать письмо' },
    { id: crypto.randomUUID(), title: 'Купить открытку' },
    { id: crypto.randomUUID(), title: 'Упаковать подарок' },
    { id: crypto.randomUUID(), title: 'Поздравить бабушку' },
    { id: crypto.randomUUID(), title: 'Купить цветы' },
    { id: crypto.randomUUID(), title: 'Забронировать столик' },
    { id: crypto.randomUUID(), title: 'Сходить в ресторан' },
    { id: crypto.randomUUID(), title: 'Попробовать новое блюдо' },
    { id: crypto.randomUUID(), title: 'Купить специи' },
    { id: crypto.randomUUID(), title: 'Приготовить завтрак' },
    { id: crypto.randomUUID(), title: 'Сварить кофе' },
    { id: crypto.randomUUID(), title: 'Заварить чай' },
    { id: crypto.randomUUID(), title: 'Купить чай' },
    { id: crypto.randomUUID(), title: 'Купить кофе' },
    { id: crypto.randomUUID(), title: 'Сходить на рынок' },
    { id: crypto.randomUUID(), title: 'Купить фрукты' },
    { id: crypto.randomUUID(), title: 'Купить овощи' },
    { id: crypto.randomUUID(), title: 'Купить мясо' },
    { id: crypto.randomUUID(), title: 'Купить рыбу' },
    { id: crypto.randomUUID(), title: 'Купить крупы' },
    { id: crypto.randomUUID(), title: 'Купить макароны' },
    { id: crypto.randomUUID(), title: 'Купить соус' },
    { id: crypto.randomUUID(), title: 'Купить масло' },
    { id: crypto.randomUUID(), title: 'Купить яйца' },
    { id: crypto.randomUUID(), title: 'Купить сыр' },
    { id: crypto.randomUUID(), title: 'Купить колбасу' },
    { id: crypto.randomUUID(), title: 'Купить йогурт' },
    { id: crypto.randomUUID(), title: 'Купить творог' },
    { id: crypto.randomUUID(), title: 'Купить сметану' },
    { id: crypto.randomUUID(), title: 'Купить кефир' },
    { id: crypto.randomUUID(), title: 'Купить воду' },
    { id: crypto.randomUUID(), title: 'Купить сок' },
    { id: crypto.randomUUID(), title: 'Купить газировку' },
    { id: crypto.randomUUID(), title: 'Купить сладости' },
    { id: crypto.randomUUID(), title: 'Купить печенье' },
    { id: crypto.randomUUID(), title: 'Купить шоколад' },
    { id: crypto.randomUUID(), title: 'Купить конфеты' },
    { id: crypto.randomUUID(), title: 'Купить мороженое' },
    { id: crypto.randomUUID(), title: 'Купить хлопья' },
    { id: crypto.randomUUID(), title: 'Купить мюсли' },
    { id: crypto.randomUUID(), title: 'Купить орехи' },
    { id: crypto.randomUUID(), title: 'Купить сухофрукты' },
    { id: crypto.randomUUID(), title: 'Купить мед' },
    { id: crypto.randomUUID(), title: 'Купить варенье' },
    { id: crypto.randomUUID(), title: 'Купить джем' },
    { id: crypto.randomUUID(), title: 'Купить повидло' },
    { id: crypto.randomUUID(), title: 'Купить паштет' },
    { id: crypto.randomUUID(), title: 'Купить икру' },
    { id: crypto.randomUUID(), title: 'Купить консервы' },
    { id: crypto.randomUUID(), title: 'Купить заморозку' },
    { id: crypto.randomUUID(), title: 'Купить полуфабрикаты' },
    { id: crypto.randomUUID(), title: 'Купить пельмени' },
    { id: crypto.randomUUID(), title: 'Купить вареники' },
    { id: crypto.randomUUID(), title: 'Купить котлеты' },
    { id: crypto.randomUUID(), title: 'Купить фарш' },
    { id: crypto.randomUUID(), title: 'Купить курицу' },
    { id: crypto.randomUUID(), title: 'Купить индейку' },
    { id: crypto.randomUUID(), title: 'Купить свинину' },
    { id: crypto.randomUUID(), title: 'Купить говядину' },
    { id: crypto.randomUUID(), title: 'Купить баранину' },
    { id: crypto.randomUUID(), title: 'Купить кролика' },
    { id: crypto.randomUUID(), title: 'Купить субпродукты' },
    { id: crypto.randomUUID(), title: 'Купить печень' },
    { id: crypto.randomUUID(), title: 'Купить сердце' },
    { id: crypto.randomUUID(), title: 'Купить язык' },
    { id: crypto.randomUUID(), title: 'Купить морепродукты' },
    { id: crypto.randomUUID(), title: 'Купить креветки' },
    { id: crypto.randomUUID(), title: 'Купить мидии' },
    { id: crypto.randomUUID(), title: 'Купить кальмары' },
    { id: crypto.randomUUID(), title: 'Купить осьминога' },
    { id: crypto.randomUUID(), title: 'Купить краба' },
    { id: crypto.randomUUID(), title: 'Купить миногу' },
    { id: crypto.randomUUID(), title: 'Купить устрицы' },
    { id: crypto.randomUUID(), title: 'Купить гребешки' },
    { id: crypto.randomUUID(), title: 'Купить лобстера' },
    { id: crypto.randomUUID(), title: 'Купить раков' },
    { id: crypto.randomUUID(), title: 'Купить грибы' },
    { id: crypto.randomUUID(), title: 'Купить шампиньоны' },
    { id: crypto.randomUUID(), title: 'Купить вешенки' },
    { id: crypto.randomUUID(), title: 'Купить белые грибы' },
    { id: crypto.randomUUID(), title: 'Купить лисички' },
    { id: crypto.randomUUID(), title: 'Купить опята' },
    { id: crypto.randomUUID(), title: 'Купить подберезовики' },
    { id: crypto.randomUUID(), title: 'Купить подосиновики' },
    { id: crypto.randomUUID(), title: 'Купить маслята' },
    { id: crypto.randomUUID(), title: 'Купить грузди' },
    { id: crypto.randomUUID(), title: 'Купить рыжики' },
    { id: crypto.randomUUID(), title: 'Купить сморчки' },
    { id: crypto.randomUUID(), title: 'Купить трюфели' },
    { id: crypto.randomUUID(), title: 'Купить зелень' },
    { id: crypto.randomUUID(), title: 'Купить укроп' },
    { id: crypto.randomUUID(), title: 'Купить петрушку' },
    { id: crypto.randomUUID(), title: 'Купить кинзу' },
    { id: crypto.randomUUID(), title: 'Купить базилик' },
    { id: crypto.randomUUID(), title: 'Купить рукколу' },
    { id: crypto.randomUUID(), title: 'Купить салат' },
    { id: crypto.randomUUID(), title: 'Купить шпинат' },
    { id: crypto.randomUUID(), title: 'Купить щавель' },
  ]);

  const handleChangeInput = useCallback(event => {
    setSearchQuery(event.target.value);
  }, []);

  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) {
      return tasks;
    }

    const lowerCaseSearchQuery = searchQuery.toLowerCase();

    return tasks.filter(task =>
      task.title.toLowerCase().includes(lowerCaseSearchQuery),
    );
  }, [searchQuery, tasks]);

  const incrementCount = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  return (
    <div className="container">
      <CounterButtonWithTracker count={count} incrementCount={incrementCount} />
      <SearchInputWithTracker
        searchQuery={searchQuery}
        handleChangeInput={handleChangeInput}
      />
      <ItemListWithTracker filteredTasks={filteredTasks} />
    </div>
  );
}

export default App;
