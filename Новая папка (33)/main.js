  const menu = [
      { id: 1, title: "Овсянка", category: "breakfast", price: 200, image: "https://via.placeholder.com/250x150?text=Овсянка" },
      { id: 2, title: "Кофе", category: "drinks", price: 150, image: "https://via.placeholder.com/250x150?text=Кофе" },
      { id: 3, title: "Шашлык", category: "lunch", price: 400, image: "https://via.placeholder.com/250x150?text=Шашлык" },
      { id: 4, title: "Сок", category: "drinks", price: 120, image: "https://via.placeholder.com/250x150?text=Сок" },
      { id: 5, title: "Омлет", category: "breakfast", price: 250, image: "https://via.placeholder.com/250x150?text=Омлет" },
    ];

    // Часть 1. filter
    function getByCategory(category) {
      return category === 'all' ? menu : menu.filter(item => item.category === category);
    }

    // Часть 2. map
    const titles = menu.map(item => item.title);
    const simplifiedMenu = menu.map(item => ({
      name: item.title,
      cost: `${item.price} сом`
    }));

    // Часть 3. find & some
    const firstExpensive = menu.find(item => item.price > 300);
    const hasCheap = menu.some(item => item.price < 100);

    // Часть 4. reduce
    const totalPrice = menu.reduce((sum, item) => sum + item.price, 0);

    const categoryCount = menu.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});

    // Рендеринг меню
    function renderMenu(category) {
      const container = document.getElementById('menu-container');
      const items = getByCategory(category);
      container.innerHTML = '';

      items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <img src="${item.image}" alt="${item.title}">
          <h3>${item.title}</h3>
          <p>Категория: ${item.category}</p>
          <p>Цена: ${item.price} сом</p>
        `;
        container.appendChild(card);
      });

      showResults();
    }

    // Результаты по задачам
    function showResults() {
      const resultDiv = document.getElementById('results');
      resultDiv.innerHTML = `
        <h2>Результаты заданий:</h2>
        <p><strong>Названия блюд:</strong> ${titles.join(', ')}</p>
        <p><strong>Упрощённый массив:</strong> ${JSON.stringify(simplifiedMenu)}</p>
        <p><strong>Первое блюдо дороже 300 сом:</strong> ${firstExpensive ? firstExpensive.title : 'Нет'}</p>
        <p><strong>Есть ли блюдо дешевле 100 сом:</strong> ${hasCheap ? 'Да' : 'Нет'}</p>
        <p><strong>Общая сумма:</strong> ${totalPrice} сом</p>
        <p><strong>Количество в категориях:</strong> ${JSON.stringify(categoryCount)}</p>
      `;
    }

    // Показать всё при загрузке
    renderMenu('all');